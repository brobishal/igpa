<?php
/**
 * IGPA theme.
 */

defined( 'ABSPATH' ) || exit;

define( 'IGPA_VERSION', '1.1.0' );

foreach ( array( 'helpers', 'content-types', 'fields', 'components', 'forms', 'settings', 'seo', 'importer' ) as $igpa_file ) {
	require get_theme_file_path( "inc/$igpa_file.php" );
}

add_action(
	'after_setup_theme',
	function () {
		add_theme_support( 'title-tag' );
		add_theme_support( 'post-thumbnails' );
		add_theme_support( 'automatic-feed-links' );
		add_theme_support( 'html5', array( 'style', 'script', 'search-form' ) );
		register_nav_menus(
			array(
				'main'   => 'Main menu (two levels)',
				'footer' => 'Footer columns (two levels)',
			)
		);
		add_post_type_support( 'page', 'excerpt' );
	}
);

add_action(
	'wp_enqueue_scripts',
	function () {
		$asset = function ( $path ) {
			return array( get_theme_file_uri( $path ), (string) filemtime( get_theme_file_path( $path ) ) );
		};
		list( $url, $v ) = $asset( 'assets/css/fonts.css' );
		wp_enqueue_style( 'igpa-fonts', $url, array(), $v );
		list( $url, $v ) = $asset( 'assets/css/theme.css' );
		wp_enqueue_style( 'igpa-theme', $url, array( 'igpa-fonts' ), $v );
		list( $url, $v ) = $asset( 'assets/vendor/lenis.css' );
		wp_enqueue_style( 'igpa-lenis', $url, array(), $v );
		list( $url, $v ) = $asset( 'assets/vendor/lenis.min.js' );
		wp_enqueue_script( 'igpa-lenis', $url, array(), $v, true );
		list( $url, $v ) = $asset( 'assets/js/theme.js' );
		wp_enqueue_script( 'igpa-theme', $url, array( 'igpa-lenis' ), $v, true );
		wp_localize_script(
			'igpa-theme',
			'igpa',
			array(
				'subscribe' => esc_url_raw( rest_url( 'igpa/v1/subscribe' ) ),
				'contact'   => esc_url_raw( rest_url( 'igpa/v1/contact' ) ),
			)
		);
		// The theme does not use block styles on the front end.
		wp_dequeue_style( 'wp-block-library' );
		wp_dequeue_style( 'classic-theme-styles' );
		wp_dequeue_style( 'global-styles' );
	},
	100
);

add_filter( 'document_title_separator', fn() => '—' );

// Publications and commentary belong in the site feed.
add_action(
	'pre_get_posts',
	function ( $query ) {
		if ( $query->is_main_query() && $query->is_feed() && ! $query->get( 'post_type' ) ) {
			$query->set( 'post_type', array( 'igpa_pub', 'igpa_commentary' ) );
		}
	}
);

// Addresses used by the previous site build.
add_action(
	'template_redirect',
	function () {
		$path = trim( (string) wp_parse_url( $_SERVER['REQUEST_URI'] ?? '', PHP_URL_PATH ), '/' );
		$base = trim( (string) wp_parse_url( home_url(), PHP_URL_PATH ), '/' );
		if ( $base && str_starts_with( $path, "$base/" ) ) {
			$path = substr( $path, strlen( $base ) + 1 );
		}
		if ( 'feed.xml' === $path ) {
			wp_safe_redirect( get_feed_link(), 301 );
			exit;
		}
		if ( is_search() ) {
			wp_safe_redirect( add_query_arg( 'q', rawurlencode( get_search_query( false ) ), home_url( '/search/' ) ) );
			exit;
		}
	}
);

add_action(
	'wp_head',
	function () {
		igpa_json_ld(
			array(
				'@context' => 'https://schema.org',
				'@type'    => 'Organization',
				'name'     => get_bloginfo( 'name' ),
				'url'      => home_url( '/' ),
				'logo'     => igpa_asset( 'images/brand/logo.png' ),
				'email'    => igpa_setting( 'email' ),
			)
		);
		if ( is_singular( 'igpa_pub' ) ) {
			// Read by Google Scholar.
			printf( '<meta name="citation_title" content="%s">', esc_attr( get_the_title() ) );
			foreach ( igpa_related( get_the_ID(), 'authors' ) as $author ) {
				printf( '<meta name="citation_author" content="%s">', esc_attr( $author->post_title ) );
			}
			printf( '<meta name="citation_publication_date" content="%s">', esc_attr( get_the_date( 'Y' ) ) );
		}
		if ( ! has_site_icon() ) {
			printf( '<link rel="icon" href="%s">', esc_url( igpa_asset( 'images/brand/logo.png' ) ) );
		}
	}
);

add_filter(
	'wp_robots',
	function ( $robots ) {
		if ( is_singular( array( 'igpa_episode', 'igpa_video' ) ) || is_page( 'search' ) ) {
			$robots['noindex'] = true;
		}
		return $robots;
	}
);

// Photographs are saved at a higher quality than the WordPress default of 82.
add_filter( 'wp_editor_set_quality', fn() => 90 );
