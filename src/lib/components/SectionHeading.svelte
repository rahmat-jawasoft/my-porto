<script lang="ts">
	let {
		eyebrow,
		title,
		description = ''
	}: { eyebrow: string; title: string; description?: string } = $props();
</script>

<div class="mb-10 max-w-2xl md:mb-14">
	<p class="eyebrow mb-3">{eyebrow}</p>
	<h2 class="text-3xl font-semibold tracking-tight sm:text-4xl">{title}</h2>
	{#if description}
		<p class="mt-4 text-base leading-relaxed text-muted">{description}</p>
	{/if}
</div>
