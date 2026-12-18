<?php
defined( 'ABSPATH' ) || exit;

$nepali = is_page( 'ne' );
$home   = igpa_url( $nepali ? '/ne' : '/' );
$nav    = igpa_menu( 'main' );
$icon   = IGPA_BUTTON . ' size-10 rounded-sm border-transparent hover:bg-white/12 hover:text-white aria-expanded:bg-white/12 aria-expanded:text-white';
// A photo of the Institute's work for each menu panel, matched by the section's address.
$photos = array(
	'about'        => '09-delegation-group',
	'people'       => '12-office-visit',
	'our-work'     => '05-sorting',
	'publications' => '13-budget-presentation',
	'listen'       => '11-data-presentation',
	'events'       => '16-committee-hall',
);
$search = function ( $class ) use ( $icon ) {
	printf( '<button type="button" class="%s %s" aria-label="Search" aria-expanded="false" data-search-toggle>', esc_attr( $icon ), esc_attr( $class ) );
	echo '<span data-open-icon>';
	igpa_icon( 'search', 'size-5' );
	echo '</span><span data-close-icon hidden>';
	igpa_icon( 'x', 'size-5' );
	echo '</span></button>';
};
?>
<header data-site-header class="sticky top-0 z-40 bg-maroon text-white transition-shadow duration-300 xl:-top-24">
	<div class="relative">
		<div class="wrap relative flex h-24 items-center gap-4">
			<a href="<?php echo esc_url( $home ); ?>" class="flex shrink-0 items-center">
				<img src="<?php echo esc_url( igpa_asset( 'images/brand/logo-full.png' ) ); ?>" alt="The Institute for Government and Public Affairs" width="240" height="117" class="h-16 w-auto brightness-0 invert drop-shadow-[0_0_0.6px_white] xl:h-20">
			</a>

			<div class="ml-auto flex items-center gap-2">
				<?php $search( 'xl:hidden' ); ?>
				<p class="hidden border-l-2 border-white/50 pl-4 font-serif text-xl text-white xl:block"<?php echo $nepali ? ' lang="ne"' : ''; ?>><?php echo $nepali ? 'सरकारले कसरी निर्णय गर्छ र काम गर्छ' : 'How government decides and delivers'; ?></p>
				<button type="button" class="<?php echo esc_attr( $icon ); ?> xl:hidden" aria-label="Menu" aria-expanded="false" aria-controls="igpa-sheet" data-sheet-open><?php igpa_icon( 'menu', 'size-6' ); ?></button>
			</div>
		</div>
	</div>

	<?php // Cream at the top of the page; maroon once scrolled (theme.js toggles data-scrolled). ?>
	<div data-nav-row class="hidden border bg-cream text-maroon xl:block in-data-[scrolled]:border-transparent in-data-[scrolled]:bg-maroon in-data-[scrolled]:text-white">
		<div class="wrap flex h-12 items-center">
			<nav aria-label="Main" class="self-stretch">
				<ul class="-ml-3 flex h-full items-stretch gap-2">
					<?php
					foreach ( $nav as $item ) :
						$active = igpa_menu_active( $item );
						$label  = $nepali ? $item['ne'] : $item['label'];
						?>
						<li class="flex items-center" data-mega>
							<a href="<?php echo esc_url( $item['url'] ); ?>"<?php echo $nepali ? ' lang="ne"' : ''; ?><?php echo $active ? ' aria-current="page"' : ''; ?> data-mega-link class="relative flex items-center gap-1 rounded-sm px-3 py-2 text-[0.9375rem] font-medium whitespace-nowrap transition-colors after:absolute after:inset-x-3 after:bottom-0.5 after:h-0.5 after:origin-left after:scale-x-0 after:rounded-sm after:bg-maroon in-data-[scrolled]:after:bg-white after:transition-transform after:duration-300<?php echo $active ? ' after:scale-x-100' : ''; ?>">
								<?php echo esc_html( $label ); ?>
								<?php igpa_icon( 'chevron-down', 'size-3.5 opacity-60 transition-transform duration-200' ); ?>
							</a>
							<div data-mega-panel class="absolute inset-x-0 top-full border-t bg-white text-ink shadow-[0_30px_40px_-30px_rgba(53,9,11,0.35)] transition-[opacity,translate,visibility] duration-200 invisible -translate-y-1 opacity-0">
								<div class="wrap grid min-h-[22.5rem] grid-cols-[18rem_1fr] gap-12 py-10">
									<div class="border-r pr-10">
										<p class="font-serif text-2xl font-bold"><?php echo esc_html( $label ); ?></p>
										<p class="mt-3 text-sm leading-relaxed text-slate"><?php echo esc_html( $item['blurb'] ); ?></p>
										<a href="<?php echo esc_url( $item['url'] ); ?>" class="group/all mt-5 inline-flex items-center gap-2 text-sm font-semibold text-maroon">
											<?php echo esc_html( $item['label'] ); ?> overview
											<?php igpa_icon( 'arrow-right', 'size-4 transition-transform group-hover/all:translate-x-1' ); ?>
										</a>
										<?php $photo = $photos[ basename( (string) wp_parse_url( $item['url'], PHP_URL_PATH ) ) ] ?? ''; ?>
										<?php if ( $photo ) : ?>
											<img src="<?php echo esc_url( igpa_asset( "images/work/small/$photo.jpg" ) ); ?>" alt="" width="640" height="360" loading="lazy" class="mt-6 aspect-video w-full rounded-sm object-cover">
										<?php endif; ?>
									</div>
									<ul class="grid grid-cols-3 content-start gap-x-6 gap-y-2">
										<?php foreach ( $item['children'] as $child ) : ?>
											<li>
												<a href="<?php echo esc_url( $child[1] ); ?>" class="group/item block h-full rounded-xl p-4 transition-colors hover:bg-paper">
													<span class="flex items-center gap-2 font-semibold group-hover/item:text-maroon">
														<?php echo esc_html( $child[0] ); ?>
														<?php igpa_icon( 'arrow-right', 'size-4 shrink-0 -translate-x-1 opacity-0 transition group-hover/item:translate-x-0 group-hover/item:opacity-100 group-focus-visible/item:translate-x-0 group-focus-visible/item:opacity-100' ); ?>
													</span>
													<span class="mt-1 block text-sm text-slate"><?php echo esc_html( $child[2] ); ?></span>
												</a>
											</li>
										<?php endforeach; ?>
									</ul>
								</div>
							</div>
						</li>
					<?php endforeach; ?>
				</ul>
			</nav>
			<a href="<?php echo esc_url( igpa_url( '/contact' ) ); ?>"<?php echo $nepali ? ' lang="ne"' : ''; ?><?php echo is_page( 'contact' ) ? ' aria-current="page"' : ''; ?> class="relative ml-2 rounded-sm px-3 py-2 text-[0.9375rem] font-medium whitespace-nowrap transition-[background-color] hover:bg-maroon/10 in-data-[scrolled]:hover:bg-white/12 after:absolute after:inset-x-3 after:bottom-0.5 after:h-0.5 after:rounded-sm aria-[current=page]:after:bg-maroon in-data-[scrolled]:aria-[current=page]:after:bg-white"><?php echo $nepali ? 'सम्पर्क' : 'Contact'; ?></a>
			<?php $search( 'ml-auto hover:bg-maroon/10 hover:text-maroon aria-expanded:bg-maroon/10 aria-expanded:text-maroon in-data-[scrolled]:hover:bg-white/12 in-data-[scrolled]:hover:text-white in-data-[scrolled]:aria-expanded:bg-white/12 in-data-[scrolled]:aria-expanded:text-white' ); ?>
		</div>
	</div>

	<div data-search-panel hidden class="animate-in border-t bg-paper py-4 text-ink duration-200 fade-in slide-in-from-top-2">
		<div class="wrap"><?php get_template_part( 'template-parts/search-form' ); ?></div>
	</div>
