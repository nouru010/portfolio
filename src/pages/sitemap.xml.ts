// /sitemap.xml: every page in both languages, each listing its other-language twin (hreflang).
import type { APIRoute } from 'astro';
import { defaultLang } from '../i18n/ui';
import { absolute, langs, pagePaths } from '../lib/seo';

export const GET: APIRoute = ({ site, url }) => {
  const base = site ?? url;
  const entries = pagePaths().flatMap((path) =>
    langs.map((lang) => {
      const alternates = [...langs.map((l) => [l, l] as const), ['x-default', defaultLang] as const]
        .map(([hreflang, l]) => `    <xhtml:link rel="alternate" hreflang="${hreflang}" href="${absolute(`/${l}${path}`, base)}"/>`)
        .join('\n');
      return `  <url>\n    <loc>${absolute(`/${lang}${path}`, base)}</loc>\n${alternates}\n  </url>`;
    }),
  );
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${entries.join('\n')}
</urlset>
`;
  return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
