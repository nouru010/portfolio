// The Worker's entry point. It sends plain-HTTP visitors to the HTTPS address,
// marks HTTPS answers with HSTS, and hands everything else to Astro's handler.
// wrangler.jsonc sets assets.run_worker_first so this also runs for the
// prerendered pages, which would otherwise be served without the Worker.
import { handle } from '@astrojs/cloudflare/handler';

const LOCAL_HOSTS = new Set(['localhost', '127.0.0.1', '[::1]']);
const HSTS = 'max-age=31536000';

// Safe on every page: no framing by other sites, no MIME sniffing, and only the
// origin (not the full path) in the Referer sent to other sites.
const SECURITY_HEADERS: Record<string, string> = {
  'X-Content-Type-Options': 'nosniff',
  'X-Frame-Options': 'DENY',
  'Content-Security-Policy': "frame-ancestors 'none'",
  'Referrer-Policy': 'strict-origin-when-cross-origin',
};

type HandleArgs = Parameters<typeof handle>;

export default {
  async fetch(request: HandleArgs[0], env: HandleArgs[1], context: HandleArgs[2]) {
    const url = new URL(request.url);
    const isLocal = LOCAL_HOSTS.has(url.hostname);

    if (url.protocol === 'http:' && !isLocal) {
      url.protocol = 'https:';
      return Response.redirect(url.toString(), 301);
    }

    const response = await handle(request, env, context);

    // Responses from the assets binding have read-only headers: copy first.
    const secured = new Response(response.body, response);
    for (const [name, value] of Object.entries(SECURITY_HEADERS)) {
      if (!secured.headers.has(name)) secured.headers.set(name, value);
    }
    if (!isLocal) secured.headers.set('Strict-Transport-Security', HSTS);
    return secured;
  },
};
