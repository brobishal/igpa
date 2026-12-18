<?php
defined( 'ABSPATH' ) || exit;

$email = igpa_setting( 'email' );
$phone = igpa_setting( 'phone' );
$pdf   = igpa_setting( 'profile_pdf' );
?>
</main>
<footer class="relative overflow-hidden border-t-4 border-maroon bg-night text-blush">
	<img src="<?php echo esc_url( igpa_asset( 'images/brand/emblem-white.png' ) ); ?>" alt="" width="433" height="515" loading="lazy" class="pointer-events-none absolute -right-16 -bottom-24 w-96 opacity-[10%]">
	<div class="wrap relative pt-14 pb-8">
		<div class="grid gap-12 lg:grid-cols-[1.4fr_2fr] lg:gap-20">
			<div class="max-w-md">
				<img src="<?php echo esc_url( igpa_asset( 'images/brand/logo-full.png' ) ); ?>" alt="<?php echo esc_attr( get_bloginfo( 'name' ) ); ?>" width="1600" height="780" class="h-auto w-72 max-w-full brightness-0 invert">
				<p class="mt-5 text-sm leading-relaxed text-blush/80"><?php echo esc_html( igpa_setting( 'registration' ) ); ?></p>
				<ul class="mt-6 grid gap-3 text-sm">
					<li class="flex gap-3">
						<?php igpa_icon( 'map-pin', 'mt-0.5 size-4 shrink-0 text-blush' ); ?>
						<span><?php echo esc_html( igpa_setting( 'address' ) ); ?></span>
					</li>
					<li class="flex gap-3">
						<?php igpa_icon( 'mail', 'mt-0.5 size-4 shrink-0 text-blush' ); ?>
						<span><a href="mailto:<?php echo esc_attr( $email ); ?>" class="title-line text-white"><?php echo esc_html( $email ); ?></a></span>
					</li>
					<li class="flex gap-3">
						<?php igpa_icon( 'phone', 'mt-0.5 size-4 shrink-0 text-blush' ); ?>
						<span><a href="tel:<?php echo esc_attr( preg_replace( '/[^+0-9]/', '', $phone ) ); ?>" class="title-line inline-block min-h-6 hover:text-white"><?php echo esc_html( $phone ); ?></a></span>
					</li>
				</ul>
				<?php if ( igpa_social_links() ) : ?>
					<ul class="mt-5 flex flex-wrap gap-x-5 gap-y-1 text-sm">
						<?php foreach ( igpa_social_links() as $name => $url ) : ?>
							<li><a href="<?php echo esc_url( $url ); ?>" rel="me noopener" class="title-line inline-block min-h-6 text-white"><?php echo esc_html( $name ); ?></a></li>
						<?php endforeach; ?>
					</ul>
				<?php endif; ?>
			</div>
			<div class="grid grid-cols-2 gap-x-8 gap-y-10 sm:grid-cols-3">
				<?php foreach ( igpa_menu( 'footer' ) as $column ) : ?>
					<nav aria-label="<?php echo esc_attr( $column['label'] ); ?>">
						<h2 class="mb-4 border-b border-white/15 pb-3 font-sans text-xs font-semibold tracking-[0.14em] text-ochre uppercase"><?php echo esc_html( $column['label'] ); ?></h2>
						<ul class="grid gap-3 text-sm">
							<?php foreach ( $column['children'] as $link ) : ?>
								<li><a href="<?php echo esc_url( $link[1] ); ?>" class="title-line inline-block min-h-6 hover:text-white"><?php echo esc_html( $link[0] ); ?></a></li>
							<?php endforeach; ?>
						</ul>
					</nav>
				<?php endforeach; ?>
			</div>
		</div>
		<div class="mt-12 flex flex-wrap justify-between gap-4 border-t border-white/15 pt-5 text-xs">
			<span>© <?php echo esc_html( max( 2027, (int) wp_date( 'Y' ) ) ); ?> <?php bloginfo( 'name' ); ?>. Text shared under CC BY 4.0 unless marked otherwise.</span>
			<span class="flex flex-wrap gap-4">
				<?php if ( $pdf ) : ?>
					<a href="<?php echo esc_url( $pdf ); ?>" class="title-line inline-block min-h-6">Download our profile (PDF)</a>
				<?php else : ?>
					<a href="<?php echo esc_url( igpa_url( '/contact' ) ); ?>" class="title-line inline-block min-h-6">Request our profile</a>
				<?php endif; ?>
				<a href="<?php echo esc_url( igpa_url( '/photo-credits' ) ); ?>" class="title-line inline-block min-h-6">Photo credits</a>
				<a href="<?php echo esc_url( igpa_url( '/privacy' ) ); ?>" class="title-line inline-block min-h-6">Privacy</a>
				<a href="<?php echo esc_url( igpa_url( '/accessibility' ) ); ?>" class="title-line inline-block min-h-6">Accessibility</a>
			</span>
		</div>
	</div>
</footer>
<?php wp_footer(); ?>
</body>
</html>
