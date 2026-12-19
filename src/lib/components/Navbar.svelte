<script lang="ts">
	import { onMount } from 'svelte';
	import { Menu, X } from 'lucide-svelte';
	import { navLinks, site } from '#lib/data/site';
	import ThemeToggle from './ThemeToggle.svelte';

	let open = $state(false);
	let scrolled = $state(false);

	onMount(() => {
		const onScroll = () => (scrolled = window.scrollY > 12);
		onScroll();
		window.addEventListener('scroll', onScroll, { passive: true });
		return () => window.removeEventListener('scroll', onScroll);
	});
</script>

<header
	class="sticky top-0 z-50 border-b border-line bg-page/80 backdrop-blur-xl transition-shadow duration-200"
	class:shadow-sm={scrolled}
>
	<div class="container-page flex h-16 items-center justify-between gap-4">
		<a href="#top" class="group flex items-center gap-2.5" onclick={() => (open = false)}>
			<span
				class="flex h-8 w-8 items-center justify-center rounded-lg bg-ink text-sm font-bold text-page transition-transform group-hover:-rotate-6"
			>
				RA
			</span>
			<span class="hidden text-sm font-semibold tracking-tight sm:block">{site.shortName}</span>
		</a>

		<nav class="hidden items-center gap-1 md:flex" aria-label="Main navigation">
			{#each navLinks as link (link.href)}
				<a
					href={link.href}
					class="rounded-lg px-3 py-2 text-sm text-muted transition-colors hover:bg-surface hover:text-ink"
				>
					{link.label}
				</a>
			{/each}
		</nav>

		<div class="flex items-center gap-2">
			<ThemeToggle />
			<button
				type="button"
				onclick={() => (open = !open)}
				aria-label={open ? 'Close menu' : 'Open menu'}
				aria-expanded={open}
				class="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-line bg-surface text-ink md:hidden"
			>
				{#if open}
					<X size={18} strokeWidth={1.8} />
				{:else}
					<Menu size={18} strokeWidth={1.8} />
				{/if}
			</button>
		</div>
	</div>

	{#if open}
		<nav class="border-t border-line bg-page md:hidden" aria-label="Mobile navigation">
			<div class="container-page flex flex-col py-3">
				{#each navLinks as link (link.href)}
					<a
						href={link.href}
						onclick={() => (open = false)}
						class="rounded-lg px-3 py-2.5 text-sm text-muted hover:bg-surface hover:text-ink"
					>
						{link.label}
					</a>
				{/each}
			</div>
		</nav>
	{/if}
</header>
