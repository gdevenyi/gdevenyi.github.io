# gabriel.devenyi.ca

Source for [gabriel.devenyi.ca](https://gabriel.devenyi.ca). Built with **Astro** and **Tailwind CSS**, and deployed to GitHub Pages with GitHub Actions.

## Data Sync

Publications, invited talks, bibliometrics, software stats, and CV PDFs come from [`gdevenyi/curriculumvitae`](https://github.com/gdevenyi/curriculumvitae):

- `scripts/sync-data.mjs` downloads the Paperpile `.bib` files (`papers.bib`, `preprints.bib`, `datasets.bib`, `patents.bib`, `invited.bib`, `contributed.bib`), `pub_stats.tex`, `software_stats.tex`, `cv.pdf`, and `cv-short.pdf`, plus GitHub metadata for featured personal and consulting repositories.
- Committed snapshots (`src/data/synced-cv.json` and `public/files/*.pdf`) act as an offline fallback, so local and CI builds pass even if a remote fetch fails.
- `.github/workflows/deploy.yml` runs on every push to `master`, every Monday at `06:15 UTC`, and on manual `workflow_dispatch`.

## Local Development

```bash
npm install
npm run sync      # refresh data from gdevenyi/curriculumvitae and GitHub
npm run dev       # start local dev server at http://localhost:4321
npm run check     # run TypeScript and Astro checks
npm run build     # build static site to ./dist
npm run preview   # preview ./dist locally
```

## Add a Post

Create a Markdown file in `src/content/posts/` with this frontmatter:

```yaml
---
title: "Post Title"
date: 2026-12-21
permalink: "2026/12/post-slug"
description: "Short summary for the archive page and RSS feed."
tags:
  - neuroimaging
---
```

The RSS feed at `/feed.xml` updates on the next build and feeds [`gdevenyi/gdevenyi`](https://github.com/gdevenyi/gdevenyi)'s daily blog-post workflow.

## GitHub Pages Configuration

This repository deploys with GitHub Actions (`build_type: workflow` under **Settings → Pages → Build and deployment → Source: GitHub Actions**).
