// sitemap.xml. It is only built once the launch switch is on.
import { site } from '../../site.config';
import { articlePath, experimentPath, getArticles, getExperiments } from '../lib/content';

export const getStaticPaths = () => (site.launched ? [{ params: { file: 'sitemap' } }] : []);

export async function GET() {
  const articles = await getArticles();
  const experiments = await getExperiments();
  const paths = [
    '/',
    ...(articles.length ? ['/writing/'] : []),
    ...articles.map(({ id }) => articlePath(id)),
    ...(experiments.length ? ['/lab/'] : []),
    ...experiments.map(({ id }) => experimentPath(id)),
  ];
  const urls = paths.map((path) => `  <url><loc>${new URL(path, site.url).href}</loc></url>`);
  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join('\n')}\n</urlset>\n`,
    { headers: { 'Content-Type': 'application/xml' } }
  );
}
