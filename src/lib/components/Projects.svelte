<script lang="ts">
  import { projects } from '#lib/data/portfolio.ts';
  import { reveal } from '#lib/actions/reveal.ts';
  import ProjectCard from './ProjectCard.svelte';
</script>

<section id="projects" class="section" aria-labelledby="projects-title">
  <div class="app-shell">
    <div class="section-head">
      <div>
        <p class="eyebrow">03 / Projects</p>
        <h2 id="projects-title">Selected{' '}<br />work</h2>
      </div>
      <p class="lead">A mix of production work, client apps and experiments.</p>
    </div>

    <div class="grid">
      {#each projects as project, index (project.repo)}
        <ProjectCard {project} acid={index % 2 === 1} />
      {/each}
    </div>
  </div>
</section>

<style>
  .section-head {
    display: grid;
    grid-template-columns: 1.1fr 0.9fr;
    align-items: end;
    gap: 32px;
  }

  .section-head h2 {
    margin-top: 12px;
  }

  .lead {
    max-width: 46ch;
    padding-bottom: 6px;
    color: var(--text-muted);
    font-size: 0.98rem;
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

  @media (max-width: 899px) {
    .section-head {
      grid-template-columns: 1fr;
      align-items: start;
      gap: 16px;
    }
  }

  @media (max-width: 639px) {
    .grid {
      grid-template-columns: 1fr;
    }
  }
</style>
