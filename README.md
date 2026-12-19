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

## Deploy to Cloudflare Pages

This site is fully static (`@sveltejs/adapter-static`, all routes prerendered). No server, no
environment secrets required.

**Git integration (recommended)**

1. In Cloudflare Dashboard → **Workers & Pages** → **Create** → **Pages** → **Connect to Git**.
2. Select `rahmat-jawasoft/my-porto`.
3. Build settings:
   - Framework preset: **SvelteKit** (or leave blank)
   - Build command: `npm run build`
   - Build output directory: `build`
   - Root directory: leave empty
4. Add environment variable `NODE_VERSION` = `22.17.0` (or newer).
5. Deploy. Every push to `main` triggers a new deployment.

**Direct upload (alternative)**

```bash
npm run build
npx wrangler pages deploy build --project-name my-porto
```

The `build/` directory contains `index.html`, hashed JS/CSS and the static files `favicon.svg`,
`avatar-caricature.jpg`, `og-image.png` and `rahmat-aditya-qudaedah-cv.pdf`.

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
