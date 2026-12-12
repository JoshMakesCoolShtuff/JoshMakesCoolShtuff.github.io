# CLAUDE.md: JoshMakesCoolShtuff.github.io

Portfolio site for Joshua Smith (Aeronautical & Astronautical Engineering, Purdue).
This file lists decisions Josh has made. Only build what is listed under "Decided".
Anything under "Not yet decided" must not be implemented or guessed. Ask Josh.

## Purpose
- Show my projects to recruiters for entry-level jobs. Targeting new hardtech companies.
- GitHub stores my projects; this site sells them to recruiters.
- Two layers: project repos (storage, technical depth) + this site (the pitch).

## Setup (decided)
- Repo: `JoshMakesCoolShtuff/JoshMakesCoolShtuff.github.io` (public). Site URL: https://joshmakescoolshtuff.github.io
- Start from my friend's Astro draft (https://corrigk.github.io/joshua-portfolio). The draft is served under `/joshua-portfolio/`; this site is served from the root.
- Hosted on GitHub Pages.
- All my project info is public.
- Remove the draft's placeholder projects. No placeholder projects on the live site.

## Function and form (decided)
- **Function:** closest to Thanh Tran's portfolio (https://thanhvtran.com).
- **Form:** closest to my friend's draft (its visual style).
- Project and internship cards that link to more detailed pages.
- Site links to each project's repo. The site page holds the recruiter write-up; the repo README holds technical depth. Do not pull READMEs into the site.

## Experience (decided)
- Professional experience is its own section, separate from projects: `/experience/`, in the main nav, with detail pages at `/experience/<slug>/`.
- Experience cards use the same card format as project cards.
- Experience fields: company, role, dates (start and end, or current), one-line summary, optional cover image.
- With no entries, the Experience page shows "No experience yet."

## Highlights and track pages (decided)
- Homepage highlights are a hand-picked, ordered list of projects and/or experience entries in one file (`src/data/highlights.json`). No `featured` checkbox.
- Track pages: one per job type (not per company), at `/for/<track>/`. Each is the homepage with its own hand-picked highlights; nothing else differs.
- Track pages are hidden: not in the nav, not in the sitemap, marked noindex.
- Highlights are hand-picked, not chosen by tags.

## Cut from the draft (decided)
- Tag filter UI on the projects page
- Projects-page search box
- Ctrl+K command palette / site search
- Sort dropdown
- Homepage stats bar (project counts, "last update", "status")
- Timeline page (including "places lived" and "ideas on the runway")
- "Recent log entries" on About
- RSS feed
- "fun" category label
- Hangar page
- /admin CMS

## Tools (decided)
- Interactive tools are written in JS and run in the browser.
- A tool renders as a section inside its parent project's page (not a separate page), with its own anchor link.
  Example (not built yet): an annulus sizing tool on the unicycle hub page at `/projects/unicycle-hub/#annulus-tool`.
- No tools exist yet.

## Not yet decided (do not implement)
- Which projects go on the site (no real content added yet)
- Project page fields beyond the draft's template (e.g. role, result)
- Resume on the site (and which version)
- About and Contact content
- How progress updates appear on in-progress projects
- Public level of detail for Redwire and Zucrow work
