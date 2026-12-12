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
tags: [example-tag]
date: 2026-03-01
status: complete          # complete | in-progress | paused
cover: /uploads/my-project.jpg
coverAlt: Describe the image
gallery:
  - { image: /uploads/a.jpg, alt: "What it shows", caption: "Optional" }
links: { demo: https://..., repo: https://github.com/..., video: https://youtu.be/..., other: https://... }
specs: [Example tool]     # tools / materials / tech
specSheet:                # optional datasheet table on the project page
  - { label: Example, value: "123" }
---
Markdown description here.
```

## Add or edit experience

Add `src/content/experience/<slug>.md` (the file name becomes the URL). Frontmatter:

```yaml
---
company: Example Co
role: Example Intern
summary: One line shown on cards.
start: 2026-05-01
end: 2026-08-01           # or leave out and set current: true
current: false
cover: /uploads/example.jpg   # optional
coverAlt: Describe the image  # needed if cover is set
---
Markdown description here.
```

Images go in `public/uploads/` and are referenced as `/uploads/name.jpg`. On every deploy, `scripts/optimize-images.mjs` shrinks photos wider than 1920px and recompresses them (originals in the repo are untouched).

## Highlights and track pages

The homepage "Highlights" and the hidden track pages are set in `src/data/highlights.json`:

```json
{
  "default": ["experience/example-co", "projects/my-project"],
  "tracks": {
    "propulsion": ["projects/my-project", "experience/example-co"]
  }
}
```

- `default` is the homepage. Each track builds a copy of the homepage at `/for/<track>/` (e.g. `/for/propulsion/`) with its own highlights, in the order listed.
- Entries are `projects/<slug>` or `experience/<slug>` (the file name without `.md`). A typo stops the build with an error naming the entry.
- Track pages are not linked from the site, are left out of the sitemap, and are marked noindex. Share the link directly.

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

Optional polish lives in `src/scripts/fx.ts` and `src/styles/fx.css`; every animation is disabled for visitors with *reduce motion* turned on.

## Deploy

Every push to `main` runs `.github/workflows/deploy.yml` and publishes to GitHub Pages. One-time: repo *Settings → Pages → Build and deployment → Source: GitHub Actions*.
