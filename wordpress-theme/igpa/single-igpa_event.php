<?php
defined( 'ABSPATH' ) || exit;
get_header();
the_post();
$event   = get_post();
$project = igpa_related( $event->ID, 'project' )[0] ?? null;
igpa_page_hero(
	array(
		'eyebrow' => igpa_meta( $event->ID, 'kind' ) . ' · ' . igpa_meta( $event->ID, 'year' ),
		'title'   => $event->post_title,
		'lead'    => igpa_meta( $event->ID, 'place' ),
		'crumbs'  => array( array( 'Events', '/events' ), array( $event->post_title, null ) ),
	)
);
igpa_band_open();
echo '<div class="entry max-w-2xl font-serif text-[1.1875rem] leading-[1.7]">';
the_content();
echo '</div>';
igpa_arrow_link( $project ? get_permalink( $project ) : '/events', $project ? 'Read about the project' : 'All events', 'mt-6' );
igpa_band_close();
igpa_newsletter();
get_footer();
