# SSTPA Tools website

A React, TypeScript, and Vite site for SSTPA Tools V3: product screenshots, tool pages, the SSTPA method, vocabulary, tutorials, and opt-in White Knight narration.

## Development and release checks

```sh
npm install
npm run dev -- --host 127.0.0.1 --port 5174
npm run typecheck
npm run build
npm run verify
npm run verify:tutorials -- --decode
```

`verify` is a release-completeness gate. It requires all 22 distinct 1–2 minute narrations, 41 distinct 30–60 second vocabulary clips, all 18 silent FireSat walkthroughs, valid captions, working local guide/download targets, and the built production assets. It intentionally fails while a media draft is incomplete. Decode media with ffmpeg/ffprobe when changing recordings, and exercise playback, navigation, search, the screenshot viewer, light and dark appearance, and responsive layouts in a browser.

## Pages and sources

- `/` — V3 introduction: light/dark workspace screenshot, architecture matrix, nine-tool workbench, model text listings, deployment specification, and white paper download.
- `/installation` — V3 installation steps and commands, services, data partitions, and administration.
- `/tools/workspace` — navigating an established project and System of Interest.
- `/tools` and `/tools/{slug}` — searchable directory and dedicated pages for the 17 add-ons.
- `/methodology` — source-grounded introduction and fourteen-step workflow.
- `/vocabulary` — 41 short, individually narrated definitions with transcripts and source references.
- `/tutorials` — Loss Tool: Attack Trees, a sequence of narrated FireSat screen walkthroughs with captions, transcripts, and user-initiated video playback.
- `/docs/` — retained online guide, with original deep links and screenshots.
- `/files/SSTPA-Methodology-White-Paper-v17.docx` — Version 17 methodology download.

`src/content.json` and `CONTENT_SOURCE.md` document the current application, developer wiki, FireSat example, and methodology white paper. The FireSat architecture ships separately from tutorial analysis. The recorded example contains existing tutorial data; incomplete views and runtime limitations are identified in each walkthrough's notes. No SSTPA Tools application source or model records were changed for this website.

## V3 design

The site uses IBM Design Language conventions and Carbon v11 color values: a 48px Gray 100 shell header, dark leadspaces on a 16-column grid, hairline tables, and square corners throughout.

- `src/v3Showcase.ts` holds the V3 copy: tool summaries and descriptions, notation, export formats, screenshot captions, architecture counts, install steps, services, and model excerpts. Each entry was checked against the SSTPA Tools V3 repository. Update it when the application changes.
- `src/styles.css` declares the IBM Plex faces and the color tokens. The `.on-dark` class applies the dark tokens to the header, leadspaces, model text band, and footer in both appearances. The vocabulary section restyles `/vocabulary`, because `Vocabulary.tsx` and `Vocabulary.css` are preserved files. The page header inside `Vocabulary.tsx` is hidden there and replaced by a `Leadspace` in `App.tsx`.
- `public/fonts/` holds the self-hosted IBM Plex Sans and IBM Plex Mono Latin subsets (300, 400, 500, 600). The subsets have no arrow glyphs, so `src/components/Icon.tsx` draws them. The site requests no external fonts. The protected `src/main.tsx` still imports DM Sans and Cormorant Garamond; no style uses them, so browsers do not download them.
- `src/components/Leadspace.tsx` is the page header. `CodePanel.tsx` provides line numbers, syntax color, and the copy button.
- `public/media/v3/` holds eleven 2880×1800 screenshots of the V3 application. `src/components/Screenshot.tsx` frames them and opens the full-screen viewer.
- `src/theme.ts` handles appearance. The site follows the system setting. The header button overrides it, and choosing the system's own appearance clears the override.
- The walkthroughs and tutorials were recorded in an earlier release. Their pages say so.

Copy follows the conventions of a technical specification: declarative sentences, noun-phrase headings, and figures that can be traced to the V3 repository.

## Narrated tutorials and Version 17

`/tutorials` presents the **Loss Tool: Attack Trees** course. `public/media/tutorials.json` supplies the ordered lesson titles, descriptions, actual runtimes, media paths, and transcripts. Each native video player includes English captions and full-screen controls. Lesson selection and navigation never start playback automatically; a shared playback listener pauses other audio and video when a recording starts.

The approved Version 17 methodology white paper is linked throughout the site. Existing page narration, vocabulary, documentation, and silent walkthrough assets remain preserved. `scripts/preservation-baseline.json` stores the pre-tutorial file hashes; release validation permits the explicitly requested page, routing, illustration, and document changes while checking the retained files byte for byte. `scripts/verify-tutorials.mjs` checks the eight lessons against the reviewed text in `scripts/tutorial-content-baseline.json`, measures each video’s duration and streams, compares captions with its transcript, and verifies posters and production copies. `--decode` also decodes every video and audio stream; `--public-only` checks source assets before a production build.

## Audio and silent walkthroughs

`public/audio/scripts.json` contains the full, source-grounded narration text and source references. `public/audio/manifest.json` registers verified MP3s keyed by page slug. Audio never autoplays; the page player supports play/pause, seek, and full transcripts.

Narration uses the original **Systems** narrator in the user's White Knight Studio account. The custom voice is bound to its source project, so website narrations are appended as separate chapters in that project, preserving the original chapter. Export narration with **Include sounds** unchecked. Do not replace this voice without user direction.

`public/media/demos.json` registers 18 silent, captioned **screen walkthroughs assembled from genuine sequential application screenshots**, not continuous screen recordings. Each uses the existing FireSat model, H.264 video at 1280×820, no audio stream, an embedded step band, a poster, optional VTT captions, and written steps. The website displays current-build caveats from each `note`.

The earlier `public/Audio/Systems(1).wav` and introduction film remain preserved; the new website uses the page narrations and silent walkthroughs instead.

## Deployment

The existing Vercel project builds with `npm run build` and serves `dist`. `vercel.json` preserves `/docs/` and `/files/` while routing the application pages. The GitHub repository is `netrisk2025/SSTPA-app-site`; the completed redesign was merged through pull request #1 and is published at https://www.sstpa.app/. Draft checkpoints remain on `codex/sstpa-digital-nouveau`. Future releases must pass build, release validation, media checks, and browser QA before publication.

## October 2026 vocabulary update

`public/audio/vocabulary.json` records the Version 16 vocabulary definitions, full spoken scripts, source references, and verified audio metadata. Vocabulary narration uses the same Systems narrator and never autoplays. The vocabulary page supports search, category filters, native playback controls, and readable transcripts. The former v14 download is replaced by the approved v16 document.

## Vocabulary dependency and criticality revision

The vocabulary now includes five system-criticality entries and six asset-Assurance entries. Environment and Regime precede the criticality block. Each term declares its direct `prerequisites`; category and search selections include their complete transitive closure in the manifest’s learning order. `scripts/verify-site.mjs` validates the real dependency graph, the requested insertion blocks, source references, and all 39 audio clips. Term references use external authorities; SSTPA-specific conventions are clearly identified. The original 28 recordings and all other website assets remain unchanged.

## Privacy and OPSEC additions

The landing hero links to the vocabulary, the method, the tools, and the tutorials. Privacy and OPSEC follow Trustworthy in the learning sequence, with primary NIST and U.S. DoD references. Privacy explicitly identifies SSTPA’s extension from individual privacy to protection of sensitive system characteristics and activities through OPSEC. The OPSEC entry explains the DoD meaning and U.S. national-security importance. Filters include each entry’s prerequisites. All 39 earlier clips and the remaining published assets are preserved.
