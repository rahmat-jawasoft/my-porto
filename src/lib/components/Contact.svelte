<script lang="ts">
	import { ArrowUpRight, Mail, MessageCircle } from 'lucide-svelte';
	import { site } from '#lib/data/site';
	import { reveal } from '#lib/actions/reveal';
	import SectionHeading from './SectionHeading.svelte';
</script>

<section id="contact" class="section">
	<div class="container-page">
		<div use:reveal>
			<SectionHeading
				eyebrow="05 / Contact"
				title="Let's build something"
				description="Have a project in mind, a question, or just want to say hello? My inbox is open."
			/>
		</div>

		<div use:reveal class="grid gap-5 md:grid-cols-[1.4fr_1fr]">
			<a
				href={`mailto:${site.email}`}
				class="group flex flex-col justify-between gap-8 rounded-2xl border border-line bg-surface p-7 transition-colors hover:border-accent sm:p-9"
			>
				<div>
					<p class="eyebrow">Email</p>
					<p class="mt-4 text-2xl font-semibold tracking-tight break-all sm:text-3xl">
						{site.email}
					</p>
					<p class="mt-3 text-sm text-muted">{site.availability} · {site.location}</p>
				</div>
				<span class="inline-flex items-center gap-2 text-sm font-medium text-accent">
					<Mail size={18} strokeWidth={1.8} /> Send an email
					<ArrowUpRight
						size={16}
						strokeWidth={2}
						class="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
					/>
				</span>
			</a>

			<div class="flex flex-col gap-3">
				<a
					href={site.whatsapp}
					target="_blank"
					rel="noreferrer"
					class="flex min-h-16 items-center justify-between gap-4 rounded-xl border border-line bg-surface px-5 transition-colors hover:border-accent"
				>
					<span class="inline-flex items-center gap-3 text-sm font-medium">
						<MessageCircle size={18} strokeWidth={1.8} class="text-accent" /> WhatsApp
					</span>
					<ArrowUpRight size={16} strokeWidth={2} class="text-muted" />
				</a>
				<a
					href={site.linkedin}
					target="_blank"
					rel="noreferrer"
					class="flex min-h-16 items-center justify-between gap-4 rounded-xl border border-line bg-surface px-5 transition-colors hover:border-accent"
				>
					<span class="text-sm font-medium">LinkedIn</span>
					<ArrowUpRight size={16} strokeWidth={2} class="text-muted" />
				</a>
				<a
					href={site.github}
					target="_blank"
					rel="noreferrer"
					class="flex min-h-16 items-center justify-between gap-4 rounded-xl border border-line bg-surface px-5 transition-colors hover:border-accent"
				>
					<span class="text-sm font-medium">GitHub</span>
					<ArrowUpRight size={16} strokeWidth={2} class="text-muted" />
				</a>
			</div>
		</div>
	</div>
</section>
