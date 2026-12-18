<?php
defined( 'ABSPATH' ) || exit;
get_header();
the_post();
$news = get_post();
igpa_page_hero(
	array(
		'eyebrow' => igpa_meta( $news->ID, 'kind', 'Announcement' ) . ' · ' . get_the_date( 'j F Y' ),
		'title'   => $news->post_title,
		'crumbs'  => array( array( 'News', '/news' ), array( $news->post_title, null ) ),
	)
);
igpa_band_open();
echo '<div class="entry max-w-2xl">';
the_content();
echo '</div>';
igpa_band_close();
igpa_newsletter();
get_footer();
