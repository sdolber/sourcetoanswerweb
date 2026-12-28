// Runs after every build and fails it if something slipped through:
// drafts, placeholders, broken internal links, or files loaded from other sites.
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { basename, join, relative, sep } from 'node:path';
import { parse } from 'yaml';

const dist = 'dist';
const problems = [];
const report = (file, message) => problems.push(`${file}: ${message}`);

if (!existsSync(join(dist, 'index.html'))) {
  console.error('No build found. Run "npm run build" first.');
  process.exit(1);
}

const filesIn = (dir) =>
  readdirSync(dir, { recursive: true, withFileTypes: true })
    .filter((entry) => entry.isFile())
    .map((entry) => relative(dir, join(entry.parentPath, entry.name)).split(sep).join('/'));

const decode = (text) =>
  text
    .replace(/&#x([0-9a-f]+);/gi, (_, code) => String.fromCodePoint(parseInt(code, 16)))
    .replace(/&#(\d+);/g, (_, code) => String.fromCodePoint(Number(code)))
    .replace(/&quot;/g, '"')
    .replace(/&apos;/g, "'")
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&amp;/g, '&');

const files = filesIn(dist);
const read = (file) => readFileSync(join(dist, file), 'utf8');
const documents = files
  .filter((file) => /\.(html|xml|txt)$/.test(file))
  .map((file) => ({ file, raw: read(file), text: decode(read(file)) }));
const pages = documents.filter(({ file }) => file.endsWith('.html'));

// 1. Drafts: no page, no share image, no mention of the title, no images.
let drafts = 0;
for (const [folder, section] of [['articles', 'writing'], ['experiments', 'lab']]) {
  const base = join('src/content', folder);
  for (const file of filesIn(base).filter((name) => name.endsWith('.md'))) {
    const source = readFileSync(join(base, file), 'utf8');
    const entry = parse(source.match(/^---\r?\n([\s\S]*?)\r?\n---/)?.[1] ?? '') ?? {};
    if (entry.draft === false) continue;
    drafts++;
    const id = file.replace(/\.md$/, '').toLowerCase();
    for (const built of files) {
      if (built.startsWith(`${section}/${id}/`) || built === `share/${section}/${id}.png`) report(built, `built from the draft ${file}`);
    }
    for (const { file: built, text } of documents) {
      if (entry.title && text.includes(entry.title)) report(built, `mentions the draft "${entry.title}"`);
      if (text.includes(`/${section}/${id}/`)) report(built, `links to the draft ${file}`);
    }
    for (const [, image] of source.matchAll(/!\[[^\]]*\]\((\S+?)(?:\s+"[^"]*")?\)/g)) {
      const name = basename(image).replace(/\.\w+$/, '');
      const inUse = documents.some(({ text }) => text.includes(`/${name}.`));
      const copy = files.find((built) => basename(built).startsWith(`${name}.`));
      if (copy && !inUse) report(copy, `image from the draft ${file}`);
    }
  }
}

// 2. Placeholders such as [DATE], outside code samples.
for (const { file, text, raw } of documents) {
  const words = file.endsWith('.html') ? decode(raw.replace(/<(script|style|pre|code)\b[\s\S]*?<\/\1>/g, '')) : text;
  for (const [match] of words.matchAll(/\[[A-Z][A-Z ]{2,}[^\]\n]*\]|\blorem ipsum\b|\bTODO\b|\bTBD\b/gi)) {
    if (match.startsWith('[') && !/^\[[A-Z][A-Z ]{2,}/.test(match)) continue;
    report(file, `placeholder ${match}`);
  }
}

// 3. Internal links, images and #anchors that lead nowhere, and third-party files.
const known = new Set(files);
const siteUrl = read('index.html').match(/<meta property="og:url" content="([^"]+)"/)?.[1];
const origin = siteUrl && new URL(siteUrl).origin;
const idsOf = new Map(pages.map(({ file, raw }) => [file, new Set([...raw.matchAll(/\sid="([^"]+)"/g)].map((m) => decode(m[1])))]));

const checkUrl = (file, value) => {
  const here = new URL(file.replace(/index\.html$/, ''), `${origin}/`);
  let url;
  try {
    url = new URL(value, here);
  } catch {
    return report(file, `not a valid address: ${value}`);
  }
  if (url.origin !== origin) return;
  let target = decodeURIComponent(url.pathname).slice(1);
  if (target === '' || target.endsWith('/')) target += 'index.html';
  if (!known.has(target)) return report(file, `broken link to ${value}`);
  const anchor = decodeURIComponent(url.hash.slice(1));
  if (anchor && idsOf.has(target) && !idsOf.get(target).has(anchor)) report(file, `link to a missing section: ${value}`);
};

for (const { file, raw } of pages) {
  const html = raw.replace(/<(pre|script)\b[\s\S]*?<\/\1>/g, '');
  for (const [, , value] of html.matchAll(/\s(href|src|content)="((?:https?:|\/|#|\.)[^"]*)"/g)) checkUrl(file, decode(value));
  for (const [, set] of html.matchAll(/\ssrcset="([^"]+)"/g)) {
    for (const part of set.split(/,\s+/)) checkUrl(file, decode(part.trim().split(/\s+/)[0]));
  }
  const loaded = [
    ...raw.matchAll(/<(?:script|img|iframe|video|audio|source)\b[^>]*\s(?:src|srcset)="((?:https?:)?\/\/[^"]+)"/g),
    ...raw.matchAll(/<link\b(?=[^>]*rel="(?:stylesheet|preload|modulepreload|icon|preconnect)")[^>]*\shref="((?:https?:)?\/\/[^"]+)"/g),
  ];
  for (const [, value] of loaded) report(file, `loads a file from another site: ${value}`);
}
for (const file of files.filter((name) => name.endsWith('.css'))) {
  if (/url\(["']?(?:https?:)?\/\//.test(read(file))) report(file, 'loads a file from another site');
}
for (const { file, text } of documents.filter(({ file }) => file.endsWith('.xml'))) {
  for (const [, url] of text.matchAll(/<(?:loc|link)>([^<]+)</g)) checkUrl(file, url);
}

// 4. The launch switch: a hidden site has no sitemap and says noindex everywhere.
const homeHidden = /<meta name="robots" content="noindex"/.test(read('index.html'));
if (homeHidden) {
  if (known.has('sitemap.xml')) report('sitemap.xml', 'exists although the site is not launched');
  for (const { file, raw } of pages) if (!/<meta name="robots" content="noindex"/.test(raw)) report(file, 'is missing noindex');
} else if (!known.has('sitemap.xml')) report('sitemap.xml', 'is missing although the site is launched');

if (problems.length) {
  console.error(`\nBuild check failed:\n${[...new Set(problems)].map((problem) => `  - ${problem}`).join('\n')}\n`);
  process.exit(1);
}
console.log(`Build check passed: ${pages.length} pages, ${drafts} drafts left out, search engines ${homeHidden ? 'told to stay away' : 'welcome'}.`);
