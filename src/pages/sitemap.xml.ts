/** sitemap.xml: every address, when SITE_URL (or the host) says where the site is published; empty otherwise. */
import type { APIRoute } from 'astro';
import { allRoutes } from '@/lib/snapshot';
import { escapeHtml, pageHref } from '@/lib/content';
import { siteUrl } from '@/lib/metadata';

export const GET: APIRoute = () => {
  const base = siteUrl();
  const urls = base ? Object.values(allRoutes()).flatMap((list) => Object.keys(list).map((address) => base + pageHref(address))) : [];
  const xml = '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'
    + urls.map((url) => `<url>\n<loc>${escapeHtml(encodeURI(url))}</loc>\n</url>`).join('\n')
    + '\n</urlset>\n';
  return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
