import type { APIContext } from 'astro';
import { site } from '../../../site.config';
import { getArticles, getExperiments } from '../../lib/content';
import { shareImage } from '../../lib/share-image';

export async function getStaticPaths() {
  const entries = (folder: string, list: { id: string; data: { title: string } }[]) =>
    list.map(({ id, data }) => ({ params: { image: `${folder}/${id}` }, props: { title: data.title } }));
  return [
    { params: { image: 'home' }, props: { title: 'Good answers start with good data.' } },
    ...entries('writing', await getArticles()),
    ...entries('lab', await getExperiments()),
  ];
}

export async function GET({ props }: APIContext<{ title: string }>) {
  return new Response(await shareImage(props.title, site.name), { headers: { 'Content-Type': 'image/png' } });
}
