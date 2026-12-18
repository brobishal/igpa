<?php defined( 'ABSPATH' ) || exit; ?>
<section class="bg-paper py-14 md:py-20">
	<div class="wrap">
		<div class="grid gap-10 border-t-2 border-maroon pt-8 lg:grid-cols-2">
			<div>
				<?php igpa_eyebrow( 'Newsletter' ); ?>
				<h2 class="mt-4 text-3xl font-bold md:text-4xl">The Institute Monthly</h2>
				<p class="mt-4 max-w-md text-lg text-slate">Our research and events, once a month. Choose what else you want to hear about.</p>
			</div>
			<form class="self-center" data-subscribe>
				<div class="flex flex-col gap-3 sm:flex-row">
					<input name="email" type="email" required autocomplete="email" placeholder="Your email address" aria-label="Email address" class="<?php echo esc_attr( IGPA_INPUT ); ?> h-12 flex-1 bg-white px-4 text-base">
					<button type="submit" class="<?php echo esc_attr( IGPA_BUTTON . ' ' . IGPA_PRIMARY ); ?> h-12 rounded-lg px-7 text-base">Subscribe</button>
				</div>
				<fieldset class="mt-5 flex flex-wrap gap-x-6 gap-y-3">
					<legend class="sr-only">What to send</legend>
					<?php foreach ( array( 'monthly' => 'Monthly digest', 'publications' => 'New publications', 'events' => 'Events' ) as $key => $label ) : ?>
						<label class="<?php echo esc_attr( IGPA_LABEL ); ?> flex cursor-pointer items-center gap-2 py-1">
							<input type="checkbox" name="<?php echo esc_attr( $key ); ?>" class="<?php echo esc_attr( IGPA_CHECK ); ?>" <?php checked( $key, 'monthly' ); ?>>
							<?php echo esc_html( $label ); ?>
						</label>
					<?php endforeach; ?>
				</fieldset>
				<p class="mt-4 text-sm text-slate">We use your email only to send what you chose. Unsubscribe from any email in one click.</p>
				<p role="status" class="mt-3"></p>
			</form>
		</div>
	</div>
</section>
