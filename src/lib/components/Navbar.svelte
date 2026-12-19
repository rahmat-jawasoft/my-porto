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
      <img class="logo" src="/avatar-caricature.jpg" alt="" width="38" height="38" />
      <span class="brand-name">Rahmat Aditya Qudaedah</span>
    </a>

    <nav class="desktop-nav" aria-label="Primary">
      {#each links as link (link.href)}
        <a href={link.href}>{link.label}</a>
      {/each}
    </nav>

    <a
      class="btn btn-primary github-btn"
      href={profile.github[1]}
      target="_blank"
      rel="noopener noreferrer"
    >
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
      <a href={profile.cvUrl} download onclick={close}>Download CV</a>
    </nav>
  {/if}
</header>

<style>
  .navbar {
    position: sticky;
    top: 0;
    z-index: 50;
    background: var(--bg);
    border-bottom: 3px solid var(--border);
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
    margin-right: auto;
    text-decoration: none;
  }

  .logo {
    display: block;
    width: 38px;
    height: 38px;
    border: 2px solid var(--border);
    border-radius: 999px;
    object-fit: cover;
    background: var(--accent-2);
    animation: avatar-bob 4s ease-in-out infinite;
  }

  @keyframes avatar-bob {
    0%,
    100% {
      transform: rotate(-3deg) translateY(0);
    }
    50% {
      transform: rotate(3deg) translateY(-2px);
    }
  }

  .brand-name {
    font-family: var(--font-display);
    font-size: 0.95rem;
    font-weight: 700;
    letter-spacing: 0.01em;
    text-transform: uppercase;
  }

  .desktop-nav {
    display: flex;
    gap: 24px;
  }

  .desktop-nav a {
    padding: 4px 2px;
    border-bottom: 2px solid transparent;
    font-family: var(--font-display);
    font-size: 0.8rem;
    font-weight: 700;
    letter-spacing: 0.03em;
    text-transform: uppercase;
    text-decoration: none;
    transition: border-color 120ms ease, background-color 120ms ease;
  }

  .desktop-nav a:hover {
    border-color: var(--border);
    background: var(--accent-2);
  }

  .github-btn {
    padding: 8px 14px;
    font-size: 0.76rem;
    box-shadow: 3px 3px 0 var(--border);
  }

  .menu-button {
    display: none;
    place-items: center;
    width: 42px;
    height: 42px;
    border: 2px solid var(--border);
    border-radius: 0;
    background: var(--accent-2);
    color: var(--text);
    font-size: 1.15rem;
    cursor: pointer;
    box-shadow: 3px 3px 0 var(--border);
  }

  .mobile-menu {
    display: flex;
    flex-direction: column;
    padding: 6px 16px 18px;
    border-top: 3px solid var(--border);
    background: var(--bg);
  }

  .mobile-menu a {
    padding: 12px 0;
    border-bottom: 1.5px solid var(--border);
    font-family: var(--font-display);
    font-size: 0.9rem;
    font-weight: 700;
    text-transform: uppercase;
    text-decoration: none;
  }

  @media (max-width: 767px) {
    .desktop-nav,
    .github-btn {
      display: none;
    }

    .menu-button {
      display: grid;
    }

    .brand-name {
      display: none;
    }
  }
</style>
