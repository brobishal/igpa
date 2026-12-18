<?php
defined( 'ABSPATH' ) || exit;

$questions = array(
	'Firm power' => 'Can the grid deliver through the dry season?',
	'The law'    => 'What must an amended Electricity Act allow?',
	'Trust'      => 'Which data and AI rules make Nepal a credible host?',
	'Value'      => 'Who gains: state, investors or communities?',
);
?>
<section class="relative isolate flex flex-col justify-center overflow-hidden bg-night text-white lg:min-h-[42vw]">
	<?php // Credited on the photo credits page. ?>
	<img src="<?php echo esc_url( igpa_asset( 'images/projects/weather-forecasting-pea.jpg' ) ); ?>" alt="" loading="lazy" class="absolute inset-0 -z-20 h-full w-full object-cover object-top">
	<div aria-hidden="true" class="absolute inset-0 -z-10 bg-night/80 lg:bg-transparent lg:bg-linear-to-r lg:from-night/75 lg:via-night/25 lg:to-night/75"></div>
	<div class="wrap grid items-center gap-12 py-14 md:py-20 lg:grid-cols-2">
		<div>
			<span class="<?php echo esc_attr( IGPA_BADGE ); ?> border-transparent bg-white text-maroon">Proposed programme</span>
			<h2 class="mt-5 text-3xl font-bold md:text-5xl">Himalayan Power and Compute</h2>
			<p class="mt-5 max-w-xl text-lg text-blush">Nepal has water, mountains and rising hydropower. AI turns electricity into computing power. What must the state decide so that Nepal exports more than raw electricity?</p>
			<a href="<?php echo esc_url( igpa_url( '/subscribe' ) ); ?>" class="<?php echo esc_attr( IGPA_BUTTON ); ?> mt-8 h-11 gap-2 rounded-lg border-transparent bg-white px-6 text-deep hover:bg-blush">Follow this programme <?php igpa_icon( 'arrow-right', 'size-4' ); ?></a>
		</div>
		<ol class="rounded-lg border border-white/10 bg-night/75 px-6 backdrop-blur-sm md:px-8">
			<?php $i = 0; foreach ( $questions as $label => $question ) : ?>
				<li class="flex gap-5 border-t border-white/20 py-5">
					<span class="font-serif text-3xl leading-none text-white/70"><?php echo (int) ++$i; ?></span>
					<div>
						<p class="text-sm font-semibold tracking-wider text-blush uppercase"><?php echo esc_html( $label ); ?></p>
						<p class="mt-1 font-serif text-lg leading-snug"><?php echo esc_html( $question ); ?></p>
					</div>
				</li>
			<?php endforeach; ?>
		</ol>
	</div>
</section>
