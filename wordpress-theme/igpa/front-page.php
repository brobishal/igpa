<?php
defined( 'ABSPATH' ) || exit;
get_header();

$pubs     = igpa_publications();
$projects = igpa_projects();
$people   = igpa_posts( 'igpa_person', array( 'orderby' => 'menu_order', 'order' => 'ASC' ) );
$events   = igpa_posts( 'igpa_event' );
$episodes = igpa_media( 'igpa_episode' );
$videos   = igpa_media( 'igpa_video' );

get_template_part( 'template-parts/hero' );

$stats = array(
	array( '7', 'major assignments since 2022' ),
	array( '4', 'provincial governments engaged' ),
	array( '425+', 'enterprises surveyed on three corridors' ),
	array( (string) count( $people ), 'board members, staff and advisers' ),
);
?>
<div class="border-b">
	<dl class="wrap grid grid-cols-2 gap-x-8 lg:grid-cols-4">
		<?php foreach ( $stats as $stat ) : ?>
			<div class="flex flex-col-reverse justify-end py-8">
				<dt class="mt-2 text-sm text-slate"><?php echo esc_html( $stat[1] ); ?></dt>
				<dd class="font-serif text-4xl font-bold text-maroon md:text-5xl"><span class="tabular-nums" data-count="<?php echo esc_attr( $stat[0] ); ?>"><?php echo esc_html( $stat[0] ); ?></span></dd>
			</div>
		<?php endforeach; ?>
	</dl>
</div>
<?php
igpa_band_open();
$latest = $pubs;
usort( $latest, fn( $a, $b ) => strcmp( $b->post_date, $a->post_date ) );
$latest = array_slice( $latest, 0, 2 );
igpa_section_head( 'New from the Institute', array( 'eyebrow' => 'Latest', 'text' => $latest ? 'Recent research, commentary and assignments.' : 'Recent assignments.', 'href' => $latest ? '/publications' : '/our-work/projects', 'link' => $latest ? 'All publications' : 'All projects' ) );
echo '<div class="grid gap-x-8 gap-y-12 sm:grid-cols-2">';
if ( isset( $latest[0] ) ) {
	igpa_publication_card( $latest[0] );
}
// Projects fill the places that publications do not.
array_map( 'igpa_project_card', array_slice( $projects, 0, 4 - count( $latest ) ) );
if ( isset( $latest[1] ) ) {
	igpa_publication_card( $latest[1] );
}
echo '</div>';
igpa_band_close();

igpa_band_open( 'paper' );
igpa_section_head( 'Where we research, convene and advise', array( 'eyebrow' => 'Focus areas', 'text' => 'Six areas, one question: how government decides and delivers.' ) );
igpa_focus_tiles( true );
igpa_band_close();

igpa_flagship();

igpa_band_open();
$places = array(
	array( 'Federal', 'Ministries and National Pride Projects' ),
	array( 'Provincial', 'Koshi, Madhesh, Lumbini and Karnali' ),
	array( 'Fieldwork', 'Sindhupalchowk to Nepalgunj' ),
	array( 'Corridors', 'Three highway corridors' ),
);
?>
<div class="grid items-center gap-12 lg:grid-cols-[1fr_1.3fr]">
	<div>
		<?php igpa_eyebrow( 'Where we work' ); ?>
		<h2 class="mt-4 text-3xl font-bold md:text-4xl">Federal, provincial and local</h2>
		<p class="mt-4 text-lg text-slate">Our work reaches every level of government.</p>
		<ul class="mt-6 space-y-3 text-slate">
			<?php foreach ( $places as $place ) : ?>
				<li class="flex items-baseline gap-4 border-t border-ink/10 pt-3">
					<span class="w-28 shrink-0 text-sm font-semibold tracking-wide text-maroon uppercase"><?php echo esc_html( $place[0] ); ?></span>
					<span><?php echo esc_html( $place[1] ); ?></span>
				</li>
			<?php endforeach; ?>
		</ul>
		<?php igpa_arrow_link( '/our-work/where-we-work', 'Explore projects by province', 'mt-8' ); ?>
	</div>
	<div>
		<img src="<?php echo esc_url( igpa_asset( 'images/maps/map-where-we-work-brand.png' ) ); ?>" alt="Map of Nepal. Koshi, Madhesh, Lumbini and Karnali are shaded; dots mark fieldwork sites; lines trace three highway corridors." width="1920" height="1080" loading="lazy" class="h-auto w-full">
		<ul class="mt-4 flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm text-slate" aria-hidden="true">
			<li class="flex items-center gap-2"><span class="size-3 rounded-sm bg-[#e3bcb8]"></span>Provinces we have worked with</li>
			<li class="flex items-center gap-2"><span class="size-3 rounded-full bg-maroon"></span>Fieldwork sites</li>
			<li class="flex items-center gap-2"><span class="h-0.5 w-5 bg-ink"></span>Highway corridors</li>
		</ul>
	</div>
