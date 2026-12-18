<?php
defined( 'ABSPATH' ) || exit;
get_header();
igpa_page_header();
$people = igpa_posts( 'igpa_person', array( 'orderby' => 'menu_order', 'order' => 'ASC' ) );
$i      = 0;
foreach ( IGPA_GROUPS as $key => $title ) {
	igpa_band_open( $i++ % 2 ? 'paper' : 'white', $key );
	igpa_section_head( $title );
	echo '<div class="grid grid-cols-2 gap-x-6 gap-y-10 md:grid-cols-4 lg:grid-cols-6">';
	foreach ( $people as $person ) {
		if ( in_array( $key, (array) igpa_meta( $person->ID, 'groups', array() ), true ) ) {
			igpa_person_card( $person, 'board' === $key ? igpa_meta( $person->ID, 'board_role' ) : '' );
		}
	}
	echo '</div>';
	igpa_band_close();
}
igpa_newsletter();
get_footer();
