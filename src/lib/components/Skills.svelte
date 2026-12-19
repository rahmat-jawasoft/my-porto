<script lang="ts">
	import { skillGroups } from '#lib/data/skills';
	import { reveal } from '#lib/actions/reveal';
	import SectionHeading from './SectionHeading.svelte';
</script>

<section id="skills" class="section border-b border-line">
	<div class="container-page">
		<div use:reveal>
			<SectionHeading
				eyebrow="02 / Toolkit"
				title="Skills & technologies"
				description="The tools I reach for most often, grouped by where they usually show up in a project."
			/>
		</div>

		<div class="grid gap-5 md:grid-cols-3">
			{#each skillGroups as group (group.id)}
				<div use:reveal class="rounded-xl border border-line bg-surface p-6">
					<h3 class="mb-5 flex items-center gap-2 text-sm font-semibold">
						<span class="h-1.5 w-1.5 rounded-full bg-accent"></span>
						{group.title}
					</h3>
					<ul class="flex flex-wrap gap-2">
						{#each group.items as item (item)}
							<li
								class="rounded-md border border-line bg-page px-2.5 py-1.5 font-mono text-xs text-muted"
							>
								{item}
							</li>
						{/each}
					</ul>
				</div>
			{/each}
		</div>
	</div>
</section>
