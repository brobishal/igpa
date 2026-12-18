<?php
/**
 * Search engines, link previews, structured data, feeds and analytics.
 */

defined( 'ABSPATH' ) || exit;

const IGPA_DOMAIN = 'https://igpa.org.np';

/** True only on the real domain. Every other address asks not to be listed. */
function igpa_is_live_site() {
	return (bool) preg_match( '/^(www\\.)?igpa\\.org\\.np$/', (string) wp_parse_url( home_url(), PHP_URL_HOST ) );
}

add_action(
	'send_headers',
	function () {
		if ( ! igpa_is_live_site() ) {
			header( 'X-Robots-Tag: noindex' );
		}
	}
);

add_filter(
	'wp_robots',
	function ( $robots ) {
		if ( ! igpa_is_live_site() ) {
			$robots['noindex'] = true;
		}
		return $robots;
	}
);

add_filter(
	'get_canonical_url',
	fn( $url ) => igpa_is_live_site() ? $url : IGPA_DOMAIN . '/' . ltrim( substr( $url, strlen( untrailingslashit( home_url() ) ) ), '/' )
);

add_action(
	'wp_head',
	function () {
		$post  = is_singular() ? get_queried_object() : null;
		$title = wp_get_document_title();
		$text  = $post ? ( $post->post_excerpt ? $post->post_excerpt : $post->post_content ) : get_bloginfo( 'description' );
		$text  = wp_html_excerpt( trim( preg_replace( '/\s+/', ' ', wp_strip_all_tags( $text ) ) ), 155, '…' );
		$image = $post && has_post_thumbnail( $post ) ? get_the_post_thumbnail_url( $post, 'large' ) : igpa_asset( 'images/brand/share.jpg' );
		$tags  = array(
			'og:site_name'   => get_bloginfo( 'name' ),
			'og:type'        => 'website',
			'og:title'       => $title,
			'og:description' => $text,
			'og:url'         => $post ? wp_get_canonical_url( $post ) : home_url( '/' ),
			'og:image'       => $image,
		);
		foreach ( $tags as $property => $content ) {
			printf( '<meta property="%s" content="%s">', esc_attr( $property ), esc_attr( $content ) );
		}
		printf( '<meta name="description" content="%s"><meta name="twitter:card" content="summary_large_image">', esc_attr( $text ) );

		if ( $post ) {
			$date    = get_the_date( 'c', $post );
			$common  = array( '@context' => 'https://schema.org', 'name' => $post->post_title, 'url' => wp_get_canonical_url( $post ) );
			$schemas = array(
				'igpa_pub'     => array( '@type' => 'Report', 'headline' => $post->post_title, 'datePublished' => $date ),
				'igpa_event'   => array( '@type' => 'Event', 'startDate' => igpa_meta( $post->ID, 'year' ), 'location' => array( '@type' => 'Place', 'name' => igpa_meta( $post->ID, 'place' ) ) ),
				'igpa_episode' => array( '@type' => 'PodcastEpisode', 'datePublished' => $date, 'episodeNumber' => igpa_meta( $post->ID, 'number' ) ),
				'igpa_video'   => array( '@type' => 'VideoObject', 'uploadDate' => $date, 'thumbnailUrl' => $image, 'description' => $text ? $text : $post->post_title ),
			);
			if ( isset( $schemas[ $post->post_type ] ) ) {
				igpa_json_ld( $common + $schemas[ $post->post_type ] );
			}
		}

		$domain = igpa_setting( 'plausible' );
		if ( $domain && igpa_is_live_site() ) {
			printf( '<script defer data-domain="%s" src="https://plausible.io/js/script.js"></script>', esc_attr( $domain ) );
		}
	},
	5
);

/** The feed for one content type, or for one focus area. */
function igpa_feed_url( $args ) {
	return add_query_arg( $args, get_feed_link() );
}

// "?area=slug" narrows a feed to one focus area. (A content type is "?post_type=...".)
add_action(
	'pre_get_posts',
	function ( $query ) {
		if ( ! $query->is_main_query() || ! $query->is_feed() || empty( $_GET['area'] ) ) {
			return;
		}
		$area = get_page_by_path( sanitize_title( wp_unslash( $_GET['area'] ) ), OBJECT, 'igpa_area' );
		$ids  = array();
		foreach ( igpa_posts( array( 'igpa_pub', 'igpa_commentary', 'igpa_project' ) ) as $p ) {
			if ( $area && in_array( $area->ID, igpa_area_ids( $p->ID ), true ) ) {
				$ids[] = $p->ID;
			}
		}
		$query->set( 'post_type', array( 'igpa_pub', 'igpa_commentary', 'igpa_project' ) );
		$query->set( 'post__in', $ids ? $ids : array( 0 ) );
	},
	20
);
