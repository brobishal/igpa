<?php
defined( 'ABSPATH' ) || exit;
get_header();
igpa_page_header();
$email = igpa_setting( 'email' );
$phone = igpa_setting( 'phone' );
$items = array(
	array( 'map-pin', 'Address', igpa_setting( 'address' ), 'https://www.google.com/maps/search/?api=1&query=' . rawurlencode( 'Lainchaur, Kathmandu' ), 'Get directions' ),
	array( 'mail', 'Email', $email, "mailto:$email", 'Write to us' ),
	array( 'phone', 'Phone', $phone, 'tel:' . preg_replace( '/[^+0-9]/', '', $phone ), 'Call us' ),
);
$label = IGPA_LABEL . ' grid gap-2 leading-none font-medium';
$input = IGPA_INPUT . ' h-12 bg-white text-base md:text-sm';
igpa_band_open();
?>
<div class="grid gap-12 lg:grid-cols-[1.6fr_1fr] lg:gap-16">
	<div class="rounded-2xl border bg-paper p-6 md:p-10">
		<h2 class="text-2xl font-bold md:text-3xl">Send us a message</h2>
		<p class="mt-2 mb-8 text-slate">All fields are needed unless marked optional.</p>
		<form class="grid gap-5" data-contact>
			<div class="grid gap-5 sm:grid-cols-2">
				<label class="<?php echo esc_attr( $label ); ?>">Name<input name="name" required autocomplete="name" class="<?php echo esc_attr( $input ); ?>"></label>
				<label class="<?php echo esc_attr( $label ); ?>">Email<input name="email" type="email" required autocomplete="email" class="<?php echo esc_attr( $input ); ?>"></label>
			</div>
			<label class="<?php echo esc_attr( $label ); ?>"><span>Organisation <span class="font-normal text-slate">(optional)</span></span><input name="organisation" autocomplete="organization" class="<?php echo esc_attr( $input ); ?>"></label>
			<label class="<?php echo esc_attr( $label ); ?>">
				Subject
				<select name="subject" class="h-12 rounded-lg border border-input bg-white px-3 text-base font-normal">
					<?php foreach ( array( 'Research or advisory work', 'Partnership', 'Media', 'Events', 'Jobs and internships', 'Other' ) as $subject ) : ?>
						<option><?php echo esc_html( $subject ); ?></option>
					<?php endforeach; ?>
				</select>
			</label>
			<label class="<?php echo esc_attr( $label ); ?>">Message<textarea name="message" required rows="6" class="<?php echo esc_attr( IGPA_INPUT ); ?> flex min-h-40 bg-white py-2 text-base md:text-sm"></textarea></label>
			<input name="website" tabindex="-1" autocomplete="off" aria-hidden="true" class="absolute -left-[9999px]">
			<?php if ( igpa_setting( 'turnstile_site' ) && igpa_setting( 'turnstile_secret' ) ) : ?>
				<div class="cf-turnstile" data-sitekey="<?php echo esc_attr( igpa_setting( 'turnstile_site' ) ); ?>"></div>
				<script src="https://challenges.cloudflare.com/turnstile/v0/api.js" async defer></script>
			<?php endif; ?>
			<button type="submit" class="<?php echo esc_attr( IGPA_BUTTON . ' ' . IGPA_PRIMARY ); ?> h-12 rounded-lg px-10 text-base sm:justify-self-start">Send message</button>
			<p role="status" class="text-sm text-slate">We reply within two working days.</p>
		</form>
	</div>
	<div class="self-start border-t-2 border-maroon pt-5 lg:sticky lg:top-28">
		<h2 class="text-2xl font-bold md:text-3xl">Contact details</h2>
		<ul class="mt-4 divide-y">
			<?php foreach ( $items as $item ) : ?>
				<li>
					<a href="<?php echo esc_url( $item[3] ); ?>" class="group flex gap-4 py-6">
						<span class="grid size-12 shrink-0 place-items-center rounded-xl bg-maroon text-white transition-colors group-hover:bg-deep"><?php igpa_icon( $item[0], 'size-5' ); ?></span>
						<span class="min-w-0">
							<span class="block text-sm text-slate"><?php echo esc_html( $item[1] ); ?></span>
							<span class="block text-lg font-semibold break-words"><?php echo esc_html( $item[2] ); ?></span>
							<span class="mt-1 inline-flex items-center gap-1.5 text-sm font-semibold text-maroon"><span class="title-line"><?php echo esc_html( $item[4] ); ?></span><?php igpa_icon( 'arrow-right', 'size-3.5 transition-transform group-hover:translate-x-1' ); ?></span>
						</span>
					</a>
				</li>
			<?php endforeach; ?>
		</ul>
	</div>
</div>
<?php
igpa_band_close();
?>
<iframe title="<?php echo esc_attr( 'Google Map of ' . igpa_setting( 'address' ) ); ?>" src="<?php echo esc_url( 'https://www.google.com/maps?q=' . rawurlencode( igpa_setting( 'address' ) ) . '&z=16&output=embed' ); ?>" class="block h-96 w-full border-y bg-paper md:h-[28rem]" loading="lazy" referrerpolicy="no-referrer-when-downgrade" allowfullscreen></iframe>
<?php
igpa_newsletter();
get_footer();