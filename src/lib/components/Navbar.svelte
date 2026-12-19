<script lang="ts">
  import { profile } from '#lib/data/portfolio.ts';

  const links = [
    { href: '#about', label: 'About' },
    { href: '#experience', label: 'Experience' },
    { href: '#projects', label: 'Projects' },
    { href: '#contact', label: 'Contact' }
  ];

  let open = $state(false);

  function close() {
    open = false;
  }

  function onKeydown(event: KeyboardEvent) {
    if (event.key === 'Escape') close();
  }
</script>

<svelte:window onkeydown={onKeydown} />

<a class="skip-link" href="#main">Skip to content</a>

<header id="top" class="navbar">
  <div class="app-shell nav-inner">
    <a class="brand" href="#top" onclick={close} aria-label="Back to top">
      <span class="monogram" aria-hidden="true">RA</span>
      <span class="brand-name">Rahmat Aditya Qudaedah</span>
    </a>

    <nav class="desktop-nav" aria-label="Primary">
      {#each links as link (link.href)}
        <a href={link.href}>{link.label}</a>
      {/each}
    </nav>

    <a class="github-pill" href={profile.github[1]} target="_blank" rel="noopener noreferrer">
      <span>GitHub</span>
      <span aria-hidden="true">↗</span>
      <span class="sr-only"> (opens in new tab)</span>
    </a>

    <button
      class="menu-button"
      type="button"
      aria-label="Toggle menu"
      aria-expanded={open}
      aria-controls="mobile-menu"
      onclick={() => (open = !open)}
    >
      <span aria-hidden="true">{open ? '✕' : '☰'}</span>
    </button>
  </div>

  {#if open}
    <nav id="mobile-menu" class="mobile-menu" aria-label="Mobile">
      {#each links as link (link.href)}
        <a href={link.href} onclick={close}>{link.label}</a>
      {/each}
      <a href={profile.github[1]} target="_blank" rel="noopener noreferrer" onclick={close}>
        GitHub <span aria-hidden="true">↗</span>
      </a>
    </nav>
  {/if}
</header>

<style>
  .navbar {
    position: sticky;
    top: 0;
    z-index: 50;
    background: rgba(11, 15, 20, 0.72);
    backdrop-filter: blur(14px);
    border-bottom: 1px solid var(--border);
  }

  .nav-inner {
    display: flex;
    align-items: center;
    gap: 24px;
    min-height: 72px;
  }

  .brand {
    display: inline-flex;
    align-items: center;
    gap: 10px;
    text-decoration: none;
    color: var(--text);
    margin-right: auto;
  }

  .monogram {
    display: grid;
    place-items: center;
    width: 34px;
    height: 34px;
    border: 1px solid var(--accent);
    border-radius: 8px;
    color: var(--accent);
    font-family: var(--font-mono);
    font-size: 0.75rem;
    font-weight: 600;
  }

  .brand-name {
    font-family: var(--font-mono);
    font-size: 0.8125rem;
    color: var(--text-muted);
  }

  .desktop-nav {
    display: flex;
    gap: 24px;
  }

  .desktop-nav a {
    color: var(--text-muted);
    font-size: 0.875rem;
    text-decoration: none;
    transition: color 160ms ease;
  }

  .desktop-nav a:hover {
    color: var(--accent);
  }

  .github-pill {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    border: 1px solid var(--border);
    border-radius: 999px;
    padding: 7px 14px;
    font-size: 0.8125rem;
    font-weight: 600;
    text-decoration: none;
    transition: border-color 160ms ease, background-color 160ms ease;
  }

  .github-pill:hover {
    border-color: var(--accent);
    background: var(--bg-elevated);
  }

  .menu-button {
    display: none;
    width: 40px;
    height: 40px;
    border: 1px solid var(--border);
    border-radius: 6px;
    background: var(--bg-elevated);
    color: var(--text);
    font-size: 1.125rem;
    cursor: pointer;
  }

  .mobile-menu {
    display: flex;
    flex-direction: column;
    padding: 8px 16px 16px;
    border-top: 1px solid var(--border);
    background: var(--bg-elevated);
  }

  .mobile-menu a {
    padding: 12px 0;
    color: var(--text);
    text-decoration: none;
    border-bottom: 1px solid var(--border);
  }

  @media (max-width: 767px) {
    .desktop-nav,
    .github-pill {
      display: none;
    }

    .menu-button {
      display: grid;
      place-items: center;
    }

    .brand-name {
      display: none;
    }
  }
</style>
