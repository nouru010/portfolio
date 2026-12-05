// Shared SEO helpers: the list of pages (for the sitemap) and absolute URLs (for tags and JSON-LD).
import { projects } from '../data/projects';
import { languages, type Lang } from '../i18n/ui';

export const langs = Object.keys(languages) as Lang[];

/** Every page that exists in both languages, as the path after /ar or /en. Add new pages here. */
export const pagePaths = (): string[] => [
  '/',
  '/project/',
  '/about/',
  '/contact/',
  '/booking/',
  ...projects.map((project) => `/project/${project.slug}/`),
];

/** Absolute URL on this site. `site` comes from astro.config.mjs (Netlify fills it in). */
export const absolute = (path: string, site: URL) => new URL(path, site).href;

/** The JSON-LD id of the site owner, so every page can point at the same person. */
export const personId = (site: URL) => absolute('/#person', site);

/** Turns data into a JSON-LD script body that cannot close its own <script> tag early. */
export const jsonLd = (data: unknown) => JSON.stringify(data).replace(/</g, '\\u003c');
