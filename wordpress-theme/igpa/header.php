<?php defined( 'ABSPATH' ) || exit; ?>
<!DOCTYPE html>
<html <?php language_attributes(); ?> class="antialiased">
<head>
<meta charset="<?php bloginfo( 'charset' ); ?>">
<meta name="viewport" content="width=device-width, initial-scale=1">
<?php wp_head(); ?>
</head>
<body <?php body_class( 'flex min-h-svh flex-col' ); ?>>
<?php wp_body_open(); ?>
<a href="#main" class="sr-only z-50 rounded-md bg-white px-4 py-2 focus:not-sr-only focus:fixed focus:top-3 focus:left-3">Skip to content</a>
<?php get_template_part( 'template-parts/site-header' ); ?>
<main id="main" class="flex-1">
