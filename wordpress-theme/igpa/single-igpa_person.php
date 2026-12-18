<?php
defined( 'ABSPATH' ) || exit;
get_header();
the_post();
$person = get_post();
$groups = (array) igpa_meta( $person->ID, 'groups', array() );
$group  = 'Advisers and associates';
foreach ( IGPA_GROUPS as $key => $title ) {
	if ( in_array( $key, $groups, true ) ) {
		$group = $title;
		break;
	}
}
$areas = igpa_related( $person->ID, 'areas' );
// The first sentence of a bio states the person's qualification or post; the rest reads as a list of experience.
$sentences = preg_split( '/(?<=\.)\s+(?=[A-Z])/', trim( wp_strip_all_tags( $person->post_content ) ) );
$headline  = array_shift( $sentences );
igpa_json_ld( array( '@context' => 'https://schema.org', '@type' => 'Person', 'name' => $person->post_title, 'jobTitle' => igpa_meta( $person->ID, 'role' ), 'worksFor' => array( '@type' => 'Organization', 'name' => get_bloginfo( 'name' ) ) ) );
igpa_page_hero(
	array(
		'eyebrow' => $group,
		'title'   => $person->post_title,
		'lead'    => igpa_meta( $person->ID, 'role' ),
		'crumbs'  => array( array( 'People', '/people' ), array( $person->post_title, null ) ),
		'media'   => function () use ( $person ) {
			echo '<div class="relative mr-4 mb-4 w-full max-w-72 md:max-w-none"><span aria-hidden="true" class="absolute inset-0 translate-x-4 translate-y-4 bg-maroon"></span>';
			igpa_avatar( $person, 'aspect-[4/5] w-full bg-white text-7xl', 'large' );
			echo '</div>';
		},
		'extra'   => function () use ( $headline, $areas ) {
			if ( $headline ) {
				echo '<p class="mt-8 max-w-2xl border-l-4 border-ochre pl-5 font-serif text-xl leading-relaxed md:text-2xl">' . esc_html( $headline ) . '</p>';
			}
			if ( $areas ) {
				echo '<div class="mt-8"><h2 class="mb-3 font-sans text-xs font-semibold tracking-[0.12em] text-slate uppercase">Areas of work</h2><ul class="flex flex-wrap gap-2">';
				foreach ( $areas as $area ) {
					printf( '<li><a href="%s" class="%s h-auto min-h-9 border-border bg-white px-4 py-1.5 igpa-badge-lg whitespace-normal hover:border-maroon hover:text-maroon">%s</a></li>', esc_url( get_permalink( $area ) ), esc_attr( IGPA_BADGE ), esc_html( $area->post_title ) );
				}
				echo '</ul></div>';
			}
		},
	)
);
if ( $sentences ) {
	igpa_band_open();
	echo '<div class="grid gap-6 border-t-2 border-maroon pt-5 lg:grid-cols-[1fr_2fr] lg:gap-16"><h2 class="text-[1.75rem] leading-tight font-bold md:text-4xl">Experience</h2><ul>';
	foreach ( $sentences as $line ) {
		echo '<li class="flex gap-4 border-b py-5 text-lg leading-relaxed first:pt-0"><span aria-hidden="true" class="mt-2.5 size-2 shrink-0 bg-ochre"></span>' . esc_html( $line ) . '</li>';
	}
	echo '</ul></div>';
	igpa_band_close();
}

$pubs = array_filter( igpa_publications(), fn( $p ) => in_array( $person->ID, array_map( 'intval', (array) igpa_meta( $p->ID, 'authors', array() ) ), true ) );
if ( $pubs ) {
	igpa_band_open( 'paper' );
	igpa_section_head( 'Publications' );
	igpa_grid( $pubs, 'igpa_publication_card' );
	igpa_band_close();
}
$talks = igpa_lines( $person->ID, 'presentations' );
if ( $talks ) {
	igpa_band_open();
	igpa_section_head( 'Presentation' );
	echo '<ul class="grid max-w-3xl gap-4">';
	foreach ( $talks as $talk ) {
		echo '<li class="border-l-4 border-ochre pl-5 text-lg leading-relaxed">' . esc_html( $talk ) . '</li>';
	}
	echo '</ul>';
	igpa_band_close();
}
// Only projects this person is recorded on; sharing a focus area is not enough.
$projects = array_filter( igpa_projects(), fn( $p ) => in_array( $person->ID, array_map( 'intval', (array) igpa_meta( $p->ID, 'team', array() ) ), true ) );
if ( $projects ) {
	igpa_band_open();
	igpa_section_head( 'Projects' );
	igpa_grid( $projects, 'igpa_project_card' );
	igpa_band_close();
}
$key        = array_search( $group, IGPA_GROUPS, true );
$colleagues = array_filter(
	igpa_posts( 'igpa_person', array( 'orderby' => 'menu_order', 'order' => 'ASC' ) ),
	fn( $p ) => $p->ID !== $person->ID && in_array( $key, (array) igpa_meta( $p->ID, 'groups', array() ), true )
);
if ( $colleagues ) {
	igpa_band_open();
	igpa_section_head( $group, array( 'href' => "/people#$key", 'link' => 'All people' ) );
	echo '<div class="grid grid-cols-2 gap-x-5 gap-y-8 md:grid-cols-3 lg:grid-cols-5">';
	foreach ( array_slice( $colleagues, 0, 5 ) as $colleague ) {
		igpa_person_card( $colleague, 'board' === $key ? igpa_meta( $colleague->ID, 'board_role' ) : '' );
	}
	echo '</div>';
	igpa_band_close();
}
igpa_newsletter();
get_footer();
