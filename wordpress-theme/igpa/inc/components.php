<?php
/**
 * The same building blocks as components/site in the Next.js build, with the same classes.
 */

defined( 'ABSPATH' ) || exit;

const IGPA_BUTTON = 'group/button inline-flex shrink-0 items-center justify-center border bg-clip-padding text-sm font-medium whitespace-nowrap transition-all outline-none select-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 active:translate-y-px disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 cursor-pointer';
const IGPA_PRIMARY = 'relative overflow-hidden border-transparent bg-primary text-primary-foreground duration-300 before:pointer-events-none before:absolute before:inset-y-0 before:-left-1/2 before:w-1/3 before:-skew-x-12 before:-translate-x-full before:bg-linear-to-r before:from-transparent before:via-white/30 before:to-transparent before:opacity-0 before:transition-all before:duration-700 hover:-translate-y-0.5 hover:bg-deep hover:shadow-button hover:before:translate-x-[450%] hover:before:opacity-100 motion-reduce:before:hidden motion-reduce:hover:translate-y-0';
const IGPA_OUTLINE = 'border-border bg-background duration-300 hover:-translate-y-0.5 hover:border-maroon hover:bg-blush hover:text-deep hover:shadow-button-soft motion-reduce:hover:translate-y-0 aria-expanded:bg-muted aria-expanded:text-foreground';
const IGPA_INPUT   = 'w-full min-w-0 rounded-lg border border-input px-2.5 py-1 transition-colors outline-none placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50';
const IGPA_LABEL   = 'text-sm select-none';
const IGPA_CHECK   = 'igpa-check size-4 shrink-0 rounded-[4px] border border-input outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50';
const IGPA_BADGE   = 'group/badge inline-flex h-5 w-fit shrink-0 items-center justify-center gap-1 overflow-hidden rounded-4xl border px-2 py-0.5 text-xs font-medium whitespace-nowrap';
const IGPA_CARD    = 'group relative flex flex-col focus-within:outline-2 focus-within:outline-maroon';
const IGPA_GRID3   = 'grid gap-6 sm:grid-cols-2 lg:grid-cols-3';

function igpa_eyebrow( $text, $class = '' ) {
	printf( '<span class="block text-xs font-semibold tracking-[0.12em] text-maroon uppercase %s">%s</span>', esc_attr( $class ), esc_html( $text ) );
}

function igpa_band_open( $tone = 'white', $id = '', $padding = 'py-14 md:py-20' ) {
	printf( '<section%s class="%s%s"><div class="wrap">', $id ? ' id="' . esc_attr( $id ) . '"' : '', esc_attr( $padding ), 'paper' === $tone ? ' bg-paper' : '' );
}

function igpa_band_close() {
	echo '</div></section>';
}

function igpa_arrow_link( $path, $text, $class = '' ) {
	printf( '<a href="%s" class="group/link inline-flex items-center gap-2 py-1 font-semibold text-maroon %s"><span class="title-line">%s</span>', esc_url( igpa_url( $path ) ), esc_attr( $class ), esc_html( $text ) );
	igpa_icon( 'arrow-right', 'size-4 shrink-0 transition-transform group-hover/link:translate-x-1' );
	echo '</a>';
}

function igpa_section_head( $title, $args = array() ) {
	echo '<div class="mb-10 flex flex-wrap items-end justify-between gap-4 border-t-2 border-maroon pt-5"><div class="max-w-2xl">';
	if ( ! empty( $args['eyebrow'] ) ) {
		igpa_eyebrow( $args['eyebrow'], 'mb-3' );
	}
	echo '<h2 class="text-[1.75rem] leading-tight font-bold md:text-4xl">' . esc_html( $title ) . '</h2>';
	if ( ! empty( $args['text'] ) ) {
		echo '<p class="mt-3 text-lg text-slate">' . esc_html( $args['text'] ) . '</p>';
	}
	echo '</div>';
	if ( ! empty( $args['href'] ) ) {
		igpa_arrow_link( $args['href'], $args['link'] );
	}
	echo '</div>';
}

