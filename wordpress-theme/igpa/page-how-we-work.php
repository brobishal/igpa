<?php
defined( 'ABSPATH' ) || exit;
get_header();
igpa_page_header( array( array( 'About', '/about' ) ) );
$methods = array(
	'Research and analysis' => 'Mixed-method research: surveys, expenditure tracking, political economy analysis, key informant interviews and legal review.',
	'Non-partisan dialogue' => 'Briefings and structured dialogue with officials, legislators, business and civil society, offered on the same terms to all parties.',
	'Support to government' => 'Practical products for federal, provincial and local institutions: strategies, guidelines, procedures and draft regulation.',
	'Inclusion throughout'  => 'Gender equality, disability and social inclusion built into who we consult, who we train and what we recommend.',
);
$bring = array(
	'Insight into MSMEs'                => 'Close working links with MSME stakeholders, including the Federation of Nepalese Chambers of Commerce and Industry (FNCCI) and the Federation of Women Entrepreneurs’ Associations of Nepal (FWEAN), as well as local government agencies and academic institutions.',
	'Governance at every level'         => 'Experience with provincial and federal governments in Nepal. Members of our team have also prepared municipal economic development strategies, and designed and implemented governance tools in several states of India.',
	'Research and analysis'             => 'Members of our team have worked with the Ministry of Finance, the Ministry of Industry, Commerce and Supplies, the Ministry of Health and Population, the Ministry of Physical Infrastructure and Transport, OPMCM, the World Bank, WHO, CBM, ICF-NURP and ICIMOD. We design, run and monitor qualitative, quantitative, experimental and non-experimental research.',
	'Lean management and collaboration' => 'A lean administration and strong project-cycle management, bringing in industry leaders, sectoral experts, academics and civil society as each assignment requires.',
);
igpa_band_open();
echo '<ol class="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">';
$i = 0;
foreach ( $methods as $title => $text ) {
	printf( '<li class="rounded-2xl border-t-4 border-maroon bg-paper p-6"><span class="font-serif text-4xl text-maroon">%d</span><h2 class="mt-4 text-xl font-semibold">%s</h2><p class="mt-3 text-slate">%s</p></li>', ++$i, esc_html( $title ), esc_html( $text ) );
}
echo '</ol>';
igpa_band_close();
igpa_band_open( 'paper' );
igpa_section_head( 'What we bring' );
echo '<dl class="grid gap-6 md:grid-cols-2">';
foreach ( $bring as $title => $text ) {
	printf( '<div class="rounded-2xl border bg-white p-6"><dt class="font-serif text-xl font-semibold">%s</dt><dd class="mt-3 text-slate">%s</dd></div>', esc_html( $title ), esc_html( $text ) );
}
echo '</dl>';
igpa_band_close();
igpa_newsletter();
get_footer();
