<?php

defined( 'ABSPATH' ) || exit;

function igpa_asset( $path ) {
	return get_theme_file_uri( "assets/$path" );
}

/** A site path such as "/publications?type=x" or "/people#board" as a full address. */
function igpa_url( $path ) {
	if ( preg_match( '#^(https?:|mailto:|tel:)#', $path ) ) {
		return $path;
	}
	preg_match( '/^([^?#]*)(.*)$/', $path, $m );
	$base = trim( $m[1], '/' );
	return home_url( '' === $base ? '/' : "/$base/" ) . $m[2];
}

function igpa_data( $key ) {
	static $data = null;
	if ( null === $data ) {
		$data = json_decode( file_get_contents( get_theme_file_path( 'data/content.json' ) ), true );
	}
	return $data[ $key ] ?? array();
}

function igpa_icon( $name, $class = '' ) {
	static $icons = null;
	if ( null === $icons ) {
		$icons = json_decode( file_get_contents( get_theme_file_path( 'data/icons.json' ) ), true );
	}
	printf(
		'<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="%s" aria-hidden="true">%s</svg>',
		esc_attr( $class ),
		$icons[ $name ] ?? '' // Shapes shipped with the theme.
	);
}

function igpa_json_ld( $data ) {
	echo '<script type="application/ld+json">' . wp_json_encode( $data, JSON_HEX_TAG | JSON_UNESCAPED_UNICODE ) . '</script>';
}

/** `lang="ne"` for text written in Devanagari. */
function igpa_lang( $text ) {
	return preg_match( '/\p{Devanagari}/u', $text ) ? ' lang="ne"' : '';
}

function igpa_meta( $post_id, $key, $default = '' ) {
	$value = get_post_meta( $post_id, "igpa_$key", true );
	return '' === $value || array() === $value ? $default : $value;
}

/** A multi-line field as a list. */
function igpa_lines( $post_id, $key ) {
	return array_values( array_filter( array_map( 'trim', explode( "\n", (string) igpa_meta( $post_id, $key ) ) ) ) );
}

/** Posts chosen in a relation field, in the order saved. */
function igpa_related( $post_id, $key ) {
	$ids = array_filter( array_map( 'intval', (array) igpa_meta( $post_id, $key, array() ) ) );
	return $ids ? array_values( array_filter( array_map( 'get_post', $ids ), fn( $p ) => $p && 'publish' === $p->post_status ) ) : array();
}

function igpa_posts( $type, $args = array() ) {
	return get_posts(
		array_merge(
			array(
				'post_type'        => $type,
				'numberposts'      => -1,
				'orderby'          => array( 'menu_order' => 'ASC', 'date' => 'DESC' ),
				'suppress_filters' => false,
			),
			$args
		)
	);
}

function igpa_publications() {
	return igpa_posts( array( 'igpa_pub', 'igpa_commentary' ), array( 'orderby' => array( 'menu_order' => 'ASC', 'date' => 'DESC' ) ) );
}

function igpa_projects() {
	$projects = igpa_posts( 'igpa_project' );
	usort( $projects, fn( $a, $b ) => (float) igpa_meta( $b->ID, 'sort' ) <=> (float) igpa_meta( $a->ID, 'sort' ) );
	return $projects;
}

/** Main focus area plus any others, as post IDs. */
function igpa_area_ids( $post_id ) {
	return array_filter( array_map( 'intval', array_merge( array( igpa_meta( $post_id, 'area', 0 ) ), (array) igpa_meta( $post_id, 'also', array() ) ) ) );
}

function igpa_area( $post_id ) {
	$area = (int) igpa_meta( $post_id, 'area', 0 );
	return $area ? get_post( $area ) : null;
}

function igpa_short_area( $post_id ) {
	$area = igpa_area( $post_id );
	return $area ? explode( ',', $area->post_title )[0] : '';
}

function igpa_type_label( $post ) {
	return 'igpa_commentary' === $post->post_type ? 'Commentary' : igpa_meta( $post->ID, 'type', 'Publication' );
}

/** The date as typed by the editor, or the WordPress publish date. */
function igpa_date_label( $post ) {
	return igpa_meta( $post->ID, 'date_label', get_the_date( 'j F Y', $post ) );
}

function igpa_author_names( $post_id ) {
	return implode( ', ', wp_list_pluck( igpa_related( $post_id, 'authors' ), 'post_title' ) );
}

function igpa_show_samples() {
	return (bool) igpa_setting( 'show_samples' );
}

/** Sections with nothing published yet: "listen", "podcast", "videos", "commentary", "news". */
function igpa_is_empty_section( $slug ) {
	switch ( $slug ) {
		case 'listen':
			return ! igpa_media( 'igpa_episode' ) && ! igpa_media( 'igpa_video' );
		case 'podcast':
			return ! igpa_media( 'igpa_episode' );
		case 'videos':
			return ! igpa_media( 'igpa_video' );
		case 'commentary':
			return ! igpa_posts( 'igpa_commentary' );
		case 'news':
			return ! igpa_posts( 'igpa_news' );
	}
	return false;
}

/** False for links to empty sections, so menus leave them out. */
function igpa_is_shown( $url ) {
	$path = trim( (string) wp_parse_url( $url, PHP_URL_PATH ), '/' );
	if ( str_contains( (string) wp_parse_url( $url, PHP_URL_QUERY ), 'type=Working' ) ) {
		return (bool) igpa_posts( 'igpa_pub' );
	}
	return ! igpa_is_empty_section( basename( $path ) );
}

add_action(
	'template_redirect',
	function () {
		$empty  = is_page() && igpa_is_empty_section( get_post_field( 'post_name', get_queried_object_id() ) );
		$sample = is_singular( array( 'igpa_episode', 'igpa_video' ) ) && ! igpa_show_samples() && igpa_meta( get_queried_object_id(), 'sample' );
		if ( $empty || $sample ) {
			global $wp_query;
			$wp_query->set_404();
			status_header( 404 );
			nocache_headers();
		}
	}
);

add_filter(
	'wp_sitemaps_posts_query_args',
	function ( $args, $post_type ) {
		if ( 'page' === $post_type ) {
			foreach ( array( 'listen', 'podcast', 'videos', 'commentary', 'news' ) as $slug ) {
				$page = igpa_is_empty_section( $slug ) ? get_page_by_path( $slug ) : null;
				if ( $page ) {
					$args['post__not_in'][] = $page->ID;
				}
			}
		}
		return $args;
	},
	10,
	2
);

/** Social accounts that have an address in Settings > Institute details. */
function igpa_social_links() {
	$links = array();
	foreach ( array( 'linkedin' => 'LinkedIn', 'facebook' => 'Facebook', 'x' => 'X', 'youtube' => 'YouTube', 'spotify' => 'Spotify', 'whatsapp' => 'WhatsApp Channel' ) as $key => $label ) {
		$url = igpa_setting( "social_$key" );
		if ( $url ) {
			$links[ $label ] = $url;
		}
	}
	return $links;
}
