<?php
defined( 'ABSPATH' ) || exit;
get_header();
igpa_page_hero( array( 'title' => wp_strip_all_tags( get_the_archive_title() ), 'crumbs' => array( array( 'Posts', null ) ) ) );
igpa_band_open();
while ( have_posts() ) {
	the_post();
	echo '<article class="entry mb-10 max-w-2xl">';
	printf( '<h2><a href="%s">%s</a></h2>', esc_url( get_permalink() ), esc_html( get_the_title() ) );
	is_singular() ? the_content() : the_excerpt();
	echo '</article>';
}
the_posts_pagination();
igpa_band_close();
get_footer();