</div>
<?php
igpa_band_close();

$episode = $episodes[0] ?? null;
$clips   = array_slice( $videos, 0, 2 );
if ( $episode || $clips ) {
	igpa_band_open( 'paper' );
	igpa_section_head( 'Conversations on how Nepal decides', array( 'eyebrow' => 'Listen and watch', 'text' => 'With the people who make and apply policy.', 'href' => '/listen', 'link' => 'All episodes and videos' ) );
	echo '<div class="grid gap-6 lg:grid-cols-[1.35fr_1fr]">';
	if ( $episode ) :
		?>
		<article class="group relative isolate flex min-h-72 flex-col justify-between overflow-hidden rounded-2xl bg-maroon p-7 text-white transition duration-300 hover:shadow-xl hover:shadow-maroon/20 motion-safe:hover:-translate-y-1 md:p-10 lg:min-h-full">
			<img src="<?php echo esc_url( igpa_asset( 'images/projects/data-driven-policymaking.jpg' ) ); ?>" alt="" loading="lazy" class="absolute inset-0 -z-20 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105">
			<div aria-hidden="true" class="absolute inset-0 -z-10 bg-gradient-to-t from-maroon via-maroon/80 to-maroon/55"></div>
			<div class="flex items-center justify-between gap-4">
				<span class="flex items-center gap-2 text-xs font-semibold tracking-[0.14em] uppercase"><?php igpa_icon( 'mic', 'size-4' ); ?> Podcast · Episode <?php echo esc_html( igpa_meta( $episode->ID, 'number' ) ); ?></span>
			</div>
			<div class="mt-12">
				<h3<?php echo igpa_lang( $episode->post_title ); ?> class="max-w-xl font-serif text-2xl leading-snug font-semibold text-balance md:text-4xl"><a href="<?php echo esc_url( get_permalink( $episode ) ); ?>" class="after:absolute after:inset-0"><?php echo esc_html( $episode->post_title ); ?></a></h3>
				<div class="mt-6 flex items-center gap-4">
					<span class="grid size-12 place-items-center rounded-full bg-white text-maroon transition-transform group-hover:scale-110"><?php igpa_icon( 'play', 'ml-0.5 size-5 fill-current' ); ?></span>
					<span class="text-sm text-white/85">How Nepal Decides · 35 min</span>
				</div>
			</div>
		</article>
	<?php endif; ?>
	<ul class="flex flex-col gap-6">
		<?php foreach ( $clips as $video ) : ?>
			<li class="group relative flex flex-1 items-center gap-5 rounded-2xl border bg-white p-6 transition duration-300 hover:border-maroon/40 hover:shadow-xl hover:shadow-maroon/10 motion-safe:hover:-translate-y-1">
				<span class="relative block h-24 w-28 shrink-0 overflow-hidden rounded-lg bg-maroon sm:w-36">
					<span class="absolute inset-0 grid place-items-center" aria-hidden="true"><span class="grid size-10 place-items-center rounded-full bg-white text-maroon shadow-md transition-transform group-hover:scale-110"><?php igpa_icon( 'play', 'ml-0.5 size-4 fill-current' ); ?></span></span>
				</span>
				<div class="min-w-0 flex-1">
					<p class="flex items-center gap-3 text-xs font-semibold tracking-[0.14em] text-maroon uppercase">Video</p>
					<h3<?php echo igpa_lang( $video->post_title ); ?> class="mt-2 font-serif text-xl leading-snug font-semibold text-balance"><a href="<?php echo esc_url( get_permalink( $video ) ); ?>" class="after:absolute after:inset-0 group-hover:text-maroon"><?php echo esc_html( $video->post_title ); ?></a></h3>
					<p class="mt-1 text-sm text-slate"><?php echo esc_html( igpa_meta( $video->ID, 'series' ) ); ?></p>
				</div>
				<?php igpa_icon( 'arrow-up-right', 'size-5 shrink-0 self-start text-maroon transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5' ); ?>
			</li>
		<?php endforeach; ?>
	</ul>
	<?php
	echo '</div>';
	igpa_band_close();
}

