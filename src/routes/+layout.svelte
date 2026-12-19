<script lang="ts">
  import '../app.css';
  import type { Snippet } from 'svelte';
  import Navbar from '#lib/components/Navbar.svelte';
  import Footer from '#lib/components/Footer.svelte';

  let { children }: { children: Snippet } = $props();
</script>

<svelte:head>
  <title>Rahmat Aditya Qudaedah — Software Engineer</title>
  <meta
    name="description"
    content="Portfolio of Rahmat Aditya Qudaedah, a frontend-focused software engineer working with React, Next.js and TypeScript."
  />
  <meta name="theme-color" content="#0B0F14" />
  <meta property="og:type" content="website" />
  <meta property="og:title" content="Rahmat Aditya Qudaedah — Software Engineer" />
  <meta
    property="og:description"
    content="Selected work, experience and skills of Rahmat Aditya Qudaedah."
  />
</svelte:head>

<Navbar />

<main id="main" class="app-shell">
  {@render children()}
</main>

<Footer />
