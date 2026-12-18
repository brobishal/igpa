<?php
defined( 'ABSPATH' ) || exit;
get_header();
igpa_page_header();
igpa_newsletter();
$ways = array(
	array( 'mail', 'Email', 'The Institute Monthly and new publication alerts.' ),
	array( 'calendar-days', 'Events', 'Invitations and recordings of our dialogues.' ),
	array( 'mic', 'Podcast', 'How Nepal Decides, a monthly conversation.' ),
	array( 'rss', 'RSS', 'All new items, in your feed reader.' ),
);
igpa_band_open();
echo '<ul class="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">';
foreach ( $ways as $way ) {
	if ( 'Podcast' === $way[1] && igpa_is_empty_section( 'podcast' ) ) {
		continue;
	}
	echo '<li class="rounded-2xl border p-6">';
	igpa_icon( $way[0], 'size-7 text-maroon' );
	printf( '<h2 class="mt-4 text-xl font-semibold">%s</h2><p class="mt-2 text-sm text-slate">%s</p>', esc_html( $way[1] ), esc_html( $way[2] ) );
	if ( 'RSS' === $way[1] ) {
		printf( '<a href="%s" class="mt-3 inline-block font-semibold text-maroon underline">Open the feed</a>', esc_url( get_feed_link() ) );
	}
	echo '</li>';
}
echo '</ul>';
if ( igpa_social_links() ) {
	echo '<ul class="mt-10 flex flex-wrap gap-6">';
	foreach ( igpa_social_links() as $name => $url ) {
		printf( '<li><a href="%s" rel="me noopener" class="font-semibold text-maroon underline">%s</a></li>', esc_url( $url ), esc_html( $name ) );
	}
	echo '</ul>';
}
igpa_band_close();
get_footer();
