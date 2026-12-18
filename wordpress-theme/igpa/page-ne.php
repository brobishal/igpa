<?php
defined( 'ABSPATH' ) || exit;
get_header();
echo '<div lang="ne">';
igpa_page_hero(
	array(
		'eyebrow' => 'काठमाडौं',
		'title'   => 'सरकारले कसरी निर्णय गर्छ र कसरी कार्यान्वयन गर्छ भन्ने विषयमा हामी काम गर्छौं।',
		'lead'    => 'नीतिलाई नतिजामा बदल्ने कानुन, संस्था, पैसा र मानिस — संघ, प्रदेश र स्थानीय तहमा।',
		'crumbs'  => array( array( 'नेपाली', null ) ),
		'extra'   => function () {
			echo '<p class="mt-6 max-w-2xl rounded-xl bg-white p-4 text-sm">नेपाली संस्करण: मुख्य पृष्ठहरू प्रतिष्ठानले अनुवाद गर्नेछ। हाल मेनु र मुख्य शीर्षक मात्र नेपालीमा छन्।</p>';
		},
	)
);
igpa_band_open();
echo '<div lang="en">';
igpa_focus_tiles();
echo '</div>';
igpa_band_close();
echo '</div>';
get_footer();