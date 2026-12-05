// /robots.txt: allow everything and point search engines at the sitemap.
import type { APIRoute } from 'astro';
import { absolute } from '../lib/seo';

export const GET: APIRoute = ({ site, url }) =>
  new Response(`User-agent: *\nAllow: /\n\nSitemap: ${absolute('/sitemap.xml', site ?? url)}\n`, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
