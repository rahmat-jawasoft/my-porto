<script lang="ts">
  import type { Project } from '#lib/data/portfolio.ts';
  import { reveal } from '#lib/actions/reveal.ts';

  let { project, acid = false }: { project: Project; acid?: boolean } = $props();
</script>

<article class="project-card card-hover" class:acid use:reveal>
  <div class="card-head">
    <span class="year">{project.year}</span>
    <span class="status">{project.demo ? 'Live' : 'Code'}</span>
  </div>

  <h3>{project.title}</h3>
  <p class="description">{project.description}</p>

  <div class="tags">
    {#each project.tags.slice(0, 5) as tag (tag)}
      <span class="pill">{tag}</span>
    {/each}
  </div>

  <div class="links">
    <a class="link-btn" href={project.repo} target="_blank" rel="noopener noreferrer">
      Code <span aria-hidden="true">→</span><span class="sr-only"> (opens in new tab)</span>
    </a>
    {#if project.demo}
      <a class="link-btn" href={project.demo} target="_blank" rel="noopener noreferrer">
        Live demo <span aria-hidden="true">→</span><span class="sr-only"> (opens in new tab)</span>
      </a>
    {/if}
  </div>
</article>

<style>
  .project-card {
    display: flex;
    flex-direction: column;
    min-height: 315px;
    background: var(--bg-elevated);
    padding: 22px 22px 24px;
  }

  .project-card.acid {
    background: var(--accent-2);
  }

  .card-head {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 10px;
    margin-bottom: 18px;
  }

  .year {
    font-family: var(--font-mono);
    font-size: 0.75rem;
    font-weight: 500;
    letter-spacing: 0.08em;
    color: var(--text-muted);
  }

  .status {
    border: 2px solid var(--border);
    background: var(--accent-2);
    padding: 2px 8px;
    font-family: var(--font-display);
    font-size: 0.72rem;
    font-weight: 700;
    letter-spacing: 0.06em;
    text-transform: uppercase;
  }

  .acid .status {
    background: var(--border);
    color: var(--accent-2);
  }

  .acid .year {
    color: var(--text);
  }

  h3 {
    font-size: 1.12rem;
    line-height: 1.15;
    overflow-wrap: anywhere;
  }

  .description {
    margin-top: 12px;
    color: var(--text);
    font-size: 0.9rem;
    line-height: 1.55;
  }

  .acid .description {
    color: #1f1d18;
  }

  .tags {
    display: flex;
    flex-wrap: wrap;
    gap: 6px;
    margin-top: 18px;
  }

  .project-card .pill {
    background: transparent;
    padding: 2px 7px;
  }

  .links {
    display: flex;
    flex-wrap: wrap;
    gap: 10px;
    margin-top: auto;
    padding-top: 18px;
    border-top: 2px solid var(--border);
    margin-top: 20px;
  }

  .link-btn {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    border: 2px solid var(--border);
    background: var(--bg);
    padding: 7px 11px;
    font-family: var(--font-display);
    font-size: 0.75rem;
    font-weight: 700;
    letter-spacing: 0.04em;
    text-transform: uppercase;
    text-decoration: none;
    box-shadow: 2px 2px 0 var(--border);
    transition: transform 120ms ease, box-shadow 120ms ease;
  }

  .link-btn:hover {
    transform: translate(-1px, -1px);
    box-shadow: 4px 4px 0 var(--border);
  }

  .link-btn:active {
    transform: translate(1px, 1px);
    box-shadow: 0 0 0 var(--border);
  }
</style>
