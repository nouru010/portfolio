// Netlify builds alias 'cloudflare:workers' to this file (see astro.config.mjs),
// so src/pages/api/contact.ts reads its secrets the same way on both hosts.
// Set RESEND_API_KEY and CONTACT_TO in Netlify's environment variables.
// There is no CONTACT_LIMITER here: on Netlify the form has no per-IP limit.
export const env = process.env;
