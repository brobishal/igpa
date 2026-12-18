<?php
defined( 'ABSPATH' ) || exit;
get_header();
the_post();
$area     = get_post();
$id       = $area->ID;
$inside   = fn( $p ) => in_array( $id, igpa_area_ids( $p->ID ), true );
$projects = array_filter( igpa_projects(), $inside );
$pubs     = array_filter( igpa_publications(), $inside );
igpa_page_hero(
	array(
		'eyebrow' => 'Focus area',
		'title'   => $area->post_title,
		'lead'    => trim( wp_strip_all_tags( $area->post_content ) ),
		'crumbs'  => array( array( 'Our work', '/our-work' ), array( $area->post_title, null ) ),
	)
);
$questions = igpa_lines( $id, 'questions' );
if ( $questions ) {
	igpa_band_open();
	igpa_section_head( 'Questions we work on' );
	echo '<ol class="grid gap-6 md:grid-cols-3">';
	foreach ( $questions as $i => $q ) {
		printf( '<li class="rounded-2xl border-t-4 border-maroon bg-paper p-6"><span class="font-serif text-4xl text-maroon">%d</span><h3 class="mt-4 text-xl leading-snug font-semibold">%s</h3></li>', $i + 1, esc_html( $q ) );
	}
	echo '</ol>';
	igpa_band_close();
}
if ( 'technology' === $area->post_name ) {
	igpa_flagship();
}
igpa_band_open( 'paper' );
igpa_section_head( 'Lead experts' );
igpa_grid( igpa_related( $id, 'experts' ), 'igpa_person_card', 'grid grid-cols-2 gap-6 md:grid-cols-3 lg:grid-cols-6' );
igpa_band_close();

igpa_band_open();
igpa_section_head( 'Projects' );
if ( $projects ) {
	igpa_grid( $projects, 'igpa_project_card' );
} else {
	echo '<p class="max-w-xl text-lg text-slate">Our research programme in this area is being built. Subscribe to hear when the first studies are published.</p>';
}
igpa_band_close();
if ( $pubs ) {
	igpa_band_open( 'paper' );
	igpa_section_head( 'Publications and commentary', array( 'href' => '/publications?area=' . $area->post_name, 'link' => 'See all in this area' ) );
	igpa_grid( array_slice( $pubs, 0, 6 ), 'igpa_publication_card' );
	igpa_band_close();
}
igpa_band_open( 'white', '', 'py-10 md:py-12' );
echo '<div class="flex flex-wrap items-center gap-3"><strong class="mr-2 font-serif text-lg">Follow this area</strong>';
foreach ( array( 'Email alerts' => igpa_url( '/subscribe' ), 'RSS feed' => igpa_feed_url( array( 'area' => $area->post_name ) ) ) as $label => $href ) {
	printf( '<a href="%s" class="%s %s h-10 rounded-lg px-4">%s</a>', esc_url( $href ), esc_attr( IGPA_BUTTON ), esc_attr( IGPA_OUTLINE ), esc_html( $label ) );
}
echo '</div>';
igpa_band_close();
igpa_newsletter();
get_footer();