/** args: title, eyebrow, lead, crumbs (array of array( label, path or null )), lang, extra (callable), media (callable). */
function igpa_page_hero( $args ) {
	$crumbs = $args['crumbs'];
	$items  = array();
	foreach ( array_merge( array( array( 'Home', '/' ) ), $crumbs ) as $i => $crumb ) {
		$item = array( '@type' => 'ListItem', 'position' => $i + 1, 'name' => $crumb[0] );
		if ( ! empty( $crumb[1] ) ) {
			$item['item'] = igpa_url( $crumb[1] );
		}
		$items[] = $item;
	}
	echo '<header class="border-b bg-paper">';
	igpa_json_ld( array( '@context' => 'https://schema.org', '@type' => 'BreadcrumbList', 'itemListElement' => $items ) );
	echo '<div class="wrap pt-6 pb-12 md:pb-16"><nav aria-label="breadcrumb" class="mb-10"><ol class="flex flex-wrap items-center gap-1.5 text-sm wrap-break-word text-muted-foreground">';
	printf( '<li class="inline-flex items-center gap-1"><a class="inline-block min-h-6 py-0.5 transition-colors hover:text-foreground" href="%s">Home</a></li>', esc_url( home_url( '/' ) ) );
	foreach ( $crumbs as $crumb ) {
		echo '<li role="presentation" aria-hidden="true">';
		igpa_icon( 'chevron-right', 'size-3.5' );
		echo '</li><li class="inline-flex items-center gap-1">';
		if ( ! empty( $crumb[1] ) ) {
			printf( '<a class="inline-block min-h-6 py-0.5 transition-colors hover:text-foreground" href="%s">%s</a>', esc_url( igpa_url( $crumb[1] ) ), esc_html( $crumb[0] ) );
		} else {
			printf( '<span aria-current="page" class="max-w-[18rem] truncate font-normal text-foreground">%s</span>', esc_html( $crumb[0] ) );
		}
		echo '</li>';
	}
	echo '</ol></nav>';
	if ( ! empty( $args['media'] ) ) {
		echo '<div class="grid items-center gap-12 md:grid-cols-[minmax(0,20rem)_1fr] lg:grid-cols-[minmax(0,24rem)_1fr] lg:gap-20">';
		$args['media']();
		echo '<div>';
	}
	if ( ! empty( $args['eyebrow'] ) ) {
		igpa_eyebrow( $args['eyebrow'], 'mb-4' );
	}
	printf( '<h1%s class="max-w-4xl text-[2.125rem] leading-[1.15] font-bold md:text-5xl">%s</h1>', igpa_lang( $args['title'] ), esc_html( $args['title'] ) );
	if ( ! empty( $args['lead'] ) ) {
		echo '<p class="mt-5 max-w-2xl text-lg text-slate md:text-xl">' . esc_html( $args['lead'] ) . '</p>';
	}
	if ( ! empty( $args['extra'] ) ) {
		$args['extra']();
	}
	if ( ! empty( $args['media'] ) ) {
		echo '</div></div>';
	}
	echo '</div></header>';
}

/** The heading of an ordinary page, taken from its title, excerpt and "Details" box. */
function igpa_page_header( $parents = array(), $extra = null ) {
	$post = get_queried_object();
	igpa_page_hero(
		array(
			'eyebrow' => igpa_meta( $post->ID, 'hero_eyebrow' ),
			'title'   => igpa_meta( $post->ID, 'hero_title', $post->post_title ),
			'lead'    => $post->post_excerpt,
			'crumbs'  => array_merge( $parents, array( array( $post->post_title, null ) ) ),
			'extra'   => $extra,
		)
	);
}

