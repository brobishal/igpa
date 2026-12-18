<?php
defined( 'ABSPATH' ) || exit;
get_header();
the_post();
$item = get_post();
$area = igpa_area( $item->ID );
igpa_page_hero(
	array(
		'eyebrow' => 'Commentary',
		'title'   => $item->post_title,
		'crumbs'  => array( array( 'Publications', '/publications' ), array( 'Commentary', '/commentary' ), array( $item->post_title, null ) ),
		'extra'   => function () use ( $item ) {
			$by = array_filter( array( igpa_date_label( $item ), igpa_author_names( $item->ID ), igpa_meta( $item->ID, 'lang' ) ) );
			echo '<p class="mt-6 text-slate">' . esc_html( implode( ' · ', $by ) ) . '</p>';
		},
	)
);
igpa_band_open();
echo '<div class="grid justify-between gap-14 lg:grid-cols-[minmax(0,42rem)_20rem]"><div>';
if ( trim( $item->post_content ) ) {
	echo '<div class="entry font-serif text-[1.1875rem] leading-[1.7]"' . igpa_lang( $item->post_content ) . '>';
	the_content();
	echo '</div>';
} else {
	echo '<p class="rounded-2xl bg-paper p-6">This piece was first published on our previous website. Its full text will appear here once it has been moved across with its author and original outlet.</p>';
}
igpa_arrow_link( '/commentary', 'More commentary', 'mt-6' );
echo '</div><aside class="grid content-start gap-5">';
igpa_area_box( $area );
igpa_share_bar( $item->post_title );
echo '</aside></div>';
igpa_band_close();

$related = array_filter( igpa_publications(), fn( $p ) => $p->ID !== $item->ID && $area && (int) igpa_meta( $p->ID, 'area' ) === $area->ID );
if ( $related ) {
	igpa_band_open( 'paper' );
	igpa_section_head( 'Related' );
	igpa_grid( array_slice( $related, 0, 3 ), 'igpa_publication_card' );
	igpa_band_close();
}
igpa_newsletter();
get_footer();
