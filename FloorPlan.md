# Website directory guide

- `index.html` — Page shell, metadata, and favicon links.
- `src/main.tsx` — Entry point. It loads the stylesheet and `App`.
- `src/App.tsx` — Page table and shared layout.
- `src/router.tsx` — Client-side navigation, links, and page titles.
- `src/theme.ts` — Light and dark appearance. Light is the default.
- `src/pages/` — One file for each page, including the shared tool specification page.
- `src/components/` — Logo, masthead, search, footer, pictograms, screenshot viewer, code panel, tabs, tables, and the terminology dependency helper.
- `src/data/` — Page content: tool catalog, methodology steps, services, model listings, and terminology loading.
- `src/styles/carbon.css` — IBM Plex faces, Carbon v11 color tokens, and all layout.
- `public/audio/` — `vocabulary.json` and 41 term recordings.
- `public/files/` — Methodology white paper, version 17.
- `public/fonts/` — IBM Plex Sans and IBM Plex Mono, Latin subsets, weights 300 to 600.
- `public/media/v3/` — Nineteen 2880×1800 screenshots of SSTPA Tools V3.
- `scripts/` — Release checks run by `npm run verify`.
- `Archive/` — Superseded versions of this file.
- `dist/` — Production build, created by `npm run build`.