function igpa_cover( $type, $tone = 'maroon', $children = null, $title = '', $class = '' ) {
	$tones = array( 'maroon' => 'bg-maroon text-white', 'deep' => 'bg-night text-white', 'paper' => 'bg-paper text-ink' );
	printf( '<div class="relative flex aspect-video flex-col justify-between overflow-hidden p-5 %s %s">', esc_attr( $tones[ $tone ] ), esc_attr( $class ) );
	printf( '<span class="text-[0.6875rem] font-semibold tracking-[0.14em] uppercase opacity-85">%s</span>', esc_html( $type ) );
	if ( $title ) {
		printf( '<span%s aria-hidden="true" class="relative z-10 line-clamp-4 max-w-[85%%] font-serif text-lg leading-snug font-semibold">%s</span>', igpa_lang( $title ), esc_html( $title ) );
	}
	printf(
		'<img src="%s" alt="" width="160" height="190" loading="lazy" class="absolute -right-6 -bottom-8 w-32 transition-transform duration-500 group-hover:-translate-y-2 group-hover:scale-105 %s">',
		esc_url( igpa_asset( 'images/brand/emblem-white.png' ) ),
		'paper' === $tone ? 'opacity-[0.07] brightness-0' : 'opacity-15'
	);
	if ( $children ) {
		$children();
	}
	echo '</div>';
}

function igpa_card_body( $label_html, $title, $url, $meta ) {
	echo '<div class="flex flex-1 flex-col gap-2.5 border-b py-4"><span class="text-xs font-semibold tracking-[0.08em] text-maroon uppercase">';
	echo wp_kses_post( $label_html );
	printf( '</span><h3%s class="text-lg leading-snug font-semibold"><a href="%s" class="title-line group-hover:text-maroon after:absolute after:inset-0">%s</a></h3>', igpa_lang( $title ), esc_url( $url ), esc_html( $title ) );
	echo '<div class="mt-auto flex items-end justify-between gap-3 pt-2 text-sm text-slate"><span>' . esc_html( $meta ) . '</span>';
	igpa_icon( 'arrow-up-right', 'size-5 shrink-0 text-maroon transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5' );
	echo '</div></div>';
}

/** The image block shared by publication and project cards: tag, year or period, and the corner arrow. */
function igpa_card_tile( $post, $tag, $right, $featured = false ) {
	$sizes = $featured ? '(min-width: 1024px) 1200px, 100vw' : '(min-width: 1024px) 600px, (min-width: 640px) 50vw, 100vw';
	$zoom  = 'transition-transform duration-700 ease-out motion-safe:group-hover:scale-105';
	echo '<div class="relative aspect-[3/2] overflow-hidden bg-paper' . ( $featured ? ' sm:aspect-[21/9]' : '' ) . '">';
	if ( has_post_thumbnail( $post ) ) {
		echo get_the_post_thumbnail( $post, 'large', array( 'class' => "absolute inset-0 h-full w-full object-cover $zoom", 'alt' => '', 'sizes' => $sizes ) );
		echo '<div aria-hidden="true" class="absolute inset-0 bg-gradient-to-t from-night/40 via-transparent to-night/15"></div>';
	} else {
		igpa_cover( $tag, 'Commentary' === $tag ? 'paper' : 'maroon', null, $post->post_title, "absolute inset-0 aspect-auto $zoom" );
	}
	printf( '<span class="absolute top-5 left-5 bg-white px-4 py-1.5 text-xs font-semibold text-maroon">%s</span>', esc_html( $tag ) );
	printf( '<span class="absolute top-5 right-5 bg-night/70 px-3.5 py-1.5 text-xs font-semibold text-white backdrop-blur-md">%s</span>', esc_html( $right ) );
	echo '<span aria-hidden="true" class="absolute right-5 bottom-5 grid size-14 place-items-center bg-white text-maroon transition-all duration-300 group-hover:bg-maroon group-hover:text-white motion-safe:group-hover:-translate-y-1">';
	igpa_icon( 'arrow-up-right', 'size-6 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5' );
	echo '</span></div>';
}

function igpa_tile_card( $post, $tag, $right, $sub, $featured = false ) {
	echo '<article class="group relative flex flex-col gap-5 focus-within:outline-2 focus-within:outline-maroon' . ( $featured ? ' sm:col-span-2' : '' ) . '">';
	igpa_card_tile( $post, $tag, $right, $featured );
	printf(
		'<div class="px-1"><h3%s class="leading-snug font-semibold text-balance %s"><a href="%s" class="title-line after:absolute after:inset-0 group-hover:text-maroon">%s</a></h3><p class="mt-2 text-slate">%s</p></div></article>',
		igpa_lang( $post->post_title ),
		$featured ? 'text-2xl lg:text-3xl' : 'text-xl lg:text-2xl',
		esc_url( get_permalink( $post ) ),
		esc_html( $post->post_title ),
		esc_html( $sub )
	);
}

