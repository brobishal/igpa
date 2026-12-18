<?php
defined( 'ABSPATH' ) || exit;

$featured = get_page_by_path( 'child-trafficking-pea', OBJECT, 'igpa_project' );
$page_id  = get_queried_object_id();
?>
<?php // The hero fills the first screen below the header: 5rem, or 8rem and a border from xl up. ?>
<section class="relative flex min-h-[calc(100svh-5rem)] flex-col bg-slate-950 text-white lg:bg-night xl:min-h-[calc(100svh-8rem-1px)]">
	<div class="relative flex min-h-[calc(100svh-5rem)] flex-col lg:static lg:min-h-0 lg:flex-1">
		<div class="absolute inset-0 overflow-hidden">
			<?php if ( has_post_thumbnail( $page_id ) ) : ?>
				<?php echo get_the_post_thumbnail( $page_id, 'full', array( 'class' => 'hero-zoom absolute inset-0 h-full w-full object-cover object-center', 'alt' => '', 'fetchpriority' => 'high', 'loading' => 'eager', 'sizes' => '(min-width: 64rem) 100vw, 150vw' ) ); ?>
			<?php else : ?>
				<img src="<?php echo esc_url( igpa_asset( 'images/hero/panorama-2400.webp' ) ); ?>" srcset="<?php echo esc_url( igpa_asset( 'images/hero/panorama-1000.webp' ) ); ?> 1000w, <?php echo esc_url( igpa_asset( 'images/hero/panorama-2400.webp' ) ); ?> 2400w" sizes="(min-width: 64rem) 100vw, 150vw" alt="" fetchpriority="high" class="hero-zoom absolute inset-0 h-full w-full object-cover object-center">
			<?php endif; ?>
			<div class="absolute inset-0 bg-linear-to-t from-slate-950 via-slate-950/65 via-50% to-slate-950/10 lg:hidden"></div>
			<div class="absolute inset-0 hidden bg-linear-to-r from-slate-950/80 via-slate-950/55 via-45% to-transparent to-80% lg:block"></div>
			<div class="absolute inset-x-0 bottom-0 hidden h-40 bg-linear-to-t from-slate-950/85 via-slate-950/55 to-transparent lg:block"></div>
		</div>

		<div class="relative flex flex-1 items-end px-5 pt-24 pb-8 lg:items-center lg:py-12 [@media(min-width:64rem)_and_(max-height:50rem)]:py-6 md:px-8 lg:flex-1 lg:pr-12 lg:pl-[max(2rem,calc((100vw-80rem)/2+2rem))]">
			<div class="max-w-3xl">
				<h1 class="hero-rise text-[clamp(2.125rem,9.5vw,2.75rem)] leading-[1.08] font-bold tracking-tight drop-shadow-lg md:text-6xl">We work on how government <span class="block">decides and delivers.</span></h1>
				<p class="hero-rise mt-5 max-w-xl text-base md:mt-7 md:border-l-2 md:border-white/60 md:pl-5 md:text-lg leading-relaxed text-pretty text-white/90 drop-shadow-md md:text-xl [@media(min-width:64rem)_and_(max-height:50rem)]:mt-5 [@media(min-width:64rem)_and_(max-height:50rem)]:text-lg" style="animation-delay:0.1s">We work on the laws, institutions, money and people that turn policy into results.</p>
				<div class="hero-rise mt-7 flex flex-col items-stretch gap-4 text-center sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-7 sm:text-left md:mt-9 [@media(min-width:64rem)_and_(max-height:50rem)]:mt-6" style="animation-delay:0.2s">
					<a href="<?php echo esc_url( igpa_url( '/our-work' ) ); ?>" class="<?php echo esc_attr( IGPA_BUTTON ); ?> h-12 justify-center gap-2 rounded-sm border-transparent bg-white px-7 igpa-text-base font-semibold text-maroon hover:bg-paper">
						See our work <?php igpa_icon( 'arrow-right', 'size-4 transition-transform group-hover/button:translate-x-1' ); ?>
					</a>
					<a href="<?php echo esc_url( igpa_url( '/about' ) ); ?>" class="font-semibold underline decoration-white/50 decoration-1 underline-offset-8 transition-colors hover:decoration-white">About the Institute</a>
				</div>
				<?php if ( $featured && 'publish' === $featured->post_status ) : ?>
					<a href="<?php echo esc_url( get_permalink( $featured ) ); ?>" class="hero-rise group mt-12 hidden md:inline-flex items-center gap-2 text-sm text-white/90 hover:text-white [@media(min-width:64rem)_and_(max-height:50rem)]:mt-5" style="animation-delay:0.3s">
						Featured work: <span class="title-line font-semibold text-white"><?php echo esc_html( $featured->post_title ); ?></span>
						<?php igpa_icon( 'arrow-right', 'size-4 shrink-0 transition-transform group-hover:translate-x-0.5' ); ?>
					</a>
				<?php endif; ?>
			</div>
		</div>
	</div>
</section>
