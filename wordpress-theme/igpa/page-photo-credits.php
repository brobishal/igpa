<?php
defined( 'ABSPATH' ) || exit;
get_header();
igpa_page_header();
// Creative Commons licences require the author, source and licence to be shown.
$photos = array(
	array( 'Hills of Nepal', 'Pranish subedi', 'BY-SA 4.0', 'Click_of_hills.jpg' ),
	array( 'Weather and flood alert station at Tso Rolpa', 'Kapilkhatri19', 'BY-SA 3.0', 'Flood_alert_equipment_at_Tso-Rolpa.jpg' ),
);
igpa_band_open();
echo '<ul class="border-b">';
foreach ( $photos as list( $title, $author, $licence, $file ) ) {
	printf( '<li class="border-t py-4"><a href="%s" class="font-semibold text-maroon hover:underline">%s</a><span class="block text-sm text-slate">%s, <a href="%s" class="underline">CC %s</a></span></li>', esc_url( "https://commons.wikimedia.org/wiki/File:$file" ), esc_html( $title ), esc_html( $author ), esc_url( 'https://creativecommons.org/licenses/by-sa/' . explode( ' ', $licence )[1] . '/' ), esc_html( $licence ) );
}
echo '</ul>';
igpa_band_close();
get_footer();
