<?php
defined( 'ABSPATH' ) || exit;
get_header();
igpa_page_hero( array( 'title' => 'Page not found', 'lead' => 'The page may have moved. Try the search, or start from our publications.', 'crumbs' => array( array( 'Not found', null ) ) ) );
igpa_band_open();
echo '<div class="flex flex-wrap gap-8">';
igpa_arrow_link( '/search', 'Search the site' );
igpa_arrow_link( '/publications', 'Publications' );
echo '</div>';
igpa_band_close();
get_footer();
