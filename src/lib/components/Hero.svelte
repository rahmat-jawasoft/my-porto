<script lang="ts">
  import { profile } from '#lib/data/portfolio.ts';
</script>

<section class="hero hero-grid" aria-labelledby="hero-title">
  <div class="hero-glow" aria-hidden="true"></div>

  <div class="hero-inner">
    <p class="eyebrow hero-eyebrow">
      <span class="status-dot" aria-hidden="true"></span>
      Available for opportunities
    </p>

    <h1 id="hero-title">Hi, I'm <span class="accent">Rahmat.</span></h1>

    <p class="hero-role">{profile.role}</p>
    <p class="hero-meta">{profile.location}</p>

    <div class="hero-actions">
      <a class="btn btn-primary" href="#projects">View projects <span aria-hidden="true">→</span></a>
      <a class="btn btn-secondary" href={`mailto:${profile.email}`}>Email me</a>
    </div>

    <ul class="stats" aria-label="At a glance">
      {#each profile.stats as stat (stat)}
        <li>{stat}</li>
      {/each}
    </ul>
  </div>
</section>

<style>
  .hero {
    display: flex;
    align-items: center;
    min-height: calc(100vh - 72px);
    padding: 80px 0 96px;
  }

  .hero-inner {
    max-width: 760px;
  }

  .hero-eyebrow {
    display: flex;
    align-items: center;
    gap: 10px;
    margin-bottom: 24px;
  }

  .accent {
    color: var(--accent);
  }

  .hero-role {
    margin-top: 24px;
    font-size: clamp(1.125rem, 2.2vw, 1.5rem);
    color: var(--text);
  }

  .hero-meta {
    margin-top: 8px;
    color: var(--text-muted);
    font-size: 0.9375rem;
  }

  .hero-actions {
    display: flex;
    flex-wrap: wrap;
    gap: 12px;
    margin-top: 32px;
  }

  .stats {
    display: flex;
    flex-wrap: wrap;
    gap: 10px 20px;
    margin: 40px 0 0;
    padding: 0;
    list-style: none;
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 0.75rem;
  }

  .stats li + li::before {
    content: '·';
    margin-right: 20px;
    color: var(--accent);
  }

  @media (max-width: 639px) {
    .hero {
      min-height: auto;
      padding: 64px 0 80px;
    }

    .hero-actions .btn {
      width: 100%;
    }
  }
</style>
