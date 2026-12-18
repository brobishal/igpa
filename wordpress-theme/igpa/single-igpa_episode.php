<?php
defined( 'ABSPATH' ) || exit;
get_header();
the_post();
$episode = get_post();
$sample  = igpa_meta( $episode->ID, 'sample' );
$number  = igpa_meta( $episode->ID, 'number' );
igpa_page_hero(
	array(
		'eyebrow' => "How Nepal Decides · Episode $number" . ( $sample ? ' · Sample' : '' ),
		'title'   => $episode->post_title,
		'lead'    => $sample ? 'A sample episode page: the layout every episode will use.' : $episode->post_excerpt,
		'crumbs'  => array( array( 'Listen and watch', '/listen' ), array( 'Podcast', '/podcast' ), array( "Episode $number", null ) ),
	)
);
igpa_band_open();
echo '<div class="max-w-2xl">';
if ( trim( $episode->post_content ) ) {
	// Paste the player's address, the chapters and the transcript into the editor.
	echo '<div class="entry">';
	the_content();
	echo '</div>';
} else {
	echo '<div class="flex items-center gap-4 rounded-2xl bg-ink p-5 text-white"><span class="grid size-12 shrink-0 place-items-center rounded-full bg-white text-maroon">';
	igpa_icon( 'play', 'size-5 fill-current' );
	echo '</span><p class="text-sm">The audio player from the podcast host appears here and loads only when clicked.</p></div>';
	echo '<h2 class="mt-10 mb-4 text-2xl font-bold">Chapters</h2><ol class="divide-y border-y">';
	foreach ( array( '00:00' => 'Introduction', '03:40' => 'How projects get on the list', '14:05' => 'Procurement and cost overruns', '26:30' => 'What would change it' ) as $time => $title ) {
		printf( '<li class="flex gap-5 py-3"><span class="w-14 text-maroon tabular-nums">%s</span>%s</li>', esc_html( $time ), esc_html( $title ) );
	}
	echo '</ol><details class="group mt-6"><summary class="flex cursor-pointer list-none items-start justify-between py-2.5 text-sm font-medium hover:underline">Transcript';
	igpa_icon( 'chevron-down', 'size-4 shrink-0 text-muted-foreground group-open:rotate-180' );
	echo '</summary><p class="pb-2.5 text-sm">The full transcript appears here, generated and checked by the Institute.</p></details>';
}
echo '</div>';
igpa_band_close();
igpa_newsletter();
get_footer();