$wanted  = array( 'manoj-paudel', 'sambridh-ghimire', 'anuj-tiwari', 'tapendra-chand', 'nischal-bhandari' );
$experts = array();
foreach ( $wanted as $slug ) {
	foreach ( $people as $person ) {
		if ( $person->post_name === $slug ) {
			$experts[] = $person;
		}
	}
}
$experts = $experts ? $experts : array_slice( $people, 0, 5 );
$more    = count( $people ) - count( $experts );
igpa_band_open();
igpa_section_head( 'Researchers, practitioners and former senior officials', array( 'eyebrow' => 'Our team', 'href' => '/people', 'link' => 'Meet the team' ) );
echo '<div class="grid grid-cols-2 gap-x-6 gap-y-10 md:grid-cols-3 lg:grid-cols-6">';
array_map( 'igpa_person_card', $experts );
if ( $more > 0 ) :
	?>
	<a href="<?php echo esc_url( igpa_url( '/people' ) ); ?>" class="group flex aspect-[4/5] flex-col justify-between bg-maroon p-5 text-white transition duration-300 hover:bg-deep motion-safe:hover:-translate-y-1">
		<span class="font-serif text-5xl leading-none font-bold">+<?php echo (int) $more; ?></span>
		<span>
			<span class="block text-lg leading-snug font-semibold">more board members, staff and advisers</span>
			<span class="mt-4 flex size-9 items-center justify-center rounded-full bg-white text-maroon transition-transform group-hover:translate-x-1"><?php igpa_icon( 'arrow-right', 'size-4' ); ?></span>
		</span>
	</a>
	<?php
endif;
echo '</div>';
igpa_band_close();

igpa_band_open( 'paper' );
$slides = count( $events ) > 3;
$items  = $slides ? array_merge( $events, array_slice( $events, 0, 3 ) ) : $events;
?>
<div class="grid items-center gap-8 lg:grid-cols-2 lg:gap-12">
	<div>
		<?php igpa_eyebrow( 'Events' ); ?>
		<h2 class="mt-4 text-3xl font-bold md:text-4xl">One table,<br>the same terms for all</h2>
		<p class="mt-4 max-w-xl text-lg text-slate">Dialogues and roundtables that bring officials, legislators, business and civil society together.</p>
		<?php igpa_arrow_link( '/events', 'All events', 'mt-6' ); ?>
	</div>
	<div class="flex gap-3" data-events-slider data-count="<?php echo (int) count( $events ); ?>">
		<div class="h-[26rem] min-w-0 flex-1 overflow-hidden">
			<ul data-events-list class="transition-[translate] duration-500 ease-in-out motion-reduce:transition-none">
				<?php foreach ( $items as $i => $event ) : $copy = $i >= count( $events ); ?>
					<li class="pb-4"<?php echo $copy ? ' aria-hidden="true"' : ''; ?>>
						<a href="<?php echo esc_url( get_permalink( $event ) ); ?>"<?php echo $copy ? ' tabindex="-1"' : ''; ?> class="group flex h-32 gap-5 overflow-hidden border bg-white p-5 transition-colors hover:border-maroon">
							<span class="grid w-20 shrink-0 place-items-center bg-maroon py-3 text-white">
								<?php igpa_icon( 'calendar-days', 'size-5' ); ?>
								<span class="mt-1 font-serif text-lg font-bold"><?php echo esc_html( igpa_meta( $event->ID, 'year' ) ); ?></span>
							</span>
							<span class="self-center">
								<span class="block text-xs font-semibold tracking-wider text-maroon uppercase"><?php echo esc_html( igpa_meta( $event->ID, 'kind' ) ); ?> <span class="font-medium text-slate normal-case tracking-normal">· <?php echo esc_html( igpa_meta( $event->ID, 'place' ) ); ?></span></span>
								<span class="mt-1 block font-serif text-lg font-semibold group-hover:text-maroon"><span class="title-line"><?php echo esc_html( $event->post_title ); ?></span></span>
							</span>
						</a>
					</li>
				<?php endforeach; ?>
			</ul>
		</div>
		<?php if ( $slides ) : ?>
			<div class="flex flex-col justify-center gap-3">
				<button type="button" data-events-prev aria-label="Previous event" class="grid size-11 place-items-center border bg-white text-maroon transition-colors hover:bg-maroon hover:text-white"><?php igpa_icon( 'chevron-up', 'size-5' ); ?></button>
				<button type="button" data-events-next aria-label="Next event" class="grid size-11 place-items-center border bg-white text-maroon transition-colors hover:bg-maroon hover:text-white"><?php igpa_icon( 'chevron-down', 'size-5' ); ?></button>
			</div>
		<?php endif; ?>
	</div>
</div>
<?php
igpa_band_close();

igpa_band_open();
?>
<div class="text-center">
	<?php igpa_eyebrow( 'Who we work with' ); ?>
	<h2 class="mt-4 text-3xl font-bold md:text-4xl">Our Partners</h2>
</div>
<div class="mt-7"><?php igpa_logo_slider(); ?></div>
<?php
igpa_band_close();
igpa_newsletter();
get_footer();