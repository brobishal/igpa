<?php
defined( 'ABSPATH' ) || exit;
get_header();
igpa_page_header( array( array( 'About', '/about' ) ) );
igpa_band_open();
echo '<ul class="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">';
foreach ( igpa_data( 'partners' ) as $p ) {
	echo '<li class="rounded-2xl border p-6">';
	if ( ! empty( $p[3] ) ) {
		igpa_partner_logo( $p, '', 'mb-4 h-auto w-48' );
	}
	printf( '<span class="text-xs font-semibold tracking-wider text-maroon uppercase">%s</span><h2 class="mt-3 text-xl font-semibold">%s</h2><p class="mt-2 text-sm text-slate">%s</p></li>', esc_html( $p[1] ), esc_html( $p[0] ), esc_html( $p[2] ) );
}
echo '</ul>';
igpa_band_close();
igpa_newsletter();
get_footer();
