<?php
defined( 'ABSPATH' ) || exit;
get_header();
igpa_page_header( array( array( 'Our work', '/our-work' ) ) );
$levels = array(
	'Federal'            => 'Ministry of Industry, Commerce and Supplies; National Pride Projects across ministries; Nepal’s hydrological and meteorological services.',
	'Provincial'         => 'The provincial governments of Koshi, Madhesh, Lumbini and Karnali.',
	'Local'              => 'Fieldwork in Sindhupalchowk, Pokhara, Nepalgunj and Kathmandu.',
	'Economic corridors' => 'Koshi Highway (Sunsari–Morang–Dharan), Siddhartha Highway (Rupandehi–Kaski), Mahendra Highway (Jhapa–Chitwan).',
);
igpa_band_open();
printf( '<img src="%s" alt="Map of Nepal showing provinces, fieldwork sites and highway corridors where the Institute has worked" width="1920" height="1080" class="mx-auto h-auto w-full max-w-5xl">', esc_url( igpa_asset( 'images/maps/map-where-we-work-brand.png' ) ) );
echo '<ul class="mt-4 flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm text-slate" aria-hidden="true"><li class="flex items-center gap-2"><span class="size-3 rounded-sm bg-[#e3bcb8]"></span>Provinces we have worked with</li><li class="flex items-center gap-2"><span class="size-3 rounded-full bg-maroon"></span>Fieldwork sites</li><li class="flex items-center gap-2"><span class="h-0.5 w-5 bg-ink"></span>Highway corridors</li></ul>';
echo '<dl class="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">';
foreach ( $levels as $term => $text ) {
	printf( '<div class="border-t-2 border-maroon pt-4"><dt class="font-serif text-lg font-semibold">%s</dt><dd class="mt-2 text-sm text-slate">%s</dd></div>', esc_html( $term ), esc_html( $text ) );
}
echo '</dl>';
igpa_band_close();

$projects = igpa_projects();
$in       = fn( $name ) => array_filter( $projects, fn( $p ) => in_array( $name, (array) igpa_meta( $p->ID, 'provinces', array() ), true ) );
igpa_band_open( 'paper' );
igpa_section_head( 'Projects by province' );
echo '<div class="grid gap-8 lg:grid-cols-[16rem_1fr]" data-provinces><div class="flex flex-wrap gap-2 lg:flex-col" role="group" aria-label="Choose a province">';
foreach ( IGPA_PROVINCES as $i => $name ) {
	printf( '<button type="button" data-province="%s" aria-pressed="%s" class="%s %s h-auto min-h-11 justify-between gap-6 rounded-lg px-4 py-2">%s <span class="opacity-70">%d</span></button>', esc_attr( $name ), $i ? 'false' : 'true', esc_attr( IGPA_BUTTON ), esc_attr( $i ? IGPA_OUTLINE : IGPA_PRIMARY ), esc_html( $name ), count( $in( $name ) ) );
}
echo '</div><div aria-live="polite">';
foreach ( IGPA_PROVINCES as $i => $name ) {
	printf( '<div data-province-panel="%s"%s><h3 class="text-2xl font-semibold">%s</h3>', esc_attr( $name ), $i ? ' hidden' : '', esc_html( $name ) );
	$list = $in( $name );
	if ( $list ) {
		echo '<ul class="mt-4 divide-y border-y">';
		foreach ( $list as $p ) {
			printf( '<li><a href="%s" class="group block py-4"><span class="block font-serif text-lg font-semibold group-hover:text-maroon">%s</span><span class="text-sm text-slate">%s · %s</span></a></li>', esc_url( get_permalink( $p ) ), esc_html( $p->post_title ), esc_html( igpa_meta( $p->ID, 'client' ) ), esc_html( igpa_meta( $p->ID, 'period' ) ) );
		}
		echo '</ul>';
	} else {
		echo '<p class="mt-4 text-slate">No assignments recorded here since 2022.</p>';
	}
	echo '</div>';
}
echo '</div></div>';
igpa_band_close();
igpa_newsletter();
get_footer();
