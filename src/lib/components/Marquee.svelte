<script lang="ts">
  const items = [
    'React',
    'Next.js',
    'TypeScript',
    'Go',
    'Tailwind CSS',
    'Node.js',
    'Supabase',
    'Docker',
    'GraphQL',
    'Keycloak',
    'CRACO',
    'Webpack',
    'Dexie'
  ];
</script>

<div class="marquee" aria-hidden="true">
  <div class="track">
    {#each [0, 1] as copy (copy)}
      <div class="group">
        {#each items as item (item)}
          <span>{item}</span>
        {/each}
      </div>
    {/each}
  </div>
</div>

<style>
  .marquee {
    overflow: hidden;
    border-bottom: 3px solid var(--border);
    background: var(--accent-2);
    padding: 13px 0;
  }

  .track {
    display: flex;
    width: max-content;
    animation: marquee-scroll 30s linear infinite;
  }

  .group {
    display: flex;
    flex-shrink: 0;
  }

  .group span {
    display: inline-flex;
    align-items: center;
    font-family: var(--font-display);
    font-size: 0.875rem;
    font-weight: 700;
    letter-spacing: 0.06em;
    text-transform: uppercase;
    white-space: nowrap;
  }

  .group span::after {
    content: '•';
    margin: 0 26px;
    opacity: 0.55;
  }

  @keyframes marquee-scroll {
    from {
      transform: translateX(0);
    }
    to {
      transform: translateX(-50%);
    }
  }

  @media (prefers-reduced-motion: reduce) {
    .track {
      animation: none;
    }
  }
</style>
