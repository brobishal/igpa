<?php

defined( 'ABSPATH' ) || exit;

function igpa_register_content_types() {
	$types = array(
		// type => singular, plural, address, icon
		'igpa_pub'        => array( 'Publication', 'Publications', 'publications', 'dashicons-media-document' ),
		'igpa_commentary' => array( 'Commentary', 'Commentary', 'commentary', 'dashicons-format-quote' ),
		'igpa_project'    => array( 'Project', 'Projects', 'our-work/projects', 'dashicons-portfolio' ),
		'igpa_person'     => array( 'Person', 'People', 'people', 'dashicons-groups' ),
		'igpa_area'       => array( 'Focus area', 'Focus areas', 'focus', 'dashicons-category' ),
		'igpa_event'      => array( 'Event', 'Events', 'events', 'dashicons-calendar-alt' ),
		'igpa_news'       => array( 'News item', 'News', 'news-item', 'dashicons-megaphone' ),
		'igpa_episode'    => array( 'Podcast episode', 'Podcast', 'podcast', 'dashicons-microphone' ),
		'igpa_video'      => array( 'Video', 'Videos', 'videos', 'dashicons-video-alt3' ),
	);
	foreach ( $types as $type => list( $one, $many, $slug, $icon ) ) {
		register_post_type(
			$type,
			array(
				'labels'       => array(
					'name'          => $many,
					'singular_name' => $one,
					'add_new_item'  => "Add $one",
					'edit_item'     => "Edit $one",
					'menu_name'     => $many,
				),
				'public'       => true,
				'has_archive'  => false, // Each list is an ordinary page, so its heading stays editable.
				'show_in_rest' => true,
				'menu_icon'    => $icon,
				'supports'     => array( 'title', 'editor', 'excerpt', 'thumbnail', 'page-attributes', 'revisions' ),
				'rewrite'      => array( 'slug' => $slug, 'with_front' => false, 'feeds' => false ),
			)
		);
	}
	register_post_type(
		'igpa_subscriber',
		array(
			'labels'       => array( 'name' => 'Subscribers', 'singular_name' => 'Subscriber' ),
			'public'       => false,
			'show_ui'      => true,
			'menu_icon'    => 'dashicons-email',
			'supports'     => array( 'title', 'editor' ),
			'capability_type' => 'page',
		)
	);
}
add_action( 'init', 'igpa_register_content_types' );
