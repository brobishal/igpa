<?php
defined( 'ABSPATH' ) || exit;
get_header();
the_post();
$video  = get_post();
$sample = igpa_meta( $video->ID, 'sample' );
igpa_page_hero(
	array(
		'eyebrow' => igpa_meta( $video->ID, 'series', 'Video' ) . ( $sample ? ' · Sample' : '' ),
		'title'   => $video->post_title,
		'crumbs'  => array( array( 'Listen and watch', '/listen' ), array( 'Videos', '/videos' ), array( $video->post_title, null ) ),
	)
);
igpa_band_open();
if ( trim( $video->post_content ) ) {
	echo '<div class="entry max-w-4xl">';
	the_content();
	echo '</div>';
} else {
	echo '<div class="grid aspect-video max-w-4xl place-items-center rounded-2xl bg-ink text-center text-white"><span><span class="mx-auto grid size-16 place-items-center rounded-full bg-white text-maroon">';
	igpa_icon( 'play', 'size-7 fill-current' );
	echo '</span><span class="mt-4 block px-6">The YouTube player appears here and loads only when clicked.</span></span></div>';
}
igpa_arrow_link( '/videos', 'All videos', 'mt-8' );
igpa_band_close();
igpa_newsletter();
get_footer();
