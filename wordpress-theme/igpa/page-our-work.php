<?php
defined( 'ABSPATH' ) || exit;
get_header();
igpa_page_header();

$areas    = igpa_posts( 'igpa_area' );
$projects = igpa_projects();
$pubs     = igpa_publications();
$stats    = array_filter(
	array(
		array( count( $areas ), 'Focus areas' ),
		array( count( $projects ), 'Projects' ),
		array( count( $pubs ), 'Publications' ),
	),
	fn( $s ) => $s[0] > 0
);
?>
<section aria-label="Our work in numbers" class="border-b bg-white">
	<dl class="wrap grid auto-cols-fr grid-flow-col divide-x divide-border">
		<?php foreach ( $stats as $stat ) : ?>
			<div class="px-4 py-8 text-center md:py-10">
				<dd class="font-serif text-4xl leading-none font-bold text-maroon md:text-5xl"><?php echo (int) $stat[0]; ?></dd>
				<dt class="mt-3 text-sm font-medium text-slate"><?php echo esc_html( $stat[1] ); ?></dt>
			</div>
		<?php endforeach; ?>
	</dl>
</section>
<?php
igpa_band_open( 'paper', 'focus-areas', 'py-14 md:py-20 scroll-mt-20' );
igpa_section_head( 'Where our research and advice are focused', array( 'eyebrow' => 'Focus areas', 'text' => 'Choose an area to see its questions, projects and publications.' ) );
igpa_focus_tiles( true );
igpa_band_close();

igpa_band_open();
igpa_section_head( 'Recent projects', array( 'eyebrow' => 'Latest', 'href' => '/our-work/projects', 'link' => 'All projects since 2022' ) );
echo '<div class="grid gap-x-8 gap-y-12 md:grid-cols-3">';
array_map( 'igpa_project_card', array_slice( $projects, 0, 3 ) );
echo '</div>';
igpa_band_close();

$explore = array(
	array( '/our-work/projects', 'Projects', 'Every assignment completed and under way, filterable by focus area.', 'folder-open' ),
	array( '/our-work/where-we-work', 'Where we work', 'Our work across federal, provincial and local government.', 'map-pin' ),
	array( '/publications', 'Publications', 'Research, briefs and commentary from each focus area.', 'book-open' ),
);
igpa_band_open( 'paper' );
igpa_section_head( 'Go deeper into our work', array( 'eyebrow' => 'Explore' ) );
echo '<ul class="grid gap-6 md:grid-cols-3">';
foreach ( $explore as $item ) :
	?>
	<li class="rounded-2xl border bg-white transition duration-300 hover:border-maroon/40 hover:shadow-xl hover:shadow-maroon/10 motion-safe:hover:-translate-y-1">
		<a href="<?php echo esc_url( igpa_url( $item[0] ) ); ?>" class="group flex h-full flex-col p-7">
			<span class="flex size-12 items-center justify-center rounded-xl bg-maroon/8 text-maroon transition-colors duration-300 group-hover:bg-maroon group-hover:text-white"><?php igpa_icon( $item[3], 'size-6' ); ?></span>
			<h3 class="mt-5 font-serif text-xl font-semibold group-hover:text-maroon"><?php echo esc_html( $item[1] ); ?></h3>
			<p class="mt-2 mb-6 text-slate"><?php echo esc_html( $item[2] ); ?></p>
			<span class="mt-auto inline-flex items-center gap-2 text-sm font-semibold text-maroon">Open <?php igpa_icon( 'arrow-right', 'size-4 transition-transform group-hover:translate-x-1' ); ?></span>
		</a>
	</li>
<?php
endforeach;
echo '</ul>';
igpa_band_close();
igpa_newsletter();
get_footer();