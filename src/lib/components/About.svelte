<script lang="ts">
	import { site } from '#lib/data/site';
	import { reveal } from '#lib/actions/reveal';
	import SectionHeading from './SectionHeading.svelte';
</script>

<section id="about" class="section border-b border-line">
	<div class="container-page">
		<div use:reveal>
			<SectionHeading
				eyebrow="01 / About"
				title="A bit about me"
				description="I build web products with a bias for clarity — simple architecture, readable code and interfaces that respect the people using them."
			/>
		</div>

		<div class="grid gap-10 md:grid-cols-[1fr_1fr] md:gap-16">
			<div use:reveal class="space-y-4 leading-relaxed text-muted">
				<p>
					I'm a software engineer based in Jakarta with experience across early-stage products and
					enterprise systems — from creator payment platforms and palm-oil supply-chain dashboards
					to offline-first point-of-sale apps.
				</p>
				<p>
					Most of my work lives in the React ecosystem: React, Next.js, TypeScript, Tailwind and the
					data layer around them. I also enjoy backend work in Go and SQL, and I've been exploring
					Svelte for the kind of fast, lightweight sites where it shines.
				</p>
				<p>
					Outside of feature work, I've mentored students in database courses, written test plans
					and contributed to open source during Hacktoberfest.
				</p>
			</div>

			<div use:reveal class="grid grid-cols-2 gap-3 self-start">
				{#each site.stats as stat (stat.label)}
					<div class="rounded-xl border border-line bg-surface p-5">
						<p class="font-mono text-2xl font-semibold text-accent">{stat.value}</p>
						<p class="mt-2 text-sm text-muted">{stat.label}</p>
					</div>
				{/each}
			</div>
		</div>
	</div>
</section>
