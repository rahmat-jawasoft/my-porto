<script lang="ts">
  import { profile } from '#lib/data/portfolio.ts';
  import { reveal } from '#lib/actions/reveal.ts';
</script>

<section id="contact" class="contact" aria-labelledby="contact-title" use:reveal>
  <div class="app-shell">
    <p class="eyebrow">04 / Contact</p>
    <h2 id="contact-title" class="contact-title">
      <span class="solid">Let's build</span>
      <span class="outline-bone">something.</span>
    </h2>
    <p class="intro">
      Open to opportunities, collaborations and good technical conversations. Based in Jakarta,
      Indonesia — open to onsite, remote and relocation.
    </p>

    <div class="contact-actions">
      <a class="btn btn-cta" href={`mailto:${profile.email}`}>Email me <span aria-hidden="true">→</span></a>
      <a class="btn btn-ghost" href={profile.phoneHref}>Call / WhatsApp</a>
    </div>

    <div class="contact-grid">
      <a class="contact-item" href={`mailto:${profile.email}`}>
        <span class="item-label">Email</span>
        <span class="item-value">{profile.email}</span>
        <span class="arrow" aria-hidden="true">↗</span>
      </a>
      <a class="contact-item" href={profile.phoneHref}>
        <span class="item-label">Phone</span>
        <span class="item-value">{profile.phoneLabel}</span>
        <span class="arrow" aria-hidden="true">↗</span>
      </a>
      <div class="contact-item static">
        <span class="item-label">Location</span>
        <span class="item-value">Jakarta, Indonesia</span>
      </div>
      <a class="contact-item" href={profile.linkedin} target="_blank" rel="noopener noreferrer">
        <span class="item-label">LinkedIn</span>
        <span class="item-value">
          linkedin.com/in/… <span class="todo">TODO url</span>
        </span>
        <span class="arrow" aria-hidden="true">↗</span>
        <span class="sr-only"> (opens in new tab)</span>
      </a>
      {#each profile.github as url (url)}
        <a class="contact-item" href={url} target="_blank" rel="noopener noreferrer">
          <span class="item-label">GitHub</span>
          <span class="item-value">{url.replace('https://github.com/', '')}</span>
          <span class="arrow" aria-hidden="true">↗</span>
          <span class="sr-only"> (opens in new tab)</span>
        </a>
      {/each}
    </div>
  </div>
</section>

<style>
  .contact {
    background: var(--border);
    color: var(--bg);
    padding: 96px 0;
  }

  .eyebrow {
    color: var(--accent-2);
  }

  .contact-title {
    margin-top: 16px;
    font-size: clamp(2.75rem, 7.5vw, 6rem);
    line-height: 0.9;
    color: var(--bg);
  }

  .contact-title span {
    display: block;
  }

  .intro {
    margin-top: 24px;
    max-width: 54ch;
    color: #d8d2c4;
    font-size: 1rem;
  }

  .contact-actions {
    display: flex;
    flex-wrap: wrap;
    gap: 16px;
    margin-top: 32px;
  }

  .btn-cta {
    border-color: var(--bg);
    background: var(--accent-2);
    color: var(--border);
    box-shadow: 4px 4px 0 var(--bg);
  }

  .btn-cta:hover {
    box-shadow: 6px 6px 0 var(--bg);
  }

  .btn-ghost {
    border-color: var(--bg);
    background: transparent;
    color: var(--bg);
    box-shadow: 4px 4px 0 var(--accent);
  }

  .btn-ghost:hover {
    background: var(--bg);
    color: var(--border);
    box-shadow: 6px 6px 0 var(--accent-2);
  }

  .contact-grid {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    margin-top: 56px;
    border: 2px solid var(--bg);
  }

  .contact-item {
    display: flex;
    align-items: center;
    gap: 16px;
    padding: 16px 20px;
    border-right: 2px solid var(--bg);
    border-bottom: 2px solid var(--bg);
    color: var(--bg);
    text-decoration: none;
    transition: background-color 120ms ease, color 120ms ease;
  }

  .contact-item:nth-child(2n) {
    border-right: 0;
  }

  .contact-item:nth-last-child(-n + 2) {
    border-bottom: 0;
  }

  .contact-item:not(.static):hover {
    background: var(--accent-2);
    color: var(--border);
  }

  .item-label {
    flex: 0 0 64px;
    font-family: var(--font-mono);
    font-size: 0.66rem;
    font-weight: 500;
    letter-spacing: 0.1em;
    text-transform: uppercase;
    color: var(--accent-2);
  }

  .contact-item:not(.static):hover .item-label {
    color: var(--border);
  }

  .item-value {
    flex: 1;
    font-family: var(--font-display);
    font-size: clamp(0.9rem, 1.6vw, 1.05rem);
    font-weight: 600;
    line-height: 1.3;
    overflow-wrap: anywhere;
  }

  .arrow {
    font-size: 1rem;
  }

  .todo {
    display: inline-block;
    margin-left: 6px;
    border: 1px solid currentColor;
    padding: 0 5px;
    font-family: var(--font-mono);
    font-size: 0.6rem;
    font-weight: 600;
    text-transform: uppercase;
    color: var(--accent-2);
  }

  .contact-item:not(.static):hover .todo {
    color: var(--border);
  }

  @media (max-width: 639px) {
    .contact {
      padding: 64px 0;
    }

    .contact-grid {
      grid-template-columns: 1fr;
      margin-top: 40px;
    }

    .contact-item {
      border-right: 0;
      border-bottom: 2px solid var(--bg);
    }

    .contact-item:nth-last-child(-n + 2) {
      border-bottom: 2px solid var(--bg);
    }

    .contact-item:last-child {
      border-bottom: 0;
    }
  }
</style>
