<?php
defined( 'ABSPATH' ) || exit;
get_header();
igpa_page_header();
if ( trim( get_queried_object()->post_content ) ) {
	igpa_band_open();
	echo '<div class="entry max-w-2xl">' . apply_filters( 'the_content', get_queried_object()->post_content ) . '</div>';
	igpa_band_close();
}
get_footer();
