<?php
defined( 'ABSPATH' ) || exit;
get_header();

$page  = get_queried_object();
$work  = array(
	array( '17-interview', 'Two researchers in discussion with a man at his desk', 'Research', 'Surveys, expenditure tracking, political economy analysis, key informant interviews and legal review.' ),
	array( '16-committee-hall', 'A meeting in a committee hall', 'Non-partisan dialogue', 'Briefings and structured dialogue with those who make and apply policy, on the same terms to all parties.' ),
	array( '18-government-visit', 'Five men standing together behind a desk in a government office', 'Support to government', 'Strategies, guidelines, procedures and draft regulation for federal, provincial and local institutions.' ),
);
$photo = function ( $name, $alt, $class, $sizes ) {
	printf(
		'<img src="%1$s" srcset="%2$s 640w, %1$s 1920w" sizes="%3$s" alt="%4$s" width="1920" height="1080" loading="lazy" class="%5$s">',
		esc_url( igpa_asset( "images/work/$name.jpg" ) ),
		esc_url( igpa_asset( "images/work/small/$name.jpg" ) ),
		esc_attr( $sizes ),
		esc_attr( $alt ),
		esc_attr( $class )
	);
};
$links = array(
	array( 'compass', '/about/how-we-work', 'How we work', 'Evidence, dialogue and practical help.' ),
	array( 'scale', '/about/governance', 'Governance and compliance', 'Registration, audit, tax clearance and policies.' ),
	array( 'users', '/people', 'Our people', 'Board, researchers and advisers.' ),
	array( 'handshake', '/about/opportunities', 'Work with us', 'Researchers, interns and consultants.' ),
);
$lift  = 'rounded-2xl border bg-card transition duration-300 hover:border-maroon/40 hover:shadow-xl hover:shadow-maroon/10 motion-safe:hover:-translate-y-1';

igpa_json_ld( array( '@context' => 'https://schema.org', '@type' => 'BreadcrumbList', 'itemListElement' => array( array( '@type' => 'ListItem', 'position' => 1, 'name' => 'Home', 'item' => home_url( '/' ) ), array( '@type' => 'ListItem', 'position' => 2, 'name' => $page->post_title ) ) ) );
?>
<header class="bg-paper">
	<div class="wrap pt-10 pb-16 md:pt-16 md:pb-24">
		<p class="text-sm font-semibold tracking-[0.14em] text-maroon uppercase lg:text-right">About us</p>
		<h1 class="mt-6 max-w-3xl text-4xl leading-[1.1] font-bold md:text-6xl"><?php $words = preg_split( '/\s+/', trim( igpa_meta( $page->ID, 'hero_title', $page->post_title ) ) ); $last = count( $words ) > 3 ? array_splice( $words, -3 ) : array(); echo esc_html( implode( ' ', $words ) ); if ( $last ) { echo ' <span class="block text-maroon">' . esc_html( implode( ' ', $last ) ) . '</span>'; } ?></h1>
		<p class="mt-10 max-w-sm border-l-2 border-ochre pl-5 text-lg leading-relaxed text-slate md:mt-16 lg:ml-auto"><?php echo esc_html( $page->post_excerpt ); ?></p>
	</div>
</header>
<section class="overflow-hidden bg-paper pb-20 md:pb-28">
	<div class="wrap">
		<div class="igpa-statement mx-auto max-w-3xl"><?php echo apply_filters( 'the_content', $page->post_content ); ?></div>
	</div>
	<div class="mt-16 grid items-start gap-10 md:grid-cols-[1.1fr_1fr_1.1fr]">
		<?php $photo( '20-pickle-labelling', 'A woman in a hair cover and mask labelling jars of lemon pickle', 'aspect-[3/2] w-full object-cover', '(min-width: 768px) 35vw, 100vw' ); ?>
		<div class="self-center px-5 md:pt-24">
			<p class="mx-auto max-w-xs leading-relaxed text-slate">Dialogues and roundtables that bring officials, legislators, business and civil society together.</p>
			<div class="mx-auto mt-6 flex max-w-xs flex-col items-start gap-2">
				<?php igpa_arrow_link( '/our-work', 'See our work' ); ?>
				<?php if ( igpa_setting( 'profile_pdf' ) ) { igpa_arrow_link( igpa_setting( 'profile_pdf' ), 'Download our profile (PDF)' ); } ?>
			</div>
		</div>
		<?php $photo( '12-office-visit', 'Four men standing together in a government office', 'aspect-video w-full object-cover md:mt-48', '(min-width: 768px) 35vw, 100vw' ); ?>
	</div>
	<div class="wrap mt-20 md:mt-28">
		<p class="ml-auto max-w-2xl font-serif text-2xl leading-snug md:text-4xl">Seven major assignments since 2022, with federal ministries, four provincial governments and development partners.</p>
	</div>
