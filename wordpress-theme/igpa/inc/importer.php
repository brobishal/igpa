<?php
/**
 * Loads the site's content into WordPress. Runs when the theme is first activated,
 * and again from Tools > Import IGPA content. Items that already exist are left alone.
 */

defined( 'ABSPATH' ) || exit;

/** Full text shown on report pages. */
function igpa_import_reports() {
	return array();
}

/** Creates a post unless one with this address already exists; returns its ID. */
function igpa_import_post( $type, $slug, $post, $meta = array(), $parent = 0 ) {
	$found = get_posts( array( 'post_type' => $type, 'name' => $slug, 'post_status' => 'any', 'post_parent' => $parent, 'numberposts' => 1 ) );
	if ( $found ) {
		return $found[0]->ID;
	}
	$id = wp_insert_post(
		wp_slash(
			array_merge(
				array( 'post_type' => $type, 'post_name' => $slug, 'post_status' => 'publish', 'post_parent' => $parent ),
				$post
			)
		),
		true
	);
	if ( is_wp_error( $id ) ) {
		return 0;
	}
	foreach ( $meta as $key => $value ) {
		update_post_meta( $id, "igpa_$key", wp_slash( $value ) );
	}
	return $id;
}

/** Copies a theme image into the media library once, so editors can replace it. */
function igpa_import_image( $path, $title ) {
	$path  = ltrim( $path, '/' );
	$file  = get_theme_file_path( "assets/images/$path" );
	$found = get_posts( array( 'post_type' => 'attachment', 'post_status' => 'any', 'meta_key' => 'igpa_source', 'meta_value' => $path, 'numberposts' => 1 ) );
	if ( $found ) {
		return $found[0]->ID;
	}
	if ( ! is_readable( $file ) ) {
		return 0;
	}
	$upload = wp_upload_bits( basename( $file ), null, file_get_contents( $file ) );
	if ( $upload['error'] ) {
		return 0;
	}
	require_once ABSPATH . 'wp-admin/includes/image.php';
	$id = wp_insert_attachment(
		array( 'post_mime_type' => wp_check_filetype( $upload['file'] )['type'], 'post_title' => $title, 'post_status' => 'inherit' ),
		$upload['file']
	);
	wp_update_attachment_metadata( $id, wp_generate_attachment_metadata( $id, $upload['file'] ) );
	update_post_meta( $id, 'igpa_source', $path );
	return $id;
}