function igpa_publication_card( $post ) {
	$type = igpa_type_label( $post );
	igpa_tile_card( $post, $type, get_the_date( 'Y', $post ), implode( ' · ', array_filter( array( igpa_author_names( $post->ID ), igpa_short_area( $post->ID ) ) ) ) );
}

function igpa_project_card( $post, $featured = false ) {
	igpa_tile_card( $post, 'Project', igpa_meta( $post->ID, 'period' ), implode( ' · ', array_filter( array( igpa_meta( $post->ID, 'client' ), igpa_short_area( $post->ID ) ) ) ), $featured );
}
function igpa_media_card( $post ) {
	$episode = 'igpa_episode' === $post->post_type;
	echo '<article class="' . esc_attr( IGPA_CARD ) . '">';
	igpa_cover(
		$episode ? 'Podcast · Episode ' . igpa_meta( $post->ID, 'number' ) : 'Video',
		$episode ? 'maroon' : 'deep',
		function () {
			echo '<span class="absolute right-4 bottom-4 z-10 grid size-12 place-items-center rounded-full bg-white text-maroon transition-transform group-hover:scale-110">';
			igpa_icon( 'play', 'ml-0.5 size-5 fill-current' );
			echo '</span>';
		}
	);
	$label = igpa_meta( $post->ID, 'sample' ) ? '<span class="' . IGPA_BADGE . ' border-transparent bg-ochre text-ink">Sample</span>' : ( $episode ? 'Podcast' : 'Video' );
	igpa_card_body( $label, $post->post_title, get_permalink( $post ), $episode ? 'How Nepal Decides · 35 min' : igpa_meta( $post->ID, 'series' ) );
	echo '</article>';
}

/** Episodes or videos, leaving out samples when they are switched off. */
function igpa_media( $type ) {
	$orderby = array( 'menu_order' => 'ASC', 'date' => 'DESC' );
	return array_values( array_filter( igpa_posts( $type, array( 'orderby' => $orderby ) ), fn( $p ) => igpa_show_samples() || ! igpa_meta( $p->ID, 'sample' ) ) );
}

function igpa_media_grid( $type ) {
	$items = igpa_media( $type );
	if ( ! $items ) {
		printf( '<p class="text-lg text-slate">The first recordings are on their way. <a href="%s" class="font-semibold text-maroon underline">Subscribe to hear when they are out.</a></p>', esc_url( igpa_url( '/subscribe' ) ) );
		return;
	}
	echo '<div class="' . esc_attr( IGPA_GRID3 ) . '">';
	array_map( 'igpa_media_card', $items );
	echo '</div>';
}

function igpa_grid( $posts, $card, $class = IGPA_GRID3 ) {
	echo '<div class="' . esc_attr( $class ) . '">';
	foreach ( $posts as $post ) {
		$card( $post );
	}
	echo '</div>';
}

function igpa_avatar( $person, $class = '', $size = 'medium' ) {
	printf( '<span aria-hidden="true" class="relative grid place-items-center overflow-hidden bg-paper font-serif font-semibold text-maroon %s">', esc_attr( $class ) );
	if ( has_post_thumbnail( $person ) ) {
		echo get_the_post_thumbnail( $person, $size, array( 'class' => 'absolute inset-0 h-full w-full object-cover', 'alt' => '' ) );
	} else {
		echo esc_html( igpa_meta( $person->ID, 'initials' ) );
	}
	echo '</span>';
}

