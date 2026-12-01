# Joshua Smith: Portfolio

A static portfolio site built with [Astro](https://astro.build), content stored as files, deployed to GitHub Pages.

**Live:** https://joshmakescoolshtuff.github.io/

Decisions about what the site contains live in [CLAUDE.md](CLAUDE.md).

## Run locally

```bash
npm install
npm run dev        # http://localhost:4321/
npm run build      # production build into dist/
npm run preview    # serve the production build
```

## Settings in one place

`site.config.mjs`:

| Setting | Meaning |
|---|---|
| `site` | Origin of the deployed site (`https://joshmakescoolshtuff.github.io`). Env: `SITE_URL`. |
| `base` | Sub-path. `''` for a user page (`<user>.github.io` repo) or custom domain. Env: `SITE_BASE`. |

Name, tagline and links live in `src/data/site.json`.

## Add or edit a project

Add `src/content/projects/<slug>.md` (the file name becomes the URL). Frontmatter:

```yaml
---
title: My Project
summary: One line shown on cards.
category: hardware        # hardware | software
tags: [3d-printing, esp32]
featured: false           # true = may appear in home page highlights (first 3)
date: 2026-03-01
status: complete          # complete | in-progress | paused
cover: /uploads/my-project.jpg
coverAlt: Describe the image
gallery:
  - { image: /uploads/a.jpg, alt: "What it shows", caption: "Optional" }
links: { demo: https://..., repo: https://github.com/..., video: https://youtu.be/..., other: https://... }
specs: [PLA, ESP32]       # tools / materials / tech
specSheet:                # optional datasheet table on the project page
  - { label: Apogee, value: "4,200 ft" }
---
Markdown description here.
```

Images go in `public/uploads/` and are referenced as `/uploads/name.jpg`. On every deploy, `scripts/optimize-images.mjs` shrinks photos wider than 1920px and recompresses them (originals in the repo are untouched).

## Live demos

Add a `demo:` block to a project's frontmatter. It renders in a sandboxed iframe with a loading state and an "Open in new tab" fallback.

```yaml
demo:
  url: https://example.com/my-demo    # external; the site must allow embedding
  height: 520
```
or, for a built mini-app you host yourself:
```yaml
demo:
  folder: my-demo                     # serves public/demos/my-demo/index.html
```

## Look and feel

One theme: black and old gold (Purdue-inspired, not an official Purdue site) with Barlow Condensed headings and Inter body text. All colors, fonts and radii are CSS variables at the top of `src/styles/global.css`. Light and dark follow the visitor's system setting, and the ◐ button in the header cycles auto / light / dark.

Optional polish lives in `src/scripts/fx.ts` and `src/styles/fx.css`; every animation is disabled for visitors with *reduce motion* turned on. `motif` in `site.config.mjs` picks the decorations: `aircraft` or `space`.

## Deploy

Every push to `main` runs `.github/workflows/deploy.yml` and publishes to GitHub Pages. One-time: repo *Settings → Pages → Build and deployment → Source: GitHub Actions*.
