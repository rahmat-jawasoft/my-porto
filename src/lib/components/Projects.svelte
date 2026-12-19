<script lang="ts">
  import { projects } from '#lib/data/portfolio.ts';
  import { reveal } from '#lib/actions/reveal.ts';
  import ProjectCard from './ProjectCard.svelte';
</script>

<section id="projects" class="section" aria-labelledby="projects-title" use:reveal>
  <p class="eyebrow">Selected work</p>
  <h2 id="projects-title" class="section-title">Projects</h2>
  <p class="caption">A mix of production work, client apps and experiments.</p>

  <div class="grid">
    {#each projects as project (project.repo)}
      <ProjectCard {project} />
    {/each}
  </div>
</section>

<style>
  .section-title {
    margin-top: 12px;
  }

  .caption {
    margin-top: 12px;
    color: var(--text-muted);
  }

  .grid {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 24px;
    margin-top: 40px;
  }

  @media (max-width: 1023px) {
    .grid {
      grid-template-columns: repeat(2, minmax(0, 1fr));
    }
  }

  @media (max-width: 639px) {
    .grid {
      grid-template-columns: 1fr;
    }
  }
</style>