function igpa_person_card( $person, $role = '' ) {
	printf( '<a href="%s" class="group block">', esc_url( get_permalink( $person ) ) );
	echo '<div class="transition-all duration-300 ease-out group-hover:shadow-portrait motion-safe:group-hover:-translate-y-1 motion-safe:group-focus-visible:-translate-y-1">';
	igpa_avatar( $person, 'aspect-[4/5] text-4xl transition-colors duration-300 group-hover:bg-maroon group-hover:text-white' );
	echo '</div>';
	printf( '<span class="mt-3 block font-semibold group-hover:text-maroon"><span class="title-line">%s</span></span>', esc_html( $person->post_title ) );
	echo '<span class="flex items-center justify-between gap-2 text-sm text-slate"><span>' . esc_html( $role ? $role : igpa_meta( $person->ID, 'role' ) ) . '</span>';
	igpa_icon( 'arrow-up-right', 'size-4 shrink-0 text-maroon opacity-0 transition-all duration-300 motion-safe:-translate-x-1 group-hover:opacity-100 group-focus-visible:opacity-100 motion-safe:group-hover:translate-x-0 motion-safe:group-focus-visible:translate-x-0' );
	echo '</span></a>';
}
function igpa_focus_tiles( $cards = false ) {
	printf( '<ul class="grid sm:grid-cols-2 lg:grid-cols-3 %s">', $cards ? 'gap-6' : 'gap-x-8' );
	foreach ( igpa_posts( 'igpa_area', array( 'orderby' => 'menu_order', 'order' => 'ASC' ) ) as $area ) {
		$item = $cards ? 'rounded-2xl border bg-card transition duration-300 hover:border-maroon/40 hover:shadow-xl hover:shadow-maroon/10 motion-safe:hover:-translate-y-1' : 'border-t border-ink/15';
		printf( '<li class="%s"><a href="%s" class="group flex h-full gap-4 %s">', esc_attr( $item ), esc_url( get_permalink( $area ) ), $cards ? 'p-6' : 'py-7' );
		igpa_icon( igpa_meta( $area->ID, 'icon', 'landmark' ), 'mt-1 size-6 shrink-0 text-maroon' );
		printf( '<span><h3 class="text-xl leading-snug font-semibold group-hover:text-maroon"><span class="title-line">%s</span></h3><p class="mt-2 text-slate">%s</p></span></a></li>', esc_html( $area->post_title ), esc_html( $area->post_excerpt ) );
	}
	echo '</ul>';
}

/** A partner's logo, shipped with the theme. */
function igpa_partner_logo( $partner, $alt, $class ) {
	printf( '<img src="%s" alt="%s" width="400" height="200" class="%s">', esc_url( igpa_asset( 'images' . $partner[3] ) ), esc_attr( $alt ), esc_attr( $class ) );
}

/** Partner logos in one slowly moving row. With reduced motion on, they wrap and stay still. */
function igpa_logo_slider() {
	echo '<div class="overflow-hidden bg-white motion-safe:[mask-image:linear-gradient(to_right,transparent,black_12%,black_88%,transparent)]"><div class="logo-track flex w-max motion-reduce:w-full">';
	// The second copy makes the loop seamless; screen readers skip it.
	foreach ( array( 0, 1 ) as $copy ) {
		printf( '<ul%s class="%s">', $copy ? ' aria-hidden="true"' : '', $copy ? 'flex motion-reduce:hidden' : 'flex motion-reduce:flex-wrap motion-reduce:justify-center' );
		foreach ( igpa_data( 'partners' ) as $partner ) {
			echo '<li class="grid min-h-36 w-60 shrink-0 place-items-center p-3 text-center text-base font-semibold text-slate">';
			if ( ! empty( $partner[3] ) ) {
				igpa_partner_logo( $partner, $partner[0], 'h-auto w-full' );
			} else {
				echo esc_html( $partner[0] );
			}
			echo '</li>';
		}
		echo '</ul>';
	}
	echo '</div></div>';
}

function igpa_flagship() {
	get_template_part( 'template-parts/flagship' );
}

function igpa_newsletter() {
	get_template_part( 'template-parts/newsletter' );
}

/** The box used in article sidebars. */
function igpa_side_heading( $text, $class = 'mb-2' ) {
	printf( '<h2 class="%s font-sans text-xs font-semibold tracking-[0.12em] text-slate uppercase">%s</h2>', esc_attr( $class ), esc_html( $text ) );
}

