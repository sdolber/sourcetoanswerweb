# Source to Answer

A personal site about getting enterprise data ready for AI. Static pages built with [Astro](https://astro.build) from Markdown files. The brief is in `BRIEF.md` and the approved homepage design in `design/homepage.html`.

## Run the site

Needs Node 22.23.4 or newer.

```bash
npm install
npm run dev
```

Drafts show at `http://localhost:4321` with the word "Draft". `npm run build` makes the production site in `dist/` and fails if it finds a draft, a placeholder or a broken internal link. `npm run preview` shows that build.

## Settings

Email, LinkedIn address, site address and the launch switch live in `site.config.ts`. It reads them from Railway variables, or from a local `.env` file (copy `.env.example`), so none are stored here. Until they are set, the site shows fake ones.

## Add an article

Add one file to `src/content/articles/`. The file name becomes the address: `my-title.md` is `/writing/my-title/`.

```md
---
title: "My title"
summary: "One line."
draft: true
date: 2027-01-15
sources:
  - title: "Name of the source"
    by: "Who published it"
    url: "https://example.org/page"
    note: "What I took from it"
---

Text in Markdown. A footnote looks like this.[^1]

![What the picture shows](./picture.png "The caption")

[^1]: The footnote.
```

Set `draft: false` to publish. A published article needs a date and at least one source. In a source, only `title` is required.

## Add an experiment

Add one file to `src/content/experiments/`. Published ones need everything below except `demo`.

```md
---
title: "My experiment"
summary: "One line."
draft: true
date: 2027-01-15
question: "What did I want to find out?"
didntWork: "What I tried first, how it failed, what I changed."
demo: "https://example.org"
code: "https://github.com/me/my-experiment"
---

## What I did

## What happened
```

The "Building next" list on the homepage is `src/content/building-next.yaml`. It shows once an experiment is published.

## Launch

1. On Railway, create a service from this repository. It uses the `Dockerfile`.
2. Set the variables `CONTACT_EMAIL`, `LINKEDIN_URL` and `SITE_URL` (with `https://`). Without `SITE_URL`, the address Railway gives you is used.
3. Set `LAUNCHED` to `true` and redeploy. Until then, every page asks search engines not to index it and there is no sitemap.

Variables are read when the site is built, so redeploy after changing one.
