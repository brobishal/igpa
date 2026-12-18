<?php
defined( 'ABSPATH' ) || exit;
get_header();
igpa_page_header();
igpa_band_open( 'white', 'upcoming' );
igpa_section_head( 'Upcoming' );
$text = trim( get_queried_object()->post_content );
if ( $text ) {
	echo '<div class="entry max-w-3xl">' . apply_filters( 'the_content', $text ) . '</div>';
} else {
	printf( '<p class="rounded-2xl border border-dashed p-8 text-lg text-slate">No events are scheduled right now. <a href="%s" class="font-semibold text-maroon underline">Subscribe to event invitations</a>.</p>', esc_url( igpa_url( '/subscribe' ) ) );
}
igpa_band_close();
igpa_band_open( 'paper', 'past' );
igpa_section_head( 'Past events' );
echo '<ul class="grid gap-4">';
foreach ( igpa_posts( 'igpa_event' ) as $e ) {
	printf( '<li><a href="%s" class="group flex gap-5 rounded-2xl border bg-white p-5 transition hover:border-maroon/40 hover:shadow-lg"><span class="grid w-20 shrink-0 place-items-center self-start rounded-xl bg-maroon py-3 text-white">', esc_url( get_permalink( $e ) ) );
	igpa_icon( 'calendar-days', 'size-5' );
	printf( '<span class="mt-1 font-serif text-lg font-bold">%s</span></span><span><span class="text-xs font-semibold tracking-wider text-maroon uppercase">%s</span><span class="mt-1 block font-serif text-xl font-semibold group-hover:text-maroon">%s</span><span class="mt-1 block text-sm text-slate">%s</span></span></a></li>', esc_html( igpa_meta( $e->ID, 'year' ) ), esc_html( igpa_meta( $e->ID, 'kind' ) ), esc_html( $e->post_title ), esc_html( igpa_meta( $e->ID, 'place' ) ) );
}
echo '</ul>';
igpa_band_close();
igpa_newsletter();
get_footer();
