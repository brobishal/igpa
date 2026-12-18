<?php
defined( 'ABSPATH' ) || exit;
get_header();
igpa_page_header();
igpa_band_open();
igpa_section_head( 'Podcast', array( 'href' => '/podcast', 'link' => 'About the podcast' ) );
igpa_media_grid( 'igpa_episode' );
igpa_band_close();
igpa_band_open( 'paper' );
igpa_section_head( 'Videos', array( 'href' => '/videos', 'link' => 'All videos' ) );
igpa_media_grid( 'igpa_video' );
igpa_band_close();
igpa_newsletter();
get_footer();
