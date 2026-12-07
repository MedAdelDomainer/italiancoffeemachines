import rss from '@astrojs/rss';
import { getCollection } from 'astro:content';
import { SITE } from '../config/site';

export async function GET(context: { site: URL }) {
  const guides = await getCollection('guides');
  return rss({
    title: `${SITE.name} — Guides`,
    description: SITE.tagline,
    site: context.site,
    items: guides
      .sort((a, b) => b.data.updated.localeCompare(a.data.updated))
      .map((g) => ({
        title: g.data.title,
        description: g.data.description,
        pubDate: new Date(g.data.published),
        link: `/guides/${g.id}/`,
      })),
  });
}
