<?php
defined( 'ABSPATH' ) || exit;
get_header();
igpa_page_header( array( array( 'About', '/about' ) ) );
igpa_band_open();
echo '<div class="entry max-w-2xl rounded-2xl border border-dashed p-8 text-lg">' . apply_filters( 'the_content', get_queried_object()->post_content ) . '</div>';
igpa_band_close();
igpa_newsletter();
get_footer();