function igpa_import() {
	// add_option() succeeds for one request only.
	if ( ! add_option( 'igpa_import_lock', time(), '', false ) ) {
		if ( time() - (int) get_option( 'igpa_import_lock' ) < 600 ) {
			return false;
		}
		update_option( 'igpa_import_lock', time() );
	}
	if ( function_exists( 'set_time_limit' ) ) {
		set_time_limit( 300 );
	}
	global $wp_rewrite;
	if ( ! get_option( 'permalink_structure' ) ) {
		$wp_rewrite->set_permalink_structure( '/%postname%/' );
	}
	igpa_register_content_types();

	if ( ! get_option( 'igpa_imported' ) ) {
		update_option( 'blogname', igpa_data( 'site' )['name'] );
		update_option( 'blogdescription', 'How government decides and delivers' );
	}

	$areas = array();
	foreach ( igpa_data( 'areas' ) as $i => $a ) {
		$areas[ $a['slug'] ] = igpa_import_post(
			'igpa_area',
			$a['slug'],
			array( 'post_title' => $a['name'], 'post_excerpt' => $a['line'], 'post_content' => $a['intro'], 'menu_order' => $i ),
			array( 'icon' => IGPA_AREA_ICONS[ $i ] ?? 'landmark', 'questions' => implode( "\n", $a['qs'] ) )
		);
	}
	$area_ids = fn( $slugs ) => array_values( array_filter( array_map( fn( $s ) => $areas[ $s ] ?? 0, $slugs ) ) );

	$people = array();
	foreach ( igpa_data( 'people' ) as $i => $p ) {
		$id = igpa_import_post(
			'igpa_person',
			$p['slug'],
			array( 'post_title' => $p['name'], 'post_content' => $p['bio'], 'menu_order' => $i ),
			array(
				'role'       => $p['role'],
				'presentations' => 'manoj-paudel' === $p['slug'] ? 'Paudel, M. (2025). Beyond Formulation: Forging Budget Credibility Through Implementation Excellence in Nepal. Presentation, Kathmandu, 2 June 2025.' : '',
				'board_role' => 'sambridh-ghimire' === $p['slug'] ? 'Director' : '',
				'initials'   => $p['ini'],
				'groups'     => $p['groups'],
				'areas'      => $area_ids( $p['areas'] ),
			)
		);
		if ( ! empty( $p['photo'] ) && ! has_post_thumbnail( $id ) ) {
			set_post_thumbnail( $id, igpa_import_image( $p['photo'], $p['name'] ) );
		}
		$people[ $p['slug'] ] = $id;
	}
	$person_ids = fn( $slugs ) => array_values( array_filter( array_map( fn( $s ) => $people[ $s ] ?? 0, $slugs ) ) );
	foreach ( igpa_data( 'areas' ) as $a ) {
		if ( ! get_post_meta( $areas[ $a['slug'] ], 'igpa_experts', true ) ) {
			update_post_meta( $areas[ $a['slug'] ], 'igpa_experts', $person_ids( $a['experts'] ) );
		}
	}

	// Which provinces record work from each project.
	$provinces = array(
		'koshi-agribusiness'    => array( 'Koshi' ),
		'enterprise-growth'     => array( 'Koshi', 'Bagmati', 'Gandaki', 'Lumbini' ),
		'provincial-data-needs' => array( 'Madhesh', 'Lumbini', 'Karnali' ),
		'child-trafficking-pea' => array( 'Bagmati', 'Gandaki', 'Lumbini' ),
	);
	$method_titles = array(
		'weather-forecasting-pea' => 'Areas examined',
		'bank-sathi-guideline'    => 'What Bank Sathi help farmers do',
	);
	$projects = array();
	foreach ( igpa_data( 'projects' ) as $i => $p ) {
		// Status is "Ongoing" or "Completed"; fieldwork dates belong in the period.
		if ( str_starts_with( $p['status'], 'Fieldwork' ) ) {
			$p['period'] = $p['status'];
			$p['status'] = '';
		}
		$id = igpa_import_post(
			'igpa_project',
			$p['slug'],
			array( 'post_title' => $p['title'], 'post_content' => $p['summary'], 'menu_order' => $i ),
			array(
				'area'          => $areas[ $p['area'] ] ?? 0,
				'also'          => $area_ids( $p['also'] ?? array() ),
				'client'        => $p['client'],
				'period'        => $p['period'],
				'sort'          => (string) $p['sort'],
				'status'        => $p['status'],
				'where'         => $p['where'] ?? '',
				'methods'       => implode( "\n", $p['methods'] ),
				'methods_title' => $method_titles[ $p['slug'] ] ?? '',
				'provinces'     => $provinces[ $p['slug'] ] ?? array(),
				'map'           => empty( $p['map'] ) ? '' : (string) igpa_import_image( "maps/{$p['map']}", 'Map: ' . ( $p['where'] ?? $p['title'] ) ),
			)
		);
		if ( ! has_post_thumbnail( $id ) ) {
			set_post_thumbnail( $id, igpa_import_image( $p['image'], $p['title'] ) );
		}
		$projects[ $p['slug'] ] = $id;
	}

	$reports = igpa_import_reports();
	foreach ( igpa_data( 'publications' ) as $i => $p ) {
		$commentary = 'Commentary' === $p['type'];
		$report     = $reports[ $p['slug'] ] ?? null;
		$time       = min( strtotime( $p['date'] . ' 12:00 UTC' ), time() - HOUR_IN_SECONDS );
		$id         = igpa_import_post(
			$commentary ? 'igpa_commentary' : 'igpa_pub',
			$p['slug'],
			array(
				'post_title'    => $p['title'],
				'post_excerpt'  => $p['summary'] ?? '',
				'post_content'  => $report['body'] ?? '',
				'post_date'     => get_date_from_gmt( gmdate( 'Y-m-d H:i:s', $time ) ),
				'post_date_gmt' => gmdate( 'Y-m-d H:i:s', $time ),
				'menu_order'    => $i,
			),
			array(
				'type'       => $p['type'],
				'date_label' => $p['date'],
				'lang'       => $p['lang'],
				'area'       => $areas[ $p['area'] ] ?? 0,
				'also'       => $area_ids( $p['also'] ?? array() ),
				'authors'    => $person_ids( $p['authors'] ),
				'pages'      => $report['pages'] ?? '',
				'key_points' => implode( "\n", $report['key_points'] ?? array() ),
				'topics'     => implode( "\n", $report['topics'] ?? array() ),
				'project'    => $projects[ $report['project'] ?? '' ] ?? '',
			)
		);
		if ( ! empty( $p['image'] ) && ! has_post_thumbnail( $id ) ) {
			set_post_thumbnail( $id, igpa_import_image( $p['image'], $p['title'] ) );
		}
	}

	foreach ( igpa_data( 'events' ) as $i => $e ) {
		igpa_import_post(
			'igpa_event',
			$e['slug'],
			array( 'post_title' => $e['title'], 'post_content' => $e['note'], 'menu_order' => $i ),
			array( 'kind' => $e['type'], 'year' => (string) $e['year'], 'place' => $e['place'], 'project' => $projects[ $e['project'] ?? '' ] ?? '' )
		);
	}
	foreach ( igpa_data( 'episodes' ) as $i => $e ) {
		igpa_import_post( 'igpa_episode', $e['slug'], array( 'post_title' => $e['title'], 'menu_order' => $i ), array( 'number' => (string) $e['n'], 'sample' => '1' ) );
	}
	foreach ( igpa_data( 'videos' ) as $i => $v ) {
		igpa_import_post( 'igpa_video', $v['slug'], array( 'post_title' => $v['title'], 'menu_order' => $i ), array( 'series' => $v['series'], 'sample' => '1' ) );
	}

	igpa_import_pages();
	igpa_import_menus();

	flush_rewrite_rules();
	update_option( 'igpa_imported', IGPA_VERSION );
	delete_option( 'igpa_import_lock' );
	return true;
}

