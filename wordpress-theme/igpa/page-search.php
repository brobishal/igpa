<?php
defined( 'ABSPATH' ) || exit;
get_header();
igpa_page_header();
$by_order = array( 'orderby' => 'menu_order', 'order' => 'ASC' );
$index    = array(
	'Publications and commentary' => array_map( fn( $p ) => array( $p, igpa_type_label( $p ) . ' ' . $p->post_excerpt ), igpa_publications() ),
	'Projects'                    => array_map( fn( $p ) => array( $p, igpa_meta( $p->ID, 'client' ) . ' ' . $p->post_content . ' ' . igpa_meta( $p->ID, 'where' ) ), igpa_posts( 'igpa_project' ) ),
	'Team'                        => array_map( fn( $p ) => array( $p, igpa_meta( $p->ID, 'role' ) . ' ' . $p->post_content ), igpa_posts( 'igpa_person', $by_order ) ),
	'Focus areas'                 => array_map( fn( $p ) => array( $p, $p->post_content ), igpa_posts( 'igpa_area', $by_order ) ),
);
igpa_band_open();
echo '<div class="max-w-3xl" data-search-results>';
printf( '<input type="search" aria-label="Search the site" placeholder="Search publications, projects and people" class="%s h-12 bg-transparent text-base">', esc_attr( IGPA_INPUT ) );
echo '<p role="status" class="mt-4 text-slate">Type a word to search.</p>';
foreach ( $index as $group => $items ) {
	printf( '<section class="mt-10" hidden><h2 class="mb-2 text-2xl font-bold">%s</h2><ul class="divide-y border-y">', esc_html( $group ) );
	foreach ( $items as list( $found, $text ) ) {
		printf( '<li data-text="%s"><a href="%s"%s class="block py-4 font-serif text-lg font-semibold hover:text-maroon">%s</a></li>', esc_attr( $found->post_title . ' ' . wp_strip_all_tags( $text ) ), esc_url( get_permalink( $found ) ), igpa_lang( $found->post_title ), esc_html( $found->post_title ) );
	}
	echo '</ul></section>';
}
echo '</div>';
igpa_band_close();
get_footer();
