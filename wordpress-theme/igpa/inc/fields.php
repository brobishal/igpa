<?php
/**
 * The extra boxes on each editing screen.
 */

defined( 'ABSPATH' ) || exit;

const IGPA_PROVINCES = array( 'Koshi', 'Madhesh', 'Bagmati', 'Gandaki', 'Lumbini', 'Karnali', 'Sudurpashchim' );
const IGPA_GROUPS    = array(
	'board'    => 'Board of directors',
	'team'     => 'Management and research team',
	'advisers' => 'Advisers and associates',
);
const IGPA_AREA_ICONS = array( 'trending-up', 'cpu', 'landmark', 'sprout', 'graduation-cap', 'earth' );

/** key => array( label, type, extra ) */
function igpa_fields( $type ) {
	$publication = array(
		'date_label' => array( 'Date as shown (leave empty to use the publish date)', 'text' ),
		'lang'       => array( 'Language', 'select', array( 'English' => 'English', 'Nepali' => 'Nepali' ) ),
		'area'       => array( 'Focus area', 'post', 'igpa_area' ),
		'also'       => array( 'Other focus areas', 'posts', 'igpa_area' ),
		'authors'    => array( 'Authors', 'posts', 'igpa_person' ),
	);
	$fields = array(
		'igpa_pub'        => array_merge(
			array( 'type' => array( 'Type (for example: Working paper)', 'text' ) ),
			$publication,
			array(
				'pages'      => array( 'Number of pages', 'text' ),
				'key_points' => array( 'Key points (one per line)', 'lines' ),
				'topics'     => array( 'Topics (one per line)', 'lines' ),
				'project'    => array( 'Linked project', 'post', 'igpa_project' ),
				'pdf'        => array( 'PDF address (leave empty to show "Request the PDF")', 'text' ),
			)
		),
		'igpa_commentary' => $publication,
		'igpa_project'    => array(
			'area'          => array( 'Focus area', 'post', 'igpa_area' ),
			'also'          => array( 'Other focus areas', 'posts', 'igpa_area' ),
			'client'        => array( 'Client', 'text' ),
			'period'        => array( 'Period', 'text' ),
			'sort'          => array( 'Sort number (higher comes first, for example 2025)', 'text' ),
			'status'        => array( 'Status', 'select', array( 'Ongoing' => 'Ongoing', 'Completed' => 'Completed' ) ),
			'team'          => array( 'People who worked on it (shown on their pages)', 'posts', 'igpa_person' ),
			'where'         => array( 'Where', 'text' ),
			'methods_title' => array( 'Heading above the methods (default: Methods)', 'text' ),
			'methods'       => array( 'Methods (one per line)', 'lines' ),
			'provinces'     => array( 'Provinces', 'checks', array_combine( IGPA_PROVINCES, IGPA_PROVINCES ) ),
			'map'           => array( 'Study area map (media library ID)', 'text' ),
		),
		'igpa_person'     => array(
			'role'       => array( 'Role', 'text' ),
			'board_role' => array( 'Role shown under "Board of directors" (optional)', 'text' ),
			'initials'   => array( 'Initials (shown when there is no photo)', 'text' ),
			'presentations' => array( 'Presentations (one per line)', 'lines' ),
			'groups'     => array( 'Groups', 'checks', IGPA_GROUPS ),
			'areas'      => array( 'Focus areas', 'posts', 'igpa_area' ),
		),
		'igpa_area'       => array(
			'icon'      => array( 'Icon', 'select', array_combine( IGPA_AREA_ICONS, IGPA_AREA_ICONS ) ),
			'questions' => array( 'Questions we work on (one per line)', 'lines' ),
			'experts'   => array( 'Lead experts', 'posts', 'igpa_person' ),
		),
		'igpa_event'      => array(
			'kind'    => array( 'Kind of event', 'text' ),
			'year'    => array( 'Year', 'text' ),
			'place'   => array( 'Place', 'text' ),
			'project' => array( 'Linked project', 'post', 'igpa_project' ),
		),
		'igpa_news'       => array(
			'kind' => array( 'Kind', 'select', array( 'Announcement' => 'Announcement', 'Press release' => 'Press release', 'In the media' => 'In the media' ) ),
			'link' => array( 'Outside link (for "In the media")', 'text' ),
		),
		'igpa_episode'    => array(
			'number' => array( 'Episode number', 'text' ),
			'sample' => array( 'This is a sample, not a real episode', 'check' ),
		),
		'igpa_video'      => array(
			'series' => array( 'Series', 'text' ),
			'sample' => array( 'This is a sample, not a real video', 'check' ),
		),
		'page'            => array(
			'hero_eyebrow' => array( 'Small label above the heading', 'text' ),
			'hero_title'   => array( 'Large heading (default: the page title). The excerpt is the line under it.', 'text' ),
		),
	);
	return $fields[ $type ] ?? array();
}

