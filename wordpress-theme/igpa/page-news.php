<?php
defined( 'ABSPATH' ) || exit;
get_header();
igpa_page_header();
igpa_band_open();
echo '<ul class="max-w-3xl divide-y border-y">';
foreach ( igpa_posts( 'igpa_news', array( 'orderby' => 'date', 'order' => 'DESC' ) ) as $news ) {
	$link = igpa_meta( $news->ID, 'link' );
	printf(
		'<li class="py-6"><span class="text-xs font-semibold tracking-[0.08em] text-maroon uppercase">%s · %s</span><h2%s class="mt-2 text-xl font-semibold"><a href="%s" class="title-line">%s</a></h2></li>',
		esc_html( igpa_meta( $news->ID, 'kind', 'Announcement' ) ),
		esc_html( get_the_date( 'j F Y', $news ) ),
		igpa_lang( $news->post_title ),
		esc_url( $link ? $link : get_permalink( $news ) ),
		esc_html( $news->post_title )
	);
}
echo '</ul>';
igpa_band_close();
igpa_newsletter();
get_footer();
