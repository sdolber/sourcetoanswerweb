import rss from '@astrojs/rss';
import { site } from '../../site.config';
import { articlePath, experimentPath, getArticles, getExperiments } from '../lib/content';

export async function GET() {
  const entries = [
    ...(await getArticles()).map(({ id, data }) => ({ link: articlePath(id), ...data })),
    ...(await getExperiments()).map(({ id, data }) => ({ link: experimentPath(id), ...data })),
  ].sort((a, b) => (b.date?.getTime() ?? 0) - (a.date?.getTime() ?? 0));

  return rss({
    title: site.name,
    description: site.description,
    site: site.url,
    items: entries.map(({ link, title, summary, date }) => ({ link, title, description: summary, pubDate: date })),
  });
}
