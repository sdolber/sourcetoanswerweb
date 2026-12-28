# Source to Answer: website brief

## What this is

A personal site where I publish articles and working experiments about getting enterprise data ready for AI. I'm Sebastian, a solutions architect. The site runs on one idea: **every answer should show where it came from.**

It is a personal publication, not a business. Don't add a services page, pricing, "hire me", ads, sponsorships, payments, newsletter signup or a company name. Don't name my employer anywhere, including code, comments and metadata.

## The design

`design/homepage.html` is the approved homepage. Open it in a browser at desktop and phone width before you start, and click through the number at the top.

Match it closely: layout, type, color, spacing, copy and behavior. It is a reference, so rebuild it as clean components instead of copying its inline styles. Where this brief and the file disagree, follow this brief.

- **Fonts:** Schibsted Grotesk for everything, Spline Sans Mono only for table and field names. Self-host both.
- **Colors:** background `#F0F3EF`, text `#11201B`, softer text `#42514B`, small text `#4E5D57`, green `#0F5A47`, white panels, rust `#A63A0C` only for things that went wrong. On the dark panel: text `#C3D1CB`, dotted underline `#7FD1B5`, alert `#FFB38A`.
- **The line:** a thin green line runs down the page, with a dot at each section, and ends at my bio under "And this is the source." It is the main visual idea, so keep it at every width.
- **The number:** tapping 48,210 steps back through definition, pipeline and sources until two systems disagree. It must work with a keyboard and a screen reader, and the page must still make sense without JavaScript.

For pages the design doesn't cover, extend the same style. Don't add gradients, stock photos, icons for decoration, scroll effects or cards with a colored edge.

## Pages

1. **Home:** as designed.
2. **Writing:** list of articles, newest first.
3. **Article:** comfortable reading width, date, reading time, code blocks, tables, images with captions, footnotes. End each article with a "Sources" list, taken from structured fields in the article file. It's the site's promise, so make it look good.
4. **Lab:** list of experiments.
5. **Experiment:** the question, what I did, what happened, **what didn't work**, and links to the demo and code.
6. **404.**

About and contact stay on the homepage, as designed.

## Content

Articles and experiments are Markdown files in the repository. I should be able to publish by adding one file, with no code changes. Give each a `draft` setting. Drafts show when I run the site locally and never in the production build, its feed or its sitemap.

Create these as drafts, with the title and a one-line summary only. Don't write the articles, and don't invent results, dates, quotes or numbers.

- Article: "A bigger context window won't tell you what a customer is". More documents don't settle which definition is right.
- Article: "Your AI problem is probably a data problem". The ways good projects stall before the model is ever the issue.
- Experiment: "Which customer do you mean?". The same 10 questions about a made-up company, asked four ways, to see if an ontology helps.

The titles in the design are examples. On the real homepage, Writing and Lab show whatever is published. Make both look right with zero, one or many entries, and hide a section and its menu link when it has nothing published. Never show bracketed placeholders in a production build. "Building next" is a short list I can edit in one place.

Copy rules: plain words, no em dashes, no hype. Use the copy in the design as written.

## How to build it

- Static site with Astro and TypeScript. If you think something else fits better, tell me why before you start.
- As little JavaScript as possible. The number at the top is probably the only thing that needs any.
- Hosted on Railway. The experiment "Which customer do you mean?" is a separate Python app with its own address, so only link to it.
- RSS feed, sitemap, page titles and descriptions, and share images made from the article title in the site's style.
- No analytics, cookies or third-party requests.
- One settings file for email, LinkedIn address, site address and the launch switch.
- **Launch switch, off by default.** While it's off, tell search engines not to index any page, and leave out the sitemap.

## Don't

- Don't deploy, push to a remote, buy or connect a domain, or create accounts. I'll do that when I'm ready.
- Don't put keys or personal details in the repository.

## Done when

- The homepage matches the design at 1280 and 390 pixels wide. Take screenshots of both, compare them side by side and fix the differences before you show me.
- Nothing scrolls sideways at 320 pixels.
- You can use the whole site with only a keyboard, text contrast meets WCAG AA, and motion respects the reduced-motion setting.
- The production build has no drafts, placeholders or broken links. Add an automated check for this.
- Lighthouse scores 95 or higher in every category on the homepage and one article, tested with a temporary sample article that you remove afterwards. The launch switch lowers the SEO score on purpose, so test with it on.
- The README explains, in a few lines each, how to run the site, add an article, add an experiment, and launch.

## Ask me first

- The email address and LinkedIn link to show
- Anything in this brief that is unclear or that you'd do differently
