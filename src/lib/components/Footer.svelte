<script lang="ts">
  import { profile } from '#lib/data/portfolio.ts';

  const navLinks = [
    { href: '#about', label: 'About' },
    { href: '#experience', label: 'Experience' },
    { href: '#projects', label: 'Projects' },
    { href: '#contact', label: 'Contact' }
  ];
</script>

<footer class="footer">
  <div class="app-shell">
    <div class="footer-grid">
      <div class="footer-brand">
        <div class="brand-row">
          <img class="logo" src="/avatar-caricature.svg" alt="" width="36" height="36" />
          <span class="name">Rahmat Aditya Qudaedah</span>
        </div>
        <p class="tagline">
          Software Engineer · Frontend Engineer. Building React and Next.js products from Jakarta.
        </p>
      </div>

      <nav class="footer-col" aria-label="Footer navigation">
        <p class="col-title">Navigation</p>
        {#each navLinks as link (link.href)}
          <a href={link.href}>{link.label}</a>
        {/each}
      </nav>

      <div class="footer-col">
        <p class="col-title">Connect</p>
        <a href={`mailto:${profile.email}`}>Email</a>
        <a href={profile.phoneHref}>Phone</a>
        <a href={profile.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn ↗</a>
        <a href={profile.github[0]} target="_blank" rel="noopener noreferrer">GitHub ↗</a>
      </div>
    </div>

    <div class="footer-bottom">
      <p>© 2026 Rahmat Aditya Qudaedah</p>
      <p>Built with SvelteKit &amp; Tailwind CSS</p>
    </div>
  </div>
</footer>

<style>
  .footer {
    padding: 56px 0 28px;
  }

  .footer-grid {
    display: grid;
    grid-template-columns: 1.6fr 1fr 1fr;
    gap: 40px;
  }

  .brand-row {
    display: flex;
    align-items: center;
    gap: 10px;
  }

  .logo {
    display: block;
    width: 36px;
    height: 36px;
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

  .name {
    font-family: var(--font-display);
    font-size: 0.95rem;
    font-weight: 700;
    text-transform: uppercase;
  }

  .tagline {
    margin-top: 14px;
    max-width: 38ch;
    color: var(--text-muted);
    font-size: 0.9rem;
  }

  .col-title {
    margin-bottom: 14px;
    font-family: var(--font-mono);
    font-size: 0.68rem;
    font-weight: 600;
    letter-spacing: 0.12em;
    text-transform: uppercase;
    color: var(--text-muted);
  }

  .footer-col {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    gap: 8px;
  }

  .footer-col a {
    font-family: var(--font-display);
    font-size: 0.92rem;
    font-weight: 600;
    text-decoration: none;
  }

  .footer-col a:hover {
    background: var(--accent-2);
  }

  .footer-bottom {
    display: flex;
    flex-wrap: wrap;
    justify-content: space-between;
    gap: 8px 24px;
    margin-top: 48px;
    padding-top: 20px;
    border-top: 2px solid var(--border);
    font-family: var(--font-mono);
    font-size: 0.72rem;
    color: var(--text-muted);
  }

  @media (max-width: 767px) {
    .footer-grid {
      grid-template-columns: 1fr;
      gap: 32px;
    }
  }
</style>
