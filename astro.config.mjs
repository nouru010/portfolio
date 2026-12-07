// @ts-check
import { fileURLToPath } from 'node:url';
import { defineConfig } from 'astro/config';

import tailwindcss from '@tailwindcss/vite';

import react from '@astrojs/react';

import cloudflare from '@astrojs/cloudflare';

import netlify from '@astrojs/netlify';

// Netlify sets NETLIFY=true in its builds; DEPLOY_TARGET=netlify forces it locally.
// Every other build (wrangler, local dev) stays on the Cloudflare Worker.
const onNetlify = process.env.NETLIFY === 'true' || process.env.DEPLOY_TARGET === 'netlify';

/** @returns {string} */
function siteUrl() {
  const { SITE_URL, VERCEL_PROJECT_PRODUCTION_URL, URL } = process.env;
  const raw =
    SITE_URL ||
    (VERCEL_PROJECT_PRODUCTION_URL && `https://${VERCEL_PROJECT_PRODUCTION_URL}`) ||
    URL ||
    'http://localhost:4321';
  // Drop a leading www., whichever source the address came from.
  return raw.replace(/^(https?:\/\/)www\./, '$1');
}

// https://astro.build/config
export default defineConfig({
  // The site's one public address, used for canonical links, the sitemap and share previews.
  // Always the address WITHOUT www: vercel.json sends www.<domain> to <domain>,
  // so search engines see one copy of each page, not two.
  // SITE_URL (set it in the host's environment variables) wins, then the address
  // Vercel or Netlify gives the production build, then localhost for local builds.
  site: siteUrl(),

  vite: {
    plugins: [tailwindcss()],
    // On Netlify there is no Worker runtime: src/lib/netlify-env.ts stands in for
    // 'cloudflare:workers' and reads the same secrets from process.env.
    ...(onNetlify && {
      resolve: {
        alias: {
          'cloudflare:workers': fileURLToPath(new URL('./src/lib/netlify-env.ts', import.meta.url))
        }
      }
    })
  },

  integrations: [react()],
  // The site never uses astro:assets, so skip the on-demand /_image endpoint
  // and its Images binding.
  adapter: onNetlify ? netlify({ imageCDN: false }) : cloudflare({ imageService: 'passthrough' })
});