</section>
<?php
igpa_band_open( 'white', '', 'overflow-hidden py-14 md:py-20' );
igpa_section_head( 'What we do', array( 'href' => '/about/how-we-work', 'link' => 'How we work' ) );
echo '<div class="grid gap-14 md:gap-24">';
foreach ( $work as $i => list( $name, $alt, $title, $text ) ) {
	echo '<div class="grid items-center gap-8 md:grid-cols-2 md:gap-16">';
	$photo( $name, $alt, 'aspect-video w-full object-cover' . ( 1 === $i % 2 ? ' md:order-2' : '' ), '(min-width: 768px) 600px, 100vw' );
	printf( '<div><h3 class="text-3xl leading-tight font-bold md:text-4xl">%s</h3><p class="mt-5 max-w-md text-lg leading-relaxed text-slate">%s</p></div></div>', esc_html( $title ), esc_html( $text ) );
}
echo '</div>';
igpa_band_close();

igpa_band_open( 'paper' );
igpa_section_head( 'Our focus areas' );
igpa_focus_tiles( true );
igpa_band_close();

igpa_band_open();
igpa_section_head( 'Who we have worked with', array( 'href' => '/about/partners', 'link' => 'All partners' ) );
echo '<ul class="grid grid-cols-2 gap-4 lg:grid-cols-5">';
foreach ( igpa_data( 'partners' ) as $partner ) {
	echo '<li class="flex flex-col items-center gap-2 rounded-2xl border bg-card p-4 text-center"><div class="grid w-full flex-1 place-items-center">';
	if ( ! empty( $partner[3] ) ) {
		igpa_partner_logo( $partner, $partner[0], 'h-auto w-full' );
	} else {
		printf( '<span class="font-serif text-lg leading-snug font-semibold">%s</span>', esc_html( $partner[0] ) );
	}
	printf( '</div><span class="text-sm text-slate">%s</span></li>', esc_html( $partner[1] ) );
}
echo '</ul>';
igpa_band_close();

igpa_band_open( 'paper' );
igpa_section_head( 'Our work in pictures', array( 'text' => 'Fieldwork and dialogue.' ) );
echo '<ul class="grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-4">';
foreach ( igpa_data( 'gallery' ) as list( $file, $alt ) ) {
	printf(
		'<li><img src="%s" srcset="%s 640w, %s 1920w" sizes="(min-width: 1024px) 300px, (min-width: 768px) 33vw, 50vw" alt="%s" width="1920" height="1080" loading="lazy" class="aspect-video w-full rounded-lg object-cover"></li>',
		esc_url( igpa_asset( "images/work/small/$file.jpg" ) ),
		esc_url( igpa_asset( "images/work/small/$file.jpg" ) ),
		esc_url( igpa_asset( "images/work/$file.jpg" ) ),
		esc_attr( $alt )
	);
}
echo '</ul>';
igpa_band_close();

igpa_band_open();
igpa_section_head( 'More about us' );
echo '<div class="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">';
foreach ( $links as $l ) {
	printf( '<a href="%s" class="group flex flex-col p-6 %s">', esc_url( igpa_url( $l[1] ) ), esc_attr( $lift ) );
	echo '<span class="grid size-12 place-items-center rounded-full bg-blush text-maroon transition-colors duration-300 group-hover:bg-maroon group-hover:text-white">';
	igpa_icon( $l[0], 'size-6' );
	echo '</span>';
	printf( '<h3 class="mt-4 text-xl font-semibold group-hover:text-maroon">%s</h3><p class="mt-2 text-sm text-slate">%s</p>', esc_html( $l[2] ), esc_html( $l[3] ) );
	igpa_icon( 'arrow-right', 'mt-auto box-content size-5 pt-4 text-maroon transition-transform group-hover:translate-x-1' );
	echo '</a>';
}
echo '</div>';
igpa_band_close();
?>
<section class="bg-night py-20 text-center text-white md:py-28">
	<div class="wrap">
		<h2 class="text-4xl font-bold md:text-6xl">Let’s work together.</h2>
		<p class="mt-5 text-lg text-blush">Tell us what you are working on.</p>
		<?php igpa_arrow_link( '/contact', 'Contact us', 'mt-8 text-white' ); ?>
	</div>
</section>
<?php
igpa_newsletter();
get_footer();
