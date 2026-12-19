# Rahmat Aditya Qudaedah — Portfolio

Single-page English portfolio built with SvelteKit, TypeScript and Tailwind CSS v4. Content is
curated from the CV and the `adityaqudaedah` / `rahmat-jawasoft` GitHub accounts into
`src/lib/data/portfolio.ts` (no runtime GitHub API calls).

## Features

- Downloadable CV (`static/rahmat-aditya-qudaedah-cv.pdf`) linked from the hero, mobile menu and contact section.
- Contact form that opens the visitor's email client with a prefilled message — no backend, no data stored.
- Open Graph image (`static/og-image.png`) and Twitter card metadata for social sharing.

## Requirements

- Node.js `>=22.17` (tested with `26.14.0`; see `.nvmrc`)

## Commands

```bash
# with nvm
nvm use
npm install
npm run dev        # http://localhost:5173
npm run check      # svelte-check
npm test           # vitest
npm run build
npm run preview
```

If nvm is not loaded, prepend the Node 26 binary explicitly:

```bash
export PATH="$HOME/.nvm/versions/node/v26.14.0/bin:$PATH"
```

## Structure

- `src/routes/+layout.svelte` — head metadata, Navbar, main slot, Footer
- `src/routes/+page.svelte` — Hero, Marquee, About, Experience, Projects, Contact
- `src/lib/components/` — one focused component per section/card
- `src/lib/data/portfolio.ts` — profile, education, skills, experiences, projects (single source of truth)
- `src/lib/data/portfolio.test.ts` — content invariants
- `src/lib/actions/reveal.ts` — scroll reveal action (skips under reduced motion)
- `src/app.css` — design tokens, global utilities, reduced-motion rules

## Content updates

Edit `src/lib/data/portfolio.ts` to update contact details, skills, experience or projects. Keep
`src/lib/data/portfolio.test.ts` in sync with any content changes.
