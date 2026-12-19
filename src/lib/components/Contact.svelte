<script lang="ts">
  import { profile } from '#lib/data/portfolio.ts';
  import { reveal } from '#lib/actions/reveal.ts';
</script>

<section id="contact" class="section contact" aria-labelledby="contact-title" use:reveal>
  <p class="eyebrow">Get in touch</p>
  <h2 id="contact-title">Let's build something.</h2>
  <p class="intro">Open to opportunities, collaborations and good technical conversations.</p>

  <div class="contact-list">
    <a href={`mailto:${profile.email}`}>
      <span class="icon" aria-hidden="true">✉</span>
      <span>{profile.email}</span>
    </a>
    <a href={profile.phoneHref}>
      <span class="icon" aria-hidden="true">☎</span>
      <span>{profile.phoneLabel}</span>
    </a>
    <a href={profile.linkedin} target="_blank" rel="noopener noreferrer">
      <span class="icon" aria-hidden="true">in</span>
      <span>LinkedIn <span class="todo">TODO: replace placeholder URL</span></span>
      <span class="sr-only"> (opens in new tab)</span>
    </a>
  </div>

  <div class="profiles">
    <span class="label">GitHub</span>
    {#each profile.github as url (url)}
      <a href={url} target="_blank" rel="noopener noreferrer">
        {url.replace('https://github.com/', '')} <span aria-hidden="true">↗</span>
        <span class="sr-only"> (opens in new tab)</span>
      </a>
    {/each}
  </div>
</section>

<style>
  .contact {
    text-align: center;
  }

  .intro {
    margin: 16px auto 0;
    color: var(--text-muted);
    max-width: 52ch;
  }

  .contact-list {
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    gap: 12px;
    margin-top: 40px;
  }

  .contact-list a {
    display: inline-flex;
    align-items: center;
    gap: 10px;
    border: 1px solid var(--border);
    border-radius: 999px;
    background: var(--bg-elevated);
    padding: 10px 18px;
    font-size: 0.9375rem;
    text-decoration: none;
    transition: border-color 160ms ease, transform 160ms ease;
  }

  .contact-list a:hover {
    border-color: var(--accent);
    transform: translateY(-2px);
  }

  .icon {
    color: var(--accent);
    font-family: var(--font-mono);
    font-size: 0.8125rem;
  }

  .todo {
    color: #fbbf24;
    font-family: var(--font-mono);
    font-size: 0.7rem;
  }

  .profiles {
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    align-items: center;
    gap: 12px 20px;
    margin-top: 32px;
  }

  .label {
    color: var(--text-muted);
    font-family: var(--font-mono);
    font-size: 0.75rem;
    letter-spacing: 0.14em;
    text-transform: uppercase;
  }

  .profiles a {
    color: var(--accent);
    font-size: 0.875rem;
    text-decoration: none;
  }

  .profiles a:hover {
    text-decoration: underline;
  }
</style>
