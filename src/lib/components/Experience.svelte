<script lang="ts">
	import { experiences } from '#lib/data/experience';
	import { reveal } from '#lib/actions/reveal';
	import SectionHeading from './SectionHeading.svelte';
</script>

<section id="experience" class="section border-b border-line">
	<div class="container-page">
		<div use:reveal>
			<SectionHeading
				eyebrow="03 / Experience"
				title="Where I've worked"
				description="A short timeline of the teams and products I've been part of."
			/>
		</div>

		<ol class="relative border-l border-line pl-6 sm:pl-8">
			{#each experiences as job (job.id)}
				<li use:reveal class="relative pb-12 last:pb-0">
					<span
						class="absolute top-1.5 -left-[1.9rem] h-3 w-3 rounded-full border-2 border-page bg-accent sm:-left-[2.4rem]"
						aria-hidden="true"
					></span>
					<div class="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
						<h3 class="text-lg font-semibold tracking-tight">{job.role}</h3>
						<p class="font-mono text-xs text-muted">{job.period}</p>
					</div>
					<p class="mt-1 text-sm font-medium text-accent">
						{job.company}
						<span class="font-normal text-muted">· {job.location}</span>
					</p>
					<ul class="mt-5 space-y-2.5">
						{#each job.highlights as highlight (highlight)}
							<li class="flex gap-3 text-sm leading-relaxed text-muted">
								<span class="mt-2 h-1 w-1 shrink-0 rounded-full bg-muted"></span>
								<span>{highlight}</span>
							</li>
						{/each}
					</ul>
				</li>
			{/each}
		</ol>
	</div>
</section>