add_action(
	'add_meta_boxes',
	function ( $type ) {
		if ( igpa_fields( $type ) ) {
			add_meta_box( 'igpa-fields', 'Details', 'igpa_fields_box', $type, 'normal', 'high' );
		}
	}
);

function igpa_fields_box( $post ) {
	wp_nonce_field( 'igpa_fields', 'igpa_nonce' );
	foreach ( igpa_fields( $post->post_type ) as $key => $field ) {
		list( $label, $type ) = $field;
		$extra = $field[2] ?? null;
		$value = get_post_meta( $post->ID, "igpa_$key", true );
		$name  = "igpa[$key]";
		echo '<p><strong>' . esc_html( $label ) . '</strong><br>';
		if ( 'text' === $type ) {
			printf( '<input type="text" class="widefat" name="%s" value="%s">', esc_attr( $name ), esc_attr( $value ) );
		} elseif ( 'lines' === $type ) {
			printf( '<textarea class="widefat" rows="5" name="%s">%s</textarea>', esc_attr( $name ), esc_textarea( $value ) );
		} elseif ( 'check' === $type ) {
			printf( '<label><input type="checkbox" name="%s" value="1" %s> Yes</label>', esc_attr( $name ), checked( $value, '1', false ) );
		} else {
			$options = $extra;
			if ( 'post' === $type || 'posts' === $type ) {
				$options = array();
				foreach ( igpa_posts( $extra, array( 'post_status' => 'any' ) ) as $choice ) {
					$options[ $choice->ID ] = $choice->post_title;
				}
			}
			$multiple = 'posts' === $type || 'checks' === $type;
			$selected = array_map( 'strval', (array) $value );
			if ( $multiple ) {
				// Keep the saved order, so lead experts and authors stay as entered.
				$order = array();
				foreach ( $selected as $id ) {
					if ( isset( $options[ $id ] ) ) {
						$order[ $id ] = $options[ $id ];
					}
				}
				$options = $order + $options;
				echo '<span style="display:block;max-height:12em;overflow:auto">';
				foreach ( $options as $id => $text ) {
					printf( '<label style="display:block"><input type="checkbox" name="%s[]" value="%s" %s> %s</label>', esc_attr( $name ), esc_attr( $id ), checked( in_array( (string) $id, $selected, true ), true, false ), esc_html( $text ) );
				}
				echo '</span>';
			} else {
				printf( '<select name="%s"><option value="">—</option>', esc_attr( $name ) );
				foreach ( $options as $id => $text ) {
					printf( '<option value="%s" %s>%s</option>', esc_attr( $id ), selected( (string) $value, (string) $id, false ), esc_html( $text ) );
				}
				echo '</select>';
			}
		}
		echo '</p>';
	}
}

add_action(
	'save_post',
	function ( $post_id, $post ) {
		if ( ! isset( $_POST['igpa_nonce'] ) || ! wp_verify_nonce( sanitize_key( $_POST['igpa_nonce'] ), 'igpa_fields' ) || ! current_user_can( 'edit_post', $post_id ) || wp_is_post_revision( $post_id ) ) {
			return;
		}
		$input = wp_unslash( $_POST['igpa'] ?? array() );
		foreach ( igpa_fields( $post->post_type ) as $key => $field ) {
			$value = $input[ $key ] ?? '';
			if ( is_array( $value ) ) {
				$value = array_map( 'sanitize_text_field', $value );
			} else {
				$value = 'lines' === $field[1] ? sanitize_textarea_field( $value ) : sanitize_text_field( $value );
			}
			update_post_meta( $post_id, "igpa_$key", wp_slash( $value ) );
		}
	},
	10,
	2
);
