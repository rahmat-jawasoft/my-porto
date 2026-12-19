<script lang="ts">
	import { ArrowDown, ArrowUpRight, Mail, MapPin, MessageCircle } from 'lucide-svelte';
	import { site } from '#lib/data/site';
	import { reveal } from '#lib/actions/reveal';
</script>

<section id="top" class="relative overflow-hidden border-b border-line">
	<div
		aria-hidden="true"
		class="pointer-events-none absolute -top-40 left-1/3 h-80 w-80 rounded-full bg-accent-soft blur-3xl"
	></div>

	<div
		class="container-page relative grid gap-12 py-20 md:grid-cols-[1.4fr_1fr] md:items-center md:py-28"
	>
		<div use:reveal>
			<div
				class="mb-6 inline-flex items-center gap-2 rounded-full border border-line bg-surface px-3 py-1.5"
			>
				<span class="h-2 w-2 rounded-full bg-emerald-500"></span>
				<span class="text-xs font-medium text-muted">{site.availability}</span>
			</div>

			<h1 class="text-4xl font-semibold tracking-tight sm:text-5xl lg:text-6xl">
				{site.name}
			</h1>

			<p class="mt-4 text-lg font-medium text-accent sm:text-xl">
				{site.role} · React &amp; Svelte
			</p>

			<p class="mt-6 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
				{site.summary}
			</p>

			<div class="mt-9 flex flex-wrap items-center gap-3">
				<a
					href="#projects"
					class="inline-flex items-center gap-2 rounded-lg bg-ink px-5 py-2.5 text-sm font-medium text-page transition-transform hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
				>
					Lihat Project
					<ArrowDown size={16} strokeWidth={2} />
				</a>
				<a
					href="#contact"
					class="inline-flex items-center gap-2 rounded-lg border border-line bg-surface px-5 py-2.5 text-sm font-medium text-ink transition-colors hover:border-accent hover:text-accent"
				>
					Hubungi Saya
					<ArrowUpRight size={16} strokeWidth={2} />
				</a>
			</div>

			<div class="mt-10 flex items-center gap-3">
				<a
					href={site.github}
					target="_blank"
					rel="noreferrer"
					aria-label="GitHub"
					class="text-muted transition-colors hover:text-accent"
				>
					<svg
						width="20"
						height="20"
						viewBox="0 0 24 24"
						fill="none"
						stroke="currentColor"
						stroke-width="1.7"
						stroke-linecap="round"
						stroke-linejoin="round"
						aria-hidden="true"
					>
						<path
							d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"
						/>
					</svg>
				</a>
				<a
					href={site.linkedin}
					target="_blank"
					rel="noreferrer"
					aria-label="LinkedIn"
					class="text-muted transition-colors hover:text-accent"
				>
					<svg
						width="20"
						height="20"
						viewBox="0 0 24 24"
						fill="none"
						stroke="currentColor"
						stroke-width="1.7"
						stroke-linecap="round"
						stroke-linejoin="round"
						aria-hidden="true"
					>
						<path
							d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"
						/><rect x="2" y="9" width="4" height="12" /><circle cx="4" cy="4" r="2" />
					</svg>
				</a>
				<a
					href={`mailto:${site.email}`}
					aria-label="Email"
					class="text-muted transition-colors hover:text-accent"
				>
					<Mail size={20} strokeWidth={1.7} />
				</a>
				<a
					href={site.whatsapp}
					target="_blank"
					rel="noreferrer"
					aria-label="WhatsApp"
					class="text-muted transition-colors hover:text-accent"
				>
					<MessageCircle size={20} strokeWidth={1.7} />
				</a>
				<span class="ml-1 h-4 w-px bg-line"></span>
				<span class="inline-flex items-center gap-1.5 text-xs text-muted">
					<MapPin size={14} strokeWidth={1.8} />
					{site.location}
				</span>
			</div>
		</div>

		<div use:reveal class="hidden md:block">
			<div class="rounded-2xl border border-line bg-surface p-6 shadow-sm">
				<div class="flex items-center gap-4 border-b border-line pb-5">
					<div
						class="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-accent-soft font-mono text-lg font-bold text-accent"
					>
						RA
					</div>
					<div>
						<p class="font-semibold">{site.name}</p>
						<p class="mt-0.5 font-mono text-xs text-muted">software engineer</p>
					</div>
				</div>
				<dl class="mt-5 space-y-4 text-sm">
					<div class="flex justify-between gap-4">
						<dt class="text-muted">Focus</dt>
						<dd class="text-right font-medium">Frontend &amp; web apps</dd>
					</div>
					<div class="flex justify-between gap-4">
						<dt class="text-muted">Experience</dt>
						<dd class="text-right font-medium">4+ years</dd>
					</div>
					<div class="flex justify-between gap-4">
						<dt class="text-muted">Based in</dt>
						<dd class="text-right font-medium">Jakarta, ID</dd>
					</div>
					<div class="flex justify-between gap-4">
						<dt class="text-muted">Status</dt>
						<dd class="text-right font-medium text-emerald-600 dark:text-emerald-400">Available</dd>
					</div>
				</dl>
				<div class="mt-6 flex flex-wrap gap-1.5 border-t border-line pt-5">
					{#each ['TypeScript', 'React', 'Next.js', 'Svelte', 'Go'] as tech (tech)}
						<span class="rounded-md bg-page px-2 py-1 font-mono text-[11px] text-muted">
							{tech}
						</span>
					{/each}
				</div>
			</div>
		</div>
	</div>
</section>
