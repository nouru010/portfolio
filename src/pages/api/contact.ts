// The contact form posts here. It runs on the Cloudflare Worker (not prerendered)
// and emails the message through Resend.
// Secrets: RESEND_API_KEY and CONTACT_TO (the inbox that gets the messages).
//   Live:  npx wrangler secret put RESEND_API_KEY   (and CONTACT_TO)
//   Local: put both in .dev.vars (git-ignored)
// Abuse limit: wrangler.jsonc binds CONTACT_LIMITER (a few sends per visitor IP
// per minute), so a script cannot spend the Resend quota by looping on this route.
import type { APIRoute } from 'astro';
import { env } from 'cloudflare:workers';

export const prerender = false;

const isEmail = (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
const isPhone = (v: string) => /^\+?[\d\s()-]{7,}$/.test(v);

const json = (status: number, body: Record<string, unknown>) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { 'Content-Type': 'application/json' },
  });

const escape = (s: string) =>
  s.replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

// Control and bidi-override characters could disguise the email subject line.
const plain = (s: string) => s.replace(/[p{Cc}‎‏‪-‮⁦-⁩]/gu, ' ').trim();

// The form is small; anything larger than this is not a real submission.
const MAX_BODY_BYTES = 8 * 1024;

type RateLimiter = { limit(options: { key: string }): Promise<{ success: boolean }> };

export const POST: APIRoute = async ({ request }) => {
  const length = Number(request.headers.get('Content-Length') ?? 0);
  if (length > MAX_BODY_BYTES) return json(413, { error: 'too-large' });

  let data: FormData;
  try {
    data = await request.formData();
  } catch {
    return json(400, { error: 'bad-body' });
  }

  const field = (key: string) => String(data.get(key) ?? '').trim().slice(0, 500);
  const name = field('name');
  const reach = field('reach');
  const need = field('need');
  const lang = field('lang') === 'en' ? 'en' : 'ar';

  // Bots fill the hidden "company" field. Pretend it worked and send nothing.
  if (field('company')) return json(200, { ok: true });

  if (!name || !need || !(isEmail(reach) || isPhone(reach))) {
    return json(400, { error: 'invalid' });
  }

  // One visitor IP gets a few sends per minute. Checked after validation so
  // typos don't use up the allowance; skipped only if the binding is missing.
  const limiter = (env as { CONTACT_LIMITER?: RateLimiter }).CONTACT_LIMITER;
  if (limiter) {
    const ip = request.headers.get('CF-Connecting-IP') ?? 'unknown';
    const { success } = await limiter.limit({ key: ip });
    if (!success) return json(429, { error: 'rate-limited' });
  }

  const { RESEND_API_KEY, CONTACT_TO } = env;
  if (!RESEND_API_KEY || !CONTACT_TO) {
    console.error('contact: RESEND_API_KEY or CONTACT_TO is not set');
    return json(500, { error: 'not-configured' });
  }

  const rows = [
    ['Name', name],
    ['Phone or email', reach],
    ['Needs', need],
    ['Page language', lang],
  ];

  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${RESEND_API_KEY}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      from: 'Portfolio <onboarding@resend.dev>',
      to: [CONTACT_TO],
      ...(isEmail(reach) ? { reply_to: reach } : {}),
      subject: `New message from ${plain(name).slice(0, 80)}`,
      text: rows.map(([k, v]) => `${k}: ${v}`).join('\n'),
      html: `<table>${rows
        .map(([k, v]) => `<tr><th align="left">${k}</th><td>${escape(v)}</td></tr>`)
        .join('')}</table>`,
    }),
  });

  if (!res.ok) {
    // Log only the status: the response body can echo the visitor's message.
    console.error('contact: Resend failed', res.status);
    return json(502, { error: 'send-failed' });
  }
  return json(200, { ok: true });
};
