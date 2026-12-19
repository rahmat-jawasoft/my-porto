<script lang="ts">
	import './layout.css';
	import favicon from '#lib/assets/favicon.svg';
	import Navbar from '#lib/components/Navbar.svelte';
	import { site } from '#lib/data/site';
	import type { LayoutProps } from './$types';

	let { children }: LayoutProps = $props();

	const year = new Date().getFullYear();
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
	<title>{site.name} — {site.role}</title>
	<meta name="description" content={site.summary} />
</svelte:head>

<Navbar />

<main>
	{@render children()}
</main>

<footer class="border-t border-line py-8">
	<div
		class="container-page flex flex-col gap-2 text-sm text-muted sm:flex-row sm:items-center sm:justify-between"
	>
		<p>© {year} {site.name}</p>
		<p class="font-mono text-xs">Built with SvelteKit · {site.location}</p>
	</div>
</footer>
