<?php
defined( 'ABSPATH' ) || exit;
get_header();
igpa_page_header();
igpa_band_open();
get_template_part( 'template-parts/library' );
printf( '<a href="%s" class="mt-8 inline-block font-semibold text-maroon underline">Publications RSS feed</a>', esc_url( igpa_feed_url( array( 'post_type' => 'igpa_pub' ) ) ) );
igpa_band_close();
igpa_newsletter();
get_footer();
