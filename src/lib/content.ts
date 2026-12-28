import { getCollection, type CollectionEntry } from 'astro:content';

type Entry = CollectionEntry<'articles'> | CollectionEntry<'experiments'>;

/** Drafts show while running locally and never in a production build. */
const visible = ({ data }: Entry) => import.meta.env.DEV || !data.draft;

/** Newest first. Drafts without a date go on top. */
const newestFirst = (a: Entry, b: Entry) =>
  (b.data.date?.getTime() ?? Infinity) - (a.data.date?.getTime() ?? Infinity) || a.id.localeCompare(b.id);

export const getArticles = async () => (await getCollection('articles', visible)).sort(newestFirst);
export const getExperiments = async () => (await getCollection('experiments', visible)).sort(newestFirst);

export const articlePath = (id: string) => `/writing/${id}/`;
export const experimentPath = (id: string) => `/lab/${id}/`;

export function readingTime(markdown = '') {
  const words = markdown.split(/\s+/).filter(Boolean).length;
  return `${Math.max(1, Math.round(words / 220))} min read`;
}
