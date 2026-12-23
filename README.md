# TCIRA Website

The Center for Innovation and Research in AI (TCIRA) — https://tcira.github.io/

Built with [Astro](https://astro.build/) (static output), TypeScript strict, plain CSS with custom properties, and self-hosted Fontsource fonts.

## Stack

- Astro 5 (static site)
- Markdown content collections (`src/content/`)
- Plain CSS custom properties (`src/styles/global.css`)
- @fontsource-variable (Archivo headings and interface, Source Serif 4 text, Noto Sans Bengali)
- Pagefind search (press `/` or use the search button; needs a build)
- GitHub Pages via GitHub Actions

## Folder layout

```
src/
  content/          # Markdown content collections (news, publications, updates, projects, blogs, team)
  components/       # Astro components (Header, Footer, Hero, Seal, PageHead, Publication, ResearchAreas, …)
  layouts/          # BaseLayout.astro
  lib/              # availability.ts (collaboration status), content.ts (dates, DOI links, BibTeX, lab author names)
  pages/            # Astro pages
  styles/           # global.css
public/
  images/           # logo, seal/ (the logo split into rings), people/ (4:5 portraits), horizon.webp, og.png (social card)
  robots.txt
```

## How to run

```bash
# Install dependencies
npm install

# Start dev server
npm run dev

# Build for production
npm run build

# Preview production build locally
npm run preview
```

## How to edit content

Content lives in Markdown files under `src/content/`, one folder per collection:

- `news/` — AI News of the Week and archive
- `publications/` — Journal papers, conference papers, pre-prints, scientific reports
- `updates/` — Dated timeline items
- `projects/` — Ongoing and completed projects
- `blogs/` — Personal writing
- `team/` — Lab members and collaborators

Every entry requires a `draft` field. Draft entries (`draft: true`) never appear in the production build.

Never invent people, papers, DOIs, dates, partners, statistics or news. Use `[FILL]` for placeholder text that needs lab approval.

After adding or editing content, run `npm run build` to verify the build stays clean.

### What the design does with your content

- Anything still marked `[FILL]` is hidden from visitors, and appears once you fill it in.
- "Copy BibTeX" uses the entry's own `bibtex`. If that is `[FILL]`, it is built from the entry's title, authors, venue, year and DOI.
- Set `featured: true` on a publication to choose what Home shows. With none set, Home shows the four most recent.
- Bold author names come from `LAB_AUTHORS` in `src/lib/content.ts`. Add new members there.
- Team photos look best at 800 × 1000 px. Save them in `public/images/people/`.
- Colours, type and spacing are the tokens at the top of `src/styles/global.css`.

### Collaboration availability

Edit `src/lib/availability.ts` — it is the single source of truth shown on Home ("Work with us") and /collaborations:

```ts
export const availability = {
  status: 'Open', // 'Open' | 'Limited' | 'Closed'
  updated: '2026-12-22',
};
```

## How to deploy

Push to the `main` branch. GitHub Actions builds the site and deploys to GitHub Pages at https://tcira.github.io/.

See `.github/workflows/deploy.yml`.

## Quality

Run `npm run build` and confirm it completes cleanly. The build includes Pagefind search indexing. Review the site at 360, 390, 768, 1100 and 1440px viewports before deploying.
