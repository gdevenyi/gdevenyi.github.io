# gabriel.devenyi.ca

Source repository for [gabriel.devenyi.ca](https://gabriel.devenyi.ca), built with **Astro** and **Tailwind CSS** and deployed to GitHub Pages via GitHub Actions.

## How Data Stays Fresh

Publications, invited presentations, bibliometrics, software stats, and CV PDFs are sourced automatically from [`gdevenyi/curriculumvitae`](https://github.com/gdevenyi/curriculumvitae):

- `scripts/sync-data.mjs` fetches the Paperpile-exported `.bib` files (`papers.bib`, `preprints.bib`, `datasets.bib`, `patents.bib`, `invited.bib`, `contributed.bib`), `pub_stats.tex`, `software_stats.tex`, `cv.pdf`, and `cv-short.pdf`, plus GitHub metadata for featured personal/consulting repositories.
- Committed snapshots (`src/data/synced-cv.json` and `public/files/*.pdf`) provide an offline fallback so local and CI builds never fail if an upstream fetch is unavailable.
- `.github/workflows/deploy.yml` runs on every push to `master`, weekly on Mondays (`06:15 UTC`), and on manual `workflow_dispatch`.

## Local Development

```bash
npm install
npm run sync      # optional: refresh from gdevenyi/curriculumvitae & GitHub
npm run dev       # start local dev server at http://localhost:4321
npm run check     # TypeScript & Astro diagnostics
npm run build     # production static build to ./dist
npm run preview   # preview ./dist locally
```

## Writing New Posts

Add a Markdown file under `src/content/posts/` with frontmatter:

```yaml
---
title: "Post Title"
date: 2026-12-21
permalink: "2026/12/post-slug"
description: "Short summary shown on the archive page and RSS feed."
tags:
  - neuroimaging
---
```

The RSS feed at `/feed.xml` updates automatically (keeping [`gdevenyi/gdevenyi`](https://github.com/gdevenyi/gdevenyi)'s daily blog-post workflow in sync).

## Cutover to GitHub Actions Pages

When merging the `redesign/astro` branch to `master`, switch the repository's GitHub Pages source from **Deploy from a branch** to **GitHub Actions** (Repository **Settings → Pages → Build and deployment → Source: GitHub Actions**, or via CLI: `gh api -X PUT repos/gdevenyi/gdevenyi.github.io/pages -f build_type=workflow`).
