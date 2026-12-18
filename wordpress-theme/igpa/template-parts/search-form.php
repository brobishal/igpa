<?php defined( 'ABSPATH' ) || exit; ?>
<form role="search" method="get" action="<?php echo esc_url( igpa_url( '/search' ) ); ?>" class="flex items-center gap-2 rounded-sm border bg-white p-1.5 pl-4 text-ink shadow-sm transition focus-within:border-maroon/40 focus-within:shadow-md">
	<?php igpa_icon( 'search', 'size-4 shrink-0 text-slate' ); ?>
	<input name="q" type="search" aria-label="Search" placeholder="Search publications, projects and people" class="h-9 min-w-0 flex-1 border-0 bg-transparent px-1 text-base outline-none placeholder:text-muted-foreground">
	<button type="submit" class="<?php echo esc_attr( IGPA_BUTTON . ' ' . IGPA_PRIMARY ); ?> h-9 rounded-sm px-5">Search</button>
</form>