</header>

<div id="igpa-sheet" data-sheet hidden>
	<div class="fixed inset-0 z-50 bg-black/10 supports-backdrop-filter:backdrop-blur-xs" data-sheet-close></div>
	<div role="dialog" aria-modal="true" aria-label="Menu" class="animate-in fixed inset-y-0 right-0 z-50 flex h-full w-full flex-col gap-4 overflow-y-auto border-l bg-popover p-6 text-sm text-popover-foreground shadow-lg duration-200 slide-in-from-right-10 fade-in sm:max-w-md">
		<button type="button" class="<?php echo esc_attr( IGPA_BUTTON ); ?> absolute top-3 right-3 size-7 rounded-md border-transparent hover:bg-muted" aria-label="Close" data-sheet-close><?php igpa_icon( 'x', 'size-4' ); ?></button>
		<h2 class="font-serif text-xl font-bold">Menu</h2>
		<?php get_template_part( 'template-parts/search-form' ); ?>
		<nav aria-label="Mobile" class="divide-y">
			<?php foreach ( $nav as $item ) : ?>
				<div class="py-3">
					<a href="<?php echo esc_url( $item['url'] ); ?>"<?php echo $nepali ? ' lang="ne"' : ''; ?> class="block py-1 font-serif text-xl font-semibold"><?php echo esc_html( $nepali ? $item['ne'] : $item['label'] ); ?></a>
					<ul class="flex flex-wrap gap-x-4">
						<?php foreach ( $item['children'] as $child ) : ?>
							<li><a href="<?php echo esc_url( $child[1] ); ?>" class="block py-1.5 text-sm text-slate hover:text-maroon"><?php echo esc_html( $child[0] ); ?></a></li>
						<?php endforeach; ?>
					</ul>
				</div>
			<?php endforeach; ?>
		</nav>
		<div class="flex gap-4 text-base">
			<a href="<?php echo esc_url( home_url( '/' ) ); ?>">English</a>
			<a href="<?php echo esc_url( igpa_url( '/ne' ) ); ?>" lang="ne">नेपाली</a>
		</div>
	</div>
</div>