function igpa_import_pages() {
	$email = igpa_setting( 'email' );
	$mail  = "<a href=\"mailto:$email\">$email</a>";
	// path => title, small label, large heading, line under it, text
	$pages = array(
		'home'                   => array( 'Home' ),
		'about'                  => array( 'About', 'About', 'We work on how government decides and delivers.', 'The Institute for Government and Public Affairs is a Nepali not-for-profit policy institute.', "<h2>We work on the laws, institutions, money and people that turn policy into results.</h2>\n<p>Our work combines research, non-partisan dialogue and practical support to government.</p>" ),
		'about/how-we-work'      => array( 'How we work', 'How we work', 'Evidence, dialogue and practical help, with inclusion throughout.' ),
		'about/governance'       => array( 'Governance', 'Governance and compliance', 'How we are governed and held to account', 'The Institute is a not-for-profit company governed by a six-member board of directors. Its accounts are independently audited and available on request.', '<p>Our income comes from commissioned research and advisory assignments for development partners and government. The client is named on every project page.</p>' ),
		'about/partners'         => array( 'Partners', 'Partners', 'Clients and partners since 2022' ),
		'about/opportunities'    => array( 'Opportunities', 'Opportunities', 'Work with us', 'We hire researchers, interns and consultants for specific assignments, and we welcome expressions of interest from researchers and practitioners working on Nepal’s governance and economy.', "<p>There are no open positions at the moment. Send your CV and a short note on your interests to $mail, and we will keep it on file for the next assignment.</p>" ),
		'our-work'               => array( 'Our work', 'Our work', 'Six focus areas, one question: how government decides and delivers', 'Each area brings together our research, dialogue and support to government, with the people who lead it.' ),
		'our-work/projects'      => array( 'Projects', 'Projects', 'Assignments since 2022', 'Research, analysis and support for ministries, provincial governments and development partners.' ),
		'our-work/where-we-work' => array( 'Where we work', 'Where we work', 'Federal, provincial and local' ),
		'publications'           => array( 'Publications', 'Publications', 'Research, briefs and commentary', 'Everything the Institute has published, searchable and filterable.' ),
		'commentary'             => array( 'Commentary', 'Commentary', 'Opinion and short analysis', 'Arguments on how Nepal is governed, in English and Nepali.' ),
		'events'                 => array( 'Events', 'Events', 'Dialogues and roundtables', 'We bring officials, legislators, business and civil society to one table, on the same terms for all.' ),
		'listen'                 => array( 'Listen and watch', 'Listen and watch', 'Conversations on how Nepal decides', 'A monthly podcast, short explainers and full recordings of our dialogues.' ),
		'podcast'                => array( 'Podcast', 'Podcast', 'How Nepal Decides', 'A monthly conversation about how government makes choices and carries them out. Each episode takes one policy question with someone who has made, applied or studied the decision. In English and Nepali.' ),
		'videos'                 => array( 'Videos', 'Videos', 'Explainers and recorded dialogues', 'Talks, explainers and recorded dialogues on how government decides and delivers.' ),
		'people'                 => array( 'People', 'People', 'Our people', 'Researchers, practitioners, lawyers, economists and former senior officials who have worked inside the institutions we study.' ),
		'news'                   => array( 'News', 'News', 'News', 'Announcements, press releases and the Institute in the media.' ),
		'media'                  => array( 'For media', 'For media', 'Experts for comment', 'Our researchers and advisers comment on governance, public finance, investment, trade, federalism, diplomacy, inclusion and development policy, in English and Nepali.' ),
		'contact'                => array( 'Contact', 'Contact', 'Get in touch', 'Tell us what you are working on. We reply within two working days.' ),
		'subscribe'              => array( 'Subscribe', 'Subscribe', 'Follow our work', 'Choose how you want to hear from us.' ),
		'search'                 => array( 'Search' ),
		'privacy'                => array( 'Privacy', '', '', '', "<p>If you subscribe, we use your email address only to send what you chose. You can unsubscribe from any email in one click.</p>\n<p>The contact form sends your message to us by email; this website does not keep a copy. It may use Cloudflare Turnstile to block spam.</p>\n<p>The contact page shows a map from Google. Loading it sends your IP address and browser details to Google, which may set cookies.</p>\n<p>To ask what we hold about you, or to have it removed, write to $mail.</p>" ),
		'accessibility'          => array( 'Accessibility', '', '', '', "<p>We aim for this website to meet the Web Content Accessibility Guidelines (WCAG) 2.2 at level AA.</p>\n<p>If any part of it is hard to use, tell us at $mail or " . igpa_setting( 'phone' ) . '.</p>' ),
		'photo-credits'          => array( 'Photo credits', '', '', 'Photos of fieldwork and dialogue are the Institute\'s own. The two below illustrate topics; they come from Wikimedia Commons and have been cropped or resized.' ),
		'ne'                     => array( 'नेपाली', 'काठमाडौं', 'सरकारले कसरी निर्णय गर्छ र कसरी कार्यान्वयन गर्छ भन्ने विषयमा हामी काम गर्छौं।', 'नीतिलाई नतिजामा बदल्ने कानुन, संस्था, पैसा र मानिस — संघ, प्रदेश र स्थानीय तहमा।' ),
	);
	$ids = array();
	foreach ( $pages as $path => $page ) {
		list( $title, $eyebrow, $heading, $lead, $text ) = array_pad( $page, 5, '' );
		$parts  = explode( '/', $path );
		$slug   = array_pop( $parts );
		$parent = $parts ? $ids[ implode( '/', $parts ) ] : 0;
		$ids[ $path ] = igpa_import_post(
			'page',
			$slug,
			array( 'post_title' => $title, 'post_excerpt' => $lead, 'post_content' => $text ),
			array( 'hero_eyebrow' => $eyebrow, 'hero_title' => $heading ),
			$parent
		);
	}
	update_option( 'show_on_front', 'page' );
	update_option( 'page_on_front', $ids['home'] );
}

