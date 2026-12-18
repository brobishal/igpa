<?php
defined( 'ABSPATH' ) || exit;
get_header();
the_post();
$project = get_post();
$id      = $project->ID;
$area    = igpa_area( $id );
$facts   = array_filter( array( 'Client' => igpa_meta( $id, 'client' ), 'Period' => igpa_meta( $id, 'period' ), 'Status' => igpa_meta( $id, 'status' ), 'Where' => igpa_meta( $id, 'where' ) ) );
$methods = igpa_lines( $id, 'methods' );
$map     = (int) igpa_meta( $id, 'map' );

igpa_page_hero(
	array(
		'eyebrow' => $area ? $area->post_title : 'Project',
		'title'   => $project->post_title,
		'crumbs'  => array( array( 'Our work', '/our-work' ), array( 'Projects', '/our-work/projects' ), array( $project->post_title, null ) ),
		'extra'   => function () use ( $facts ) {
			echo '<dl class="mt-10 grid gap-px overflow-hidden rounded-2xl border bg-rule sm:grid-cols-2 lg:grid-cols-4">';
			foreach ( $facts as $term => $value ) {
				printf( '<div class="bg-white p-5"><dt class="text-[0.6875rem] font-semibold tracking-[0.12em] text-slate uppercase">%s</dt><dd class="mt-1 font-medium">%s</dd></div>', esc_html( $term ), esc_html( $value ) );
			}
			echo '</dl>';
		},
	)
);
igpa_band_open();
echo '<div class="grid justify-between gap-14 lg:grid-cols-[minmax(0,42rem)_20rem]"><div>';
the_post_thumbnail( 'large', array( 'class' => 'mb-8 aspect-video w-full object-cover', 'alt' => '', 'sizes' => '(min-width: 1024px) 672px, 100vw' ) );
echo '<div class="entry font-serif text-[1.1875rem] leading-[1.7]">';
the_content();
echo '</div>';
if ( $methods ) {
	echo '<h2 class="mt-10 mb-5 text-2xl font-bold">' . esc_html( igpa_meta( $id, 'methods_title', 'Methods' ) ) . '</h2><ol class="grid gap-3">';
	foreach ( $methods as $i => $method ) {
		printf( '<li class="flex items-center gap-4 rounded-xl border p-4"><span class="grid size-8 shrink-0 place-items-center rounded-full bg-maroon text-sm font-semibold text-white">%d</span>%s</li>', $i + 1, esc_html( $method ) );
	}
	echo '</ol>';
}
$client = trim( preg_split( '/[,;(]/', igpa_meta( $id, 'client' ) )[0] );
if ( $client ) {
	echo '<h2 class="mt-10 mb-3 text-2xl font-bold">Outputs</h2><p>Report prepared for ' . esc_html( $client ) . '; available on request.</p>';
	igpa_arrow_link( '/contact', 'Ask for it', 'mt-2' );
}
echo '</div><aside class="grid content-start gap-5">';
if ( $map && wp_attachment_is_image( $map ) ) {
	echo '<div class="rounded-2xl border p-5">';
	igpa_side_heading( 'Study area', 'mb-3' );
	echo wp_get_attachment_image( $map, 'large', false, array( 'class' => 'h-auto w-full', 'alt' => 'Map: ' . igpa_meta( $id, 'where' ) ) );
	echo '</div>';
}
igpa_area_box( $area );
igpa_share_bar( $project->post_title );
echo '</aside></div>';
igpa_band_close();

$experts = $area ? igpa_related( $area->ID, 'experts' ) : array();
if ( $experts ) {
	igpa_band_open( 'paper' );
	igpa_section_head( 'Team members who work in this area' );
	igpa_grid( $experts, 'igpa_person_card', 'grid grid-cols-2 gap-6 md:grid-cols-3 lg:grid-cols-6' );
	igpa_band_close();
}
$related = array_filter( igpa_projects(), fn( $p ) => $p->ID !== $id && $area && in_array( $area->ID, igpa_area_ids( $p->ID ), true ) );
if ( $related ) {
	igpa_band_open();
	igpa_section_head( 'Related projects' );
	igpa_grid( array_slice( $related, 0, 3 ), 'igpa_project_card' );
	igpa_band_close();
}
igpa_newsletter();
get_footer();
