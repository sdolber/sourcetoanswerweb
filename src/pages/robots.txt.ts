import { site } from '../../site.config';

// Before launch every page carries a "noindex" tag. Crawlers have to be let in
// to see it, so nothing is blocked here.
export const GET = () =>
  new Response(`User-agent: *\nAllow: /\n${site.launched ? `\nSitemap: ${new URL('/sitemap.xml', site.url).href}\n` : ''}`);
