/** robots.txt: follows the website's setting "Allow search engines" (settings.allowIndexing). */
import type { APIRoute } from 'astro';
import { getSite } from '@/lib/snapshot';
import { siteUrl } from '@/lib/metadata';

export const GET: APIRoute = () => {
  const allow = getSite().settings.allowIndexing !== false;
  const base = siteUrl();
  const lines = ['User-Agent: *', allow ? 'Allow: /' : 'Disallow: /'];
  if (allow && base) lines.push('', `Sitemap: ${base}/sitemap.xml`);
  return new Response(`${lines.join('\n')}\n`, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