function igpa_area_box( $area, $topics = array() ) {
	if ( ! $area ) {
		return;
	}
	echo '<div class="rounded-2xl border p-5">';
	igpa_side_heading( 'Focus area' );
	printf( '<a href="%s" class="font-semibold text-maroon hover:underline">%s</a>', esc_url( get_permalink( $area ) ), esc_html( $area->post_title ) );
	if ( $topics ) {
		echo '<div class="mt-4 flex flex-wrap gap-2">';
		foreach ( $topics as $topic ) {
			echo '<span class="' . esc_attr( IGPA_BADGE ) . ' border-border text-foreground">' . esc_html( $topic ) . '</span>';
		}
		echo '</div>';
	}
	echo '</div>';
}

function igpa_copy_button( $text, $label ) {
	printf( '<button type="button" data-copy="%s" class="%s %s h-9 gap-1.5 rounded-full px-3.5">', esc_attr( $text ), esc_attr( IGPA_BUTTON ), esc_attr( IGPA_OUTLINE ) );
	echo '<span data-copy-icon>';
	igpa_icon( 'copy', 'size-4' );
	echo '</span><span data-check-icon hidden>';
	igpa_icon( 'check', 'size-4' );
	printf( '</span><span aria-live="polite" data-copy-label>%s</span></button>', esc_html( $label ) );
}

function igpa_share_bar( $title, $class = 'rounded-2xl border' ) {
	$url   = get_permalink();
	$u     = rawurlencode( $url );
	$t     = rawurlencode( $title );
	$links = array(
		'LinkedIn' => "https://www.linkedin.com/sharing/share-offsite/?url=$u",
		'X'        => "https://twitter.com/intent/tweet?url=$u&text=$t",
		'Facebook' => "https://www.facebook.com/sharer/sharer.php?u=$u",
		'WhatsApp' => "https://wa.me/?text=$t%20$u",
		'Email'    => "mailto:?subject=$t&body=$u",
	);
	echo '<div class="' . esc_attr( $class ) . ' p-5">';
	igpa_side_heading( 'Share', 'mb-3' );
	echo '<div class="flex flex-wrap gap-2">';
	igpa_copy_button( $url, 'Copy link' );
	foreach ( $links as $label => $href ) {
		printf( '<a href="%s" target="_blank" rel="noreferrer" class="%s %s h-9 rounded-full px-3.5">%s</a>', esc_url( $href ), esc_attr( IGPA_BUTTON ), esc_attr( IGPA_OUTLINE ), esc_html( $label ) );
	}
	echo '</div></div>';
}

/** A menu location as sections with children; falls back to the menu shipped with the theme. */
function igpa_menu( $location ) {
	$locations = get_nav_menu_locations();
	$items     = ! empty( $locations[ $location ] ) ? wp_get_nav_menu_items( $locations[ $location ] ) : array();
	$tree      = array();
	foreach ( $items ? $items : array() as $item ) {
		if ( ! (int) $item->menu_item_parent && igpa_is_shown( $item->url ) ) {
			$tree[ $item->ID ] = array(
				'label'    => $item->title,
				'ne'       => $item->attr_title ? $item->attr_title : $item->title,
				'url'      => $item->url,
				'blurb'    => $item->description,
				'children' => array(),
			);
		}
	}
	foreach ( $items ? $items : array() as $item ) {
		if ( isset( $tree[ (int) $item->menu_item_parent ] ) && igpa_is_shown( $item->url ) ) {
			$tree[ (int) $item->menu_item_parent ]['children'][] = array( $item->title, $item->url, $item->description );
		}
	}
	return array_values( $tree );
}

/** Whether the visitor is inside this menu section. */
function igpa_menu_active( $section ) {
	$here  = trailingslashit( (string) wp_parse_url( $_SERVER['REQUEST_URI'] ?? '/', PHP_URL_PATH ) );
	$links = array_merge( array( $section['url'] ), array_column( $section['children'], 1 ) );
	foreach ( $links as $link ) {
		$path = trailingslashit( (string) wp_parse_url( $link, PHP_URL_PATH ) );
		if ( $path !== trailingslashit( (string) wp_parse_url( home_url( '/' ), PHP_URL_PATH ) ) && str_starts_with( $here, $path ) ) {
			return true;
		}
	}
	return false;
}
