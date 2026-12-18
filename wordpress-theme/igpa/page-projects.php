<?php
defined( 'ABSPATH' ) || exit;
get_header();
igpa_page_header( array( array( 'Our work', '/our-work' ) ), fn() => igpa_arrow_link( '/our-work/where-we-work', 'See them by province', 'mt-6' ) );
$areas = igpa_posts( 'igpa_area', array( 'orderby' => 'menu_order', 'order' => 'ASC' ) );
igpa_band_open();
echo '<div data-project-filter><div class="mb-8 flex flex-wrap gap-2" role="group" aria-label="Filter by focus area">';
$button = function ( $id, $label ) {
	printf( '<button type="button" data-area="%s" aria-pressed="%s" class="%s %s h-auto min-h-10 rounded-full px-4 py-2 whitespace-normal">%s</button>', esc_attr( $id ), $id ? 'false' : 'true', esc_attr( IGPA_BUTTON ), esc_attr( $id ? IGPA_OUTLINE : IGPA_PRIMARY ), esc_html( $label ) );
};
$button( '', 'All' );
foreach ( $areas as $area ) {
	$button( $area->ID, str_replace( ' and Sustainable Development', '', explode( ',', $area->post_title )[0] ) );
}
echo '</div><div class="' . esc_attr( IGPA_GRID3 ) . '">';
foreach ( igpa_projects() as $project ) {
	echo '<div class="grid" data-areas="' . esc_attr( implode( ' ', igpa_area_ids( $project->ID ) ) ) . '">';
	igpa_project_card( $project );
	echo '</div>';
}
echo '</div><p class="text-lg text-slate" data-empty hidden>No projects in this area yet.</p></div>';
igpa_band_close();
igpa_newsletter();
get_footer();
