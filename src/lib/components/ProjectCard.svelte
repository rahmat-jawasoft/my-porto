<script lang="ts">
  import type { Project } from '#lib/data/portfolio.ts';
  import { reveal } from '#lib/actions/reveal.ts';

  let { project }: { project: Project } = $props();
</script>

<article class="project-card card-hover" use:reveal>
  <div class="card-top">
    <h3>{project.title}</h3>
    <span class="year">{project.year}</span>
  </div>

  <p class="description">{project.description}</p>

  <div class="tags">
    {#each project.tags.slice(0, 5) as tag (tag)}
      <span class="pill">{tag}</span>
    {/each}
  </div>

  <div class="links">
    <a href={project.repo} target="_blank" rel="noopener noreferrer">
      Code <span aria-hidden="true">↗</span><span class="sr-only"> (opens in new tab)</span>
    </a>
    {#if project.demo}
      <a href={project.demo} target="_blank" rel="noopener noreferrer">
        Live demo <span aria-hidden="true">↗</span><span class="sr-only"> (opens in new tab)</span>
      </a>
    {/if}
  </div>
</article>

<style>
  .project-card {
    display: flex;
    flex-direction: column;
    min-height: 280px;
    border: 1px solid var(--border);
    border-radius: 12px;
    background: var(--bg-elevated);
    padding: 24px;
  }

  .card-top {
    display: flex;
    align-items: baseline;
    justify-content: space-between;
    gap: 12px;
  }

  h3 {
    font-family: var(--font-mono);
    font-size: 1rem;
    color: var(--text);
    overflow-wrap: anywhere;
  }

  .year {
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 0.75rem;
  }

  .description {
    margin-top: 16px;
    color: var(--text-muted);
    font-size: 0.9375rem;
    line-height: 1.65;
  }

  .tags {
    display: flex;
    flex-wrap: wrap;
    gap: 6px;
    margin-top: 20px;
  }

  .links {
    display: flex;
    flex-wrap: wrap;
    gap: 18px;
    margin-top: auto;
    padding-top: 24px;
  }

  .links a {
    color: var(--accent);
    font-size: 0.875rem;
    font-weight: 600;
    text-decoration: none;
  }

  .links a:hover {
    text-decoration: underline;
  }
</style>
