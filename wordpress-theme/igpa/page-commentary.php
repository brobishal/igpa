<?php
defined( 'ABSPATH' ) || exit;
get_header();
igpa_page_header( array( array( 'Publications', '/publications' ) ) );
igpa_band_open();
igpa_grid( igpa_posts( 'igpa_commentary' ), 'igpa_publication_card' );
printf( '<a href="%s" class="mt-8 inline-block font-semibold text-maroon underline">Commentary RSS feed</a>', esc_url( igpa_feed_url( array( 'post_type' => 'igpa_commentary' ) ) ) );
igpa_band_close();
igpa_newsletter();
get_footer();
