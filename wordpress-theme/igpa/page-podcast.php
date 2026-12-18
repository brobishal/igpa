<?php
defined( 'ABSPATH' ) || exit;
get_header();
igpa_page_header(
	array( array( 'Listen and watch', '/listen' ) ),
	function () {
		printf( '<a href="%s" class="%s %s mt-8 h-11 rounded-lg px-6">Get new episodes</a>', esc_url( igpa_url( '/subscribe' ) ), esc_attr( IGPA_BUTTON ), esc_attr( IGPA_PRIMARY ) );
	}
);
igpa_band_open();
igpa_section_head( 'Episodes' );
igpa_media_grid( 'igpa_episode' );
igpa_band_close();
igpa_newsletter();
get_footer();
