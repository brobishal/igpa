<?php
defined( 'ABSPATH' ) || exit;
get_header();
igpa_page_header( array( array( 'Listen and watch', '/listen' ) ) );
igpa_band_open();
igpa_media_grid( 'igpa_video' );
igpa_band_close();
igpa_newsletter();
get_footer();
