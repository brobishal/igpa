<?php
defined( 'ABSPATH' ) || exit;
get_header();
igpa_page_header(
	array( array( 'About', '/about' ) ),
	function () {
		$email = igpa_setting( 'email' );
		printf( '<p class="mt-6">For interviews: <a href="mailto:%s" class="font-semibold text-maroon underline">%s</a> · %s</p>', esc_attr( $email ), esc_html( $email ), esc_html( igpa_setting( 'phone' ) ) );
	}
);
foreach ( igpa_posts( 'igpa_area', array( 'orderby' => 'menu_order', 'order' => 'ASC' ) ) as $i => $area ) {
	igpa_band_open( $i % 2 ? 'paper' : 'white', '', 'py-10 md:py-14' );
	igpa_section_head( $area->post_title );
	igpa_grid( igpa_related( $area->ID, 'experts' ), 'igpa_person_card', 'grid grid-cols-2 gap-6 md:grid-cols-4 lg:grid-cols-6' );
	igpa_band_close();
}
igpa_newsletter();
get_footer();
