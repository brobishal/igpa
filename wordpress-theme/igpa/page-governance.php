<?php
defined( 'ABSPATH' ) || exit;
get_header();
igpa_page_header( array( array( 'About', '/about' ) ) );
$rows = array(
	'Legal form'             => 'Not-for-profit company',
	'Registration'           => 'Office of the Company Registrar, no. 281260/078/079 (January 2022)',
	'PAN'                    => '610188925',
	'Audited accounts'       => 'FY 2082/83, audited by H.G.S. Associates',
	'Tax clearance'          => 'FY 2081/82',
	'Social Welfare Council' => 'Member',
	'Policies in place'      => 'Financial management; human resources; workplace harassment; gender equality, disability and social inclusion (GEDSI)',
);
igpa_band_open();
echo '<div class="max-w-3xl"><div class="overflow-hidden rounded-2xl border"><div class="relative w-full overflow-x-auto"><table class="w-full caption-bottom text-sm"><tbody>';
$last = array_key_last( $rows );
foreach ( $rows as $term => $value ) {
	printf( '<tr class="%s transition-colors hover:bg-muted/50"><th scope="row" class="h-10 w-32 p-4 text-left align-top font-medium whitespace-normal text-slate sm:w-56">%s</th><td class="p-4 align-middle text-base whitespace-normal">%s</td></tr>', $term === $last ? '' : 'border-b', esc_html( $term ), esc_html( $value ) );
}
echo '</tbody></table></div></div><h2 class="mt-12 text-2xl font-bold">How our work is funded</h2>';
echo '<div class="entry mt-4">' . apply_filters( 'the_content', get_queried_object()->post_content ) . '</div>';
igpa_arrow_link( '/people#board', 'Board of directors', 'mt-4' );
if ( igpa_setting( 'profile_pdf' ) ) {
	igpa_arrow_link( igpa_setting( 'profile_pdf' ), 'Download our profile (PDF)', 'mt-4 ml-6' );
}
echo '</div>';
igpa_band_close();
igpa_newsletter();
get_footer();
