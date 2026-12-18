<?php
defined( 'ABSPATH' ) || exit;

$pubs = igpa_publications();
if ( ! $pubs ) {
	echo '<p class="rounded-2xl border border-dashed p-10 text-center text-lg text-slate">Our first publications will appear here.</p>';
	return;
}
usort( $pubs, fn( $a, $b ) => strcmp( $b->post_date, $a->post_date ) );
$areas = array();
foreach ( igpa_posts( 'igpa_area', array( 'orderby' => 'menu_order', 'order' => 'ASC' ) ) as $area ) {
	$areas[ $area->post_name ] = $area->post_title;
}
$rows   = array();
$groups = array( 'type' => array(), 'area' => $areas, 'author' => array(), 'lang' => array( 'English' => 'English', 'Nepali' => 'नेपाली' ), 'year' => array() );
foreach ( $pubs as $pub ) {
	$type    = igpa_type_label( $pub );
	$year    = get_the_date( 'Y', $pub );
	$authors = array();
	foreach ( igpa_related( $pub->ID, 'authors' ) as $author ) {
		$authors[]                              = $author->post_name;
		$groups['author'][ $author->post_name ] = $author->post_title;
	}
	$groups['type'][ $type ] = $type;
	$groups['year'][ $year ] = $year;
	$rows[]                  = array(
		'post'   => $pub,
		'type'   => $type,
		'year'   => $year,
		'lang'   => igpa_meta( $pub->ID, 'lang', 'English' ),
		'author' => $authors,
		'area'   => array_map( fn( $id ) => get_post_field( 'post_name', $id ), igpa_area_ids( $pub->ID ) ),
	);
}
krsort( $groups['year'] );
// Type has its own row of buttons; the rest are drop-down lists.
$types = $groups['type'];
unset( $groups['type'] );
$titles = array( 'area' => 'Focus area', 'author' => 'Author', 'lang' => 'Language', 'year' => 'Year' );
$pill   = 'inline-flex h-10 cursor-pointer items-center gap-2 rounded-full border bg-white px-4 text-sm font-semibold transition-colors';
$meta   = fn( $pub, $with_date ) => implode( ' · ', array_filter( array( $with_date ? igpa_date_label( $pub ) : '', igpa_author_names( $pub->ID ), igpa_short_area( $pub->ID ) ) ) );
$first  = $rows[0]['post'] ?? null;
?>
<div data-library>
	<div role="group" aria-label="Type" class="flex flex-wrap gap-2">
		<?php foreach ( array_merge( array( '' => 'All' ), $types ) as $value => $label ) : ?>
			<button type="button" data-type-pick="<?php echo esc_attr( $value ); ?>" aria-pressed="<?php echo '' === $value ? 'true' : 'false'; ?>" class="group <?php echo esc_attr( $pill ); ?> hover:border-maroon hover:text-maroon aria-pressed:border-maroon aria-pressed:bg-maroon aria-pressed:text-white">
				<?php echo esc_html( $label ); ?>
				<span data-type-count class="text-xs font-normal text-slate group-aria-pressed:text-blush"></span>
			</button>
		<?php endforeach; ?>
	</div>

	<div class="mt-5 flex flex-col gap-3 lg:flex-row lg:items-center">
		<div class="relative flex-1">
			<?php igpa_icon( 'search', 'pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-slate' ); ?>
			<input type="search" data-query placeholder="Search by title or keyword" aria-label="Search publications" class="<?php echo esc_attr( IGPA_INPUT ); ?> h-10 rounded-full bg-muted pl-10 text-base">
		</div>
		<div class="flex flex-wrap gap-2">
			<?php foreach ( $groups as $key => $options ) : ?>
				<details class="relative" data-filter>
					<summary class="<?php echo esc_attr( $pill ); ?> list-none hover:border-maroon [&::-webkit-details-marker]:hidden">
						<?php echo esc_html( $titles[ $key ] ); ?>
						<span data-picked="<?php echo esc_attr( $key ); ?>" class="grid size-5 place-items-center rounded-full bg-maroon text-xs text-white" hidden></span>
						<?php igpa_icon( 'chevron-down', 'size-4 text-slate' ); ?>
					</summary>
					<div class="absolute top-full left-0 z-20 mt-1 max-h-80 w-max max-w-80 min-w-48 overflow-y-auto rounded-lg border bg-popover p-2 shadow-lg">
						<?php foreach ( $options as $value => $label ) : ?>
							<label class="<?php echo esc_attr( IGPA_LABEL ); ?> flex cursor-pointer items-start gap-2.5 rounded-md px-2 py-2 leading-snug hover:bg-muted">
								<input type="checkbox" name="<?php echo esc_attr( $key ); ?>" value="<?php echo esc_attr( $value ); ?>" data-label="<?php echo esc_attr( $label ); ?>" class="<?php echo esc_attr( IGPA_CHECK ); ?>">
								<span<?php echo igpa_lang( $label ); ?>><?php echo esc_html( $label ); ?></span>
							</label>
						<?php endforeach; ?>
					</div>
				</details>
			<?php endforeach; ?>
		</div>
	</div>

	<div class="mt-6 mb-8 flex flex-wrap items-center justify-between gap-3 border-b-2 border-maroon pb-4">
		<div class="flex flex-wrap items-center gap-2">
			<p role="status" class="mr-2 text-slate" data-count><?php echo (int) count( $rows ); ?> of <?php echo (int) count( $rows ); ?> items</p>
			<span class="contents" data-chips></span>
			<template data-chip>
				<button type="button" class="inline-flex min-h-8 cursor-pointer items-center gap-1.5 rounded-full bg-blush px-3 text-sm text-deep hover:bg-maroon hover:text-white">
					<span class="sr-only">Remove filter </span><span data-chip-label></span><?php igpa_icon( 'x', 'size-3.5' ); ?>
				</button>
			</template>
			<button type="button" data-clear hidden class="cursor-pointer text-sm font-semibold text-maroon underline underline-offset-4">Clear all</button>
		</div>
		<label class="flex items-center gap-2 text-sm">
			Sort
			<select data-sort class="h-9 rounded-lg border bg-white px-2">
				<option value="newest">Newest</option>
				<option value="oldest">Oldest</option>
				<option value="az">A to Z</option>
			</select>
		</label>
	</div>

	<?php
	// The newest item gets the most space while nothing is filtered.
	if ( $first ) :
		$image = has_post_thumbnail( $first );
		$type  = igpa_type_label( $first );
		?>
		<a data-featured href="<?php echo esc_url( get_permalink( $first ) ); ?>" class="group mb-8 grid overflow-hidden rounded-2xl border bg-paper transition-shadow hover:shadow-xl hover:shadow-maroon/10<?php echo $image ? ' lg:grid-cols-2' : ''; ?>">
			<?php if ( $image ) : ?>
				<span class="relative block aspect-video overflow-hidden lg:aspect-auto lg:min-h-80">
					<?php echo get_the_post_thumbnail( $first, 'large', array( 'class' => 'absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out motion-safe:group-hover:scale-105', 'alt' => '' ) ); ?>
				</span>
			<?php endif; ?>
			<span class="flex flex-col items-start justify-center p-6 md:p-10">
				<span class="bg-maroon px-2.5 py-1 text-xs font-semibold tracking-[0.1em] text-white uppercase">Latest · <?php echo esc_html( $type ); ?></span>
				<span<?php echo igpa_lang( $first->post_title ); ?> class="mt-4 block font-serif text-2xl leading-snug font-bold group-hover:text-maroon md:text-3xl"><?php echo esc_html( $first->post_title ); ?></span>
				<?php if ( $first->post_excerpt ) : ?>
					<span class="mt-3 block text-slate"><?php echo esc_html( $first->post_excerpt ); ?></span>
				<?php endif; ?>
				<span class="mt-4 block text-sm text-slate"><?php echo esc_html( $meta( $first, true ) ); ?></span>
				<span class="mt-6 inline-flex items-center gap-2 font-semibold text-maroon">Read <?php echo esc_html( mb_strtolower( $type ) ); ?> <?php igpa_icon( 'arrow-right', 'size-4 transition-transform group-hover:translate-x-1' ); ?></span>
			</span>
		</a>
	<?php endif; ?>

	<ul data-list>
		<?php
		foreach ( $rows as $row ) :
			$pub = $row['post'];
			?>
			<li data-type="<?php echo esc_attr( $row['type'] ); ?>" data-year="<?php echo esc_attr( $row['year'] ); ?>" data-lang="<?php echo esc_attr( $row['lang'] ); ?>" data-area="<?php echo esc_attr( implode( ' ', $row['area'] ) ); ?>" data-author="<?php echo esc_attr( implode( ' ', $row['author'] ) ); ?>" data-date="<?php echo esc_attr( $pub->post_date ); ?>" data-title="<?php echo esc_attr( $pub->post_title ); ?>" data-text="<?php echo esc_attr( $pub->post_title . ' ' . $pub->post_excerpt ); ?>"<?php echo $pub === $first ? ' hidden' : ''; ?>>
				<a href="<?php echo esc_url( get_permalink( $pub ) ); ?>" class="group grid gap-x-8 gap-y-2 border-b px-2 py-7 transition-colors hover:bg-paper sm:grid-cols-[9rem_1fr_auto] md:px-4">
					<span class="text-sm text-slate sm:pt-1"><?php echo esc_html( igpa_date_label( $pub ) ); ?></span>
					<span>
						<span class="text-xs font-semibold tracking-[0.08em] text-maroon uppercase"><?php echo esc_html( $row['type'] ); ?></span>
						<?php if ( 'Nepali' === $row['lang'] ) : ?>
							<span lang="ne" class="ml-3 text-xs text-slate">नेपाली</span>
						<?php endif; ?>
						<span<?php echo igpa_lang( $pub->post_title ); ?> class="mt-1.5 block font-serif text-xl leading-snug font-semibold group-hover:text-maroon md:text-2xl"><?php echo esc_html( $pub->post_title ); ?></span>
						<?php if ( $pub->post_excerpt ) : ?>
							<span class="mt-2 line-clamp-2 text-slate"><?php echo esc_html( $pub->post_excerpt ); ?></span>
						<?php endif; ?>
						<span class="mt-2 block text-sm text-slate"><?php echo esc_html( $meta( $pub, false ) ); ?></span>
					</span>
					<?php igpa_icon( 'arrow-up-right', 'hidden size-6 shrink-0 self-center text-maroon transition-transform group-hover:translate-x-1 group-hover:-translate-y-1 sm:block' ); ?>
				</a>
			</li>
		<?php endforeach; ?>
	</ul>
	<p class="rounded-2xl border border-dashed p-10 text-center text-lg" data-empty hidden>No items match. Clear a filter.</p>
</div>