/** The six menu items the brief asks for, in its order, with Contact and News under About. */
function igpa_main_nav() {
	$sections = array_column( igpa_data( 'nav' ), null, 'href' );
	$people   = array_merge(
		$sections['/team/board-of-directors'],
		array(
			'label'    => 'People',
			'ne'       => 'हाम्रो टोली',
			'href'     => '/people',
			'children' => array(
				array( 'Board of directors', '/people#board', 'Who governs the Institute' ),
				array( 'Management and research team', '/people#team', 'Who does the work' ),
				array( 'Advisers and associates', '/people#advisers', 'Who advises us' ),
			),
		)
	);
	$about               = $sections['/about'];
	$about['children'][] = array( 'News', '/news', 'Announcements and press' );
	$about['children'][] = array( 'Contact', '/contact', 'Write, call or visit' );
	return array( $sections['/our-work'], $sections['/publications'], $sections['/listen'], $sections['/events'], $people, $about );
}

function igpa_import_menus() {
	$footer = array(
		'Our work'  => array( 'Focus areas' => '/our-work', 'Projects' => '/our-work/projects', 'Publications' => '/publications', 'Listen and watch' => '/listen', 'Events' => '/events' ),
		'Institute' => array( 'About' => '/about', 'People' => '/people', 'News' => '/news', 'Governance' => '/about/governance', 'Partners' => '/about/partners', 'Opportunities' => '/about/opportunities', 'For media' => '/media', 'Contact' => '/contact' ),
		'Follow'    => array( 'Newsletter' => '/subscribe', 'Podcast' => '/podcast', 'RSS' => '/feed.xml' ),
	);
	$locations = get_theme_mod( 'nav_menu_locations', array() );
	$add       = function ( $menu, $title, $url, $parent = 0, $description = '', $ne = '' ) {
		return wp_update_nav_menu_item(
			$menu,
			0,
			wp_slash(
				array(
					'menu-item-title'       => $title,
					'menu-item-url'         => igpa_url( $url ),
					'menu-item-description' => $description,
					'menu-item-attr-title'  => $ne,
					'menu-item-parent-id'   => $parent,
					'menu-item-type'        => 'custom',
					'menu-item-status'      => 'publish',
				)
			)
		);
	};
	foreach ( array( 'main' => 'IGPA main menu', 'footer' => 'IGPA footer' ) as $location => $name ) {
		if ( wp_get_nav_menu_object( $name ) ) {
			continue;
		}
		$menu = wp_create_nav_menu( $name );
		if ( is_wp_error( $menu ) ) {
			continue;
		}
		if ( 'main' === $location ) {
			foreach ( igpa_main_nav() as $section ) {
				$parent = $add( $menu, $section['label'], $section['href'], 0, $section['blurb'], $section['ne'] );
				foreach ( $section['children'] as $child ) {
					$add( $menu, $child[0], $child[1], $parent, $child[2] );
				}
			}
		} else {
			foreach ( $footer as $title => $links ) {
				$parent = $add( $menu, $title, '/' );
				foreach ( $links as $label => $url ) {
					$add( $menu, $label, $url, $parent );
				}
			}
		}
		$locations[ $location ] = $menu;
	}
	set_theme_mod( 'nav_menu_locations', $locations );
}

add_action(
	'after_switch_theme',
	function () {
		if ( ! get_option( 'igpa_imported' ) ) {
			igpa_import();
		} else {
			flush_rewrite_rules();
		}
	}
);

add_action(
	'admin_menu',
	function () {
		add_management_page(
			'Import IGPA content',
			'Import IGPA content',
			'manage_options',
			'igpa-import',
			function () {
				echo '<div class="wrap"><h1>Import IGPA content</h1>';
				if ( isset( $_POST['igpa_import'] ) && check_admin_referer( 'igpa_import' ) ) {
					igpa_import();
					echo '<div class="notice notice-success"><p>Done. Anything that was missing has been added.</p></div>';
				}
				echo '<p>Adds any starting content, pages and menus that are missing. Your edits are not changed.</p><form method="post">';
				wp_nonce_field( 'igpa_import' );
				submit_button( 'Import', 'primary', 'igpa_import' );
				echo '</form></div>';
			}
		);
	}
);
