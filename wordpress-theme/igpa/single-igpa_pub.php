<?php
defined( 'ABSPATH' ) || exit;
get_header();
the_post();
$item    = get_post();
$area    = igpa_area( $item->ID );
$authors = igpa_related( $item->ID, 'authors' );
$points  = igpa_lines( $item->ID, 'key_points' );
$project = igpa_related( $item->ID, 'project' )[0] ?? null;
$length  = igpa_meta( $item->ID, 'pages' );
$pdf     = igpa_meta( $item->ID, 'pdf' );
$email   = igpa_setting( 'email' );
$cited   = implode(
	', ',
	array_map(
		function ( $a ) {
			$parts = explode( ' ', $a->post_title );
			return end( $parts ) . ', ' . mb_substr( $parts[0], 0, 1 ) . '.';
		},
		$authors
	)
);
$citation = trim( $cited . ' (' . get_the_date( 'Y' ) . '). ' . $item->post_title . '. ' . get_bloginfo( 'name' ) . ', Kathmandu.' );

igpa_page_hero(
	array(
		'eyebrow' => igpa_type_label( $item ) . ( $area ? ' · ' . $area->post_title : '' ),
		'title'   => $item->post_title,
		'lead'    => $item->post_excerpt,
		'crumbs'  => array( array( 'Publications', '/publications' ), array( $item->post_title, null ) ),
		'extra'   => function () use ( $item, $authors, $length ) {
			echo '<div class="mt-8 flex flex-wrap items-center gap-4">';
			foreach ( $authors as $a ) {
				printf( '<a href="%s" class="flex items-center gap-3 font-semibold hover:text-maroon">', esc_url( get_permalink( $a ) ) );
				igpa_avatar( $a, 'aspect-square w-11 rounded-full text-sm' );
				echo esc_html( $a->post_title ) . '</a>';
			}
			echo '<span class="text-slate">' . esc_html( igpa_date_label( $item ) . ( $length ? " · $length pages" : '' ) ) . '</span></div>';
		},
	)
);
igpa_band_open();
if ( has_post_thumbnail( $item ) ) {
	the_post_thumbnail( 'full', array( 'class' => 'mb-12 aspect-video w-full rounded-2xl object-cover md:mb-16 md:aspect-[3/1]', 'alt' => '', 'sizes' => '(min-width: 1280px) 1216px, 100vw' ) );
}
$rows = array_filter(
	array(
		'Type'      => igpa_type_label( $item ),
		'Published' => igpa_date_label( $item ),
		'Length'    => $length ? "$length pages" : '',
		'Language'  => igpa_meta( $item->ID, 'lang', 'English' ),
	)
);
$topics = igpa_lines( $item->ID, 'topics' );
?>
<article class="grid justify-between gap-14 lg:grid-cols-[minmax(0,44rem)_20rem]">
	<div>
		<?php if ( $points ) : ?>
			<section>
				<h2 class="border-t-2 border-maroon pt-5 text-2xl font-bold md:text-3xl">Key findings</h2>
				<ol class="mt-3">
					<?php foreach ( $points as $i => $point ) : ?>
						<li class="grid grid-cols-[3rem_1fr] items-baseline gap-4 border-b py-5 text-lg leading-relaxed md:grid-cols-[4rem_1fr]">
							<span aria-hidden="true" class="font-serif text-3xl font-bold text-maroon"><?php echo esc_html( sprintf( '%02d', $i + 1 ) ); ?></span>
							<?php echo esc_html( $point ); ?>
						</li>
					<?php endforeach; ?>
				</ol>
			</section>
		<?php endif; ?>
		<?php if ( trim( $item->post_content ) ) : ?>
			<div class="entry igpa-report mt-12 font-serif text-[1.1875rem] leading-[1.75]"><?php the_content(); ?></div>
		<?php endif; ?>
		<section class="mt-14 rounded-2xl bg-paper p-6 md:p-8">
			<h2 class="text-xl font-bold">Cite this</h2>
			<p class="mt-3 mb-4 text-sm leading-relaxed"><?php echo esc_html( $citation ); ?></p>
			<?php igpa_copy_button( $citation, 'Copy citation' ); ?>
		</section>
	</div>
	<aside class="overflow-hidden rounded-2xl border border-t-4 border-t-maroon lg:sticky lg:top-24 lg:self-start">
		<div class="border-b p-5">
			<a href="<?php echo esc_url( $pdf ? $pdf : "mailto:$email?subject=" . rawurlencode( 'PDF request: ' . $item->post_title ) ); ?>" class="<?php echo esc_attr( IGPA_BUTTON . ' ' . IGPA_PRIMARY ); ?> h-11 w-full gap-1.5 rounded-lg">
				<?php igpa_icon( 'download', 'size-4' ); ?> <?php echo $pdf ? 'Download the PDF' : 'Request the PDF'; ?>
			</a>
			<p class="mt-3 text-center text-sm text-slate"><?php echo $pdf ? 'Free to read and share.' : 'The PDF is not yet online. We will send it to you.'; ?></p>
		</div>
		<dl class="border-b px-5 py-2 text-sm">
			<?php foreach ( $rows as $term => $value ) : ?>
				<div class="flex justify-between gap-4 border-b py-3 last:border-b-0">
					<dt class="text-slate"><?php echo esc_html( $term ); ?></dt>
					<dd class="text-right font-semibold"><?php echo esc_html( $value ); ?></dd>
				</div>
			<?php endforeach; ?>
		</dl>
		<?php if ( $area ) : ?>
			<div class="border-b p-5">
				<?php igpa_side_heading( 'Focus area' ); ?>
				<a href="<?php echo esc_url( get_permalink( $area ) ); ?>" class="font-semibold text-maroon hover:underline"><?php echo esc_html( $area->post_title ); ?></a>
				<?php if ( $topics ) : ?>
					<div class="mt-4 flex flex-wrap gap-2">
						<?php foreach ( $topics as $topic ) : ?>
							<span class="<?php echo esc_attr( IGPA_BADGE ); ?> border-border text-foreground"><?php echo esc_html( $topic ); ?></span>
						<?php endforeach; ?>
					</div>
				<?php endif; ?>
			</div>
		<?php endif; ?>
		<?php igpa_share_bar( $item->post_title, 'rounded-none border-0' ); ?>
	</aside>
</article>
<?php
igpa_band_close();
if ( $project ) {
	igpa_band_open( 'paper' );
	igpa_section_head( 'Linked work' );
	echo '<div class="max-w-sm">';
	igpa_project_card( $project );
	echo '</div>';
	igpa_band_close();
}
igpa_newsletter();
get_footer();
