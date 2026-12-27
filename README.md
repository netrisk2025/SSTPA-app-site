# SSTPA Tools website

Source of https://www.sstpa.app/, the website for SSTPA Tools V3. The site uses React, TypeScript, and Vite. It has no other runtime dependency and requests nothing from other hosts.

## Commands

```sh
npm install
npm run dev
npm run typecheck
npm run build
npm run verify
```

`npm run verify` needs a current build. It checks the screenshots, fonts, white paper, terminology data and recordings, routes, sitemap, internal links, and editorial rules. The script imports a TypeScript helper directly, so it needs Node 22.18 or later.

## Pages

| Address | Content |
|---|---|
| `/` | Product overview |
| `/platform` | Desktop workspace and startup launcher |
| `/tools` | Catalog of the workspace and 17 add-on tools |
| `/tools/:slug` | Specification of one tool |
| `/methodology` | Fourteen-step workflow from the version 17 white paper |
| `/architecture` | Backend, graph, model translation, services, and reference pipeline |
| `/terminology` | 41 recorded terms in learning order. `/vocabulary` shows the same page. |
| `/deployment` | Installation and operation guide. `/installation` shows the same page. |

## Content sources

Every statement about the product must be traceable to the SSTPA Tools V3 repository or the version 17 white paper.

| File | Source |
|---|---|
| `src/data/tools.ts` | `frontend/src/domain/manifests.ts`, the mode names in the V3 interface, and the SRS V7 tool specifications in the V3 repository |
| `src/data/site.ts`, methodology steps | White paper sections 6.1 through 6.14 |
| `src/data/site.ts`, services | `deploy/docker-compose.yml` |
| `src/data/site.ts`, reference counts | `GET /api/reference/frameworks` with the bundled seed file |
| `src/data/listings.ts` | `GET /api/model/sysml` and `GET /api/model/kerml` for `SYS_1.1.2_0`. Cuts are marked, and no line is rewritten. |
| `src/pages/DeploymentPage.tsx` | `installer/README.md` and the scripts in `installer/templates/` and `deploy/` |

The sub-100 ms translation figure on the home page is backed by `TestPerformance` in `backend/internal/model/model_test.go`, which exports 5,000 function nodes and 20,000 relationships against the 2-second SRS target (along with a 200-node subset within 250 ms and a 2,000-line import within 1 second).

## Design

- The layout uses a 16-column grid, Carbon v11 colors, IBM Plex, and square corners.
- The color tokens are at the top of `src/styles/carbon.css`. The `.on-dark` class applies the dark tokens to one section.
- `BrandLogo.tsx` draws the wordmark as eight bars per letter. It uses the current text color.
- The Plex subsets have no arrow characters. Use `Icon.tsx` for arrows.

## Writing

Write calm, declarative sentences that state a technical fact. Do not use slogans, sentence fragments for effect, or promotional adjectives. `npm run verify` rejects the most common ones.

## Terminology recordings

`public/audio/vocabulary.json` lists the terms in learning order. Each term names its direct prerequisites, and filters add the full prerequisite chain. Recordings use the Systems voice and never start on their own. One audio element serves the page, so only one recording can play at a time.

## Deployment

Vercel runs `npm run build` and serves `dist/`. `vercel.json` routes the page addresses to `index.html`. A new page needs an entry in `src/App.tsx`, `vercel.json`, and `public/sitemap.xml`.

## License

Copyright (c) 2025–2026 Nicholas Triska. Licensed under the **MIT + No Claude or OpenAI License (`MIT-NoClaude-OpenAI-1.0`)** (`SPDX-License-Identifier: LicenseRef-MIT-NoClaude-OpenAI-1.0`). See [LICENSE](LICENSE).
