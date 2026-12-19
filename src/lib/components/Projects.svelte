<script lang="ts">
	import { ArrowUpRight } from 'lucide-svelte';
	import { projects } from '#lib/data/projects';
	import { reveal } from '#lib/actions/reveal';
	import SectionHeading from './SectionHeading.svelte';
</script>

<section id="projects" class="section border-b border-line">
	<div class="container-page">
		<div use:reveal>
			<SectionHeading
				eyebrow="04 / Projects"
				title="Things I've built"
				description="A selection of products and experiments — from production apps to small, focused tools."
			/>
		</div>

		<div class="grid gap-5 md:grid-cols-2">
			{#each projects as project (project.id)}
				<article
					use:reveal
					class="flex flex-col overflow-hidden rounded-2xl border border-line bg-surface"
				>
					<div
						class={`bg-linear-to-br ${project.cover} flex h-28 items-center justify-center border-b border-line/60`}
					>
						<span class="font-mono text-4xl font-bold text-ink/70">{project.monogram}</span>
					</div>

					<div class="flex flex-1 flex-col p-6">
						<div class="flex items-start justify-between gap-3">
							<div>
								<h3 class="text-lg font-semibold tracking-tight">{project.title}</h3>
								<p class="mt-1 text-sm font-medium text-accent">{project.subtitle}</p>
							</div>
							<div class="flex shrink-0 items-center gap-2">
								{#if project.featured}
									<span
										class="rounded-full border border-accent/30 bg-accent-soft px-2 py-0.5 text-[11px] font-medium text-accent"
									>
										Featured
									</span>
								{/if}
								<span class="font-mono text-xs text-muted">{project.year}</span>
							</div>
						</div>

						<p class="mt-4 flex-1 text-sm leading-relaxed text-muted">{project.description}</p>

						<ul class="mt-5 flex flex-wrap gap-1.5">
							{#each project.tags as tag (tag)}
								<li
									class="rounded-md border border-line bg-page px-2 py-1 font-mono text-[11px] text-muted"
								>
									{tag}
								</li>
							{/each}
						</ul>

						<div class="mt-6 flex flex-wrap items-center gap-4 border-t border-line pt-4 text-sm">
							{#if project.demo}
								<a
									href={project.demo}
									target="_blank"
									rel="noreferrer"
									class="inline-flex items-center gap-1 font-medium text-accent hover:underline"
								>
									Live demo <ArrowUpRight size={15} strokeWidth={2} />
								</a>
							{/if}
							<a
								href={project.source}
								target="_blank"
								rel="noreferrer"
								class="inline-flex items-center gap-1 text-muted transition-colors hover:text-ink"
							>
								Source <ArrowUpRight size={15} strokeWidth={2} />
							</a>
						</div>
					</div>
				</article>
			{/each}
		</div>
	</div>
</section>
