<script lang="ts">
  import { profile } from '#lib/data/portfolio.ts';
</script>

<section class="hero hero-grid" aria-labelledby="hero-title">
  <div class="app-shell hero-layout">
    <div class="hero-main">
      <p class="hero-badge">
        <span class="status-dot" aria-hidden="true"></span>
        Available for opportunities
      </p>

      <h1 id="hero-title">
        <span class="hero-solid">Hi, I'm</span>
        <span class="accent-bar" aria-hidden="true"></span>
        <span class="hero-outline outline-ink">Rahmat.</span>
      </h1>

      <p class="hero-role">{profile.role}</p>
      <p class="hero-meta">
        {profile.location}. I build React and Next.js products — from micro-frontends and data-heavy
        dashboards to offline-first apps.
      </p>

      <div class="hero-actions">
        <a class="btn btn-primary" href="#projects">View projects <span aria-hidden="true">→</span></a>
        <a class="btn btn-secondary" href={`mailto:${profile.email}`}>Email me</a>
        <a class="btn btn-secondary" href={profile.cvUrl} download>Download CV</a>
      </div>
    </div>

    <aside class="hero-side" aria-label="At a glance">
      <ul class="stat-list">
        {#each profile.statItems as item (item.label)}
          <li>
            <span class="stat-value">{item.value}</span>
            <span class="stat-label">{item.label}</span>
          </li>
        {/each}
      </ul>

      <div class="hero-note">
        <span class="note-icon" aria-hidden="true">∞</span>
        <div>
          <p class="note-title">Open to work</p>
          <p class="note-text">
            Based in Jakarta. Open to onsite, remote and relocation opportunities.
          </p>
        </div>
      </div>
    </aside>
  </div>
</section>

<style>
  .hero {
    border-bottom: 3px solid var(--border);
  }

  .hero-layout {
    display: grid;
    grid-template-columns: 1.32fr 1fr;
    gap: 0;
    padding-right: 24px;
  }

  .hero-main {
    align-self: center;
    padding: 88px 48px 96px 0;
  }

  .hero-badge {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    margin-bottom: 28px;
    border: 2px solid var(--border);
    background: var(--accent-2);
    padding: 6px 12px;
    font-family: var(--font-mono);
    font-size: 0.72rem;
    font-weight: 600;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    color: var(--text);
  }

  .hero-solid,
  .hero-outline {
    display: block;
  }

  .accent-bar {
    display: block;
    width: 56px;
    height: 12px;
    margin: 18px 0 12px;
    background: var(--accent);
  }

  .hero-role {
    margin-top: 32px;
    font-family: var(--font-display);
    font-size: clamp(1.05rem, 1.8vw, 1.35rem);
    font-weight: 600;
    color: var(--text);
  }

  .hero-meta {
    margin-top: 12px;
    max-width: 54ch;
    color: var(--text-muted);
    font-size: 0.95rem;
  }

  .hero-actions {
    display: flex;
    flex-wrap: wrap;
    gap: 16px;
    margin-top: 32px;
  }

  .hero-side {
    display: flex;
    flex-direction: column;
    justify-content: center;
    margin-right: -24px;
    border-left: 3px solid var(--border);
    padding-left: 40px;
  }

  .stat-list {
    margin: 0;
    padding: 0;
    list-style: none;
  }

  .stat-list li {
    display: flex;
    align-items: baseline;
    justify-content: space-between;
    gap: 16px;
    padding: 22px 0;
    border-bottom: 3px solid var(--border);
  }

  .stat-value {
    font-family: var(--font-display);
    font-size: clamp(2rem, 3.4vw, 3rem);
    font-weight: 700;
    line-height: 1;
    letter-spacing: -0.03em;
  }

  .stat-label {
    max-width: 96px;
    font-family: var(--font-mono);
    font-size: 0.68rem;
    font-weight: 500;
    letter-spacing: 0.12em;
    line-height: 1.5;
    text-transform: uppercase;
    text-align: right;
    color: var(--text-muted);
  }

  .hero-note {
    display: flex;
    gap: 12px;
    background: var(--border);
    color: var(--bg);
    padding: 24px 20px;
    margin-right: -24px;
  }

  .note-icon {
    color: var(--accent-2);
    font-family: var(--font-display);
    font-size: 1.6rem;
    line-height: 1;
  }

  .note-title {
    font-family: var(--font-display);
    font-size: 0.85rem;
    font-weight: 700;
    letter-spacing: 0.06em;
    text-transform: uppercase;
    color: var(--accent-2);
  }

  .note-text {
    margin-top: 4px;
    font-size: 0.85rem;
    color: #e8e4d9;
  }

  @media (max-width: 899px) {
    .hero-layout {
      grid-template-columns: 1fr;
      padding-right: 24px;
    }

    .hero-main {
      padding: 56px 0 48px;
    }

    .hero-side {
      margin-right: 0;
      border-left: 0;
      border-top: 3px solid var(--border);
      padding-left: 0;
    }

    .hero-note {
      margin-right: 0;
    }
  }

  @media (max-width: 519px) {
    .hero-actions .btn {
      width: 100%;
    }
  }
</style>
