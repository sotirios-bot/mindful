// POST /api/contact — the only server-rendered route (a Vercel serverless function).
// Validates the contact form, blocks spam, and forwards the submission as JSON to a Zapier Catch Hook.
// The webhook URL is read from ZAPIER_WEBHOOK_URL at runtime and never sent to the browser.
import type { APIRoute } from 'astro';

export const prerender = false;

/** Submissions faster than this after the form rendered are treated as bots. */
const MIN_FILL_MS = 3000;
/** Rendered-at stamps older than this are rejected (stale or replayed). */
const MAX_AGE_MS = 1000 * 60 * 60 * 24;

const LIMITS = { name: 100, email: 200, whatsapp: 30, childAge: 20, message: 3000 } as const;
type Field = keyof typeof LIMITS;

export interface ContactResult {
  ok: boolean;
  message: string;
  errors?: Partial<Record<Field, string>>;
}

const json = (status: number, body: ContactResult) =>
  new Response(JSON.stringify(body), { status, headers: { 'content-type': 'application/json', 'cache-control': 'no-store' } });

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_RE = /^\+?[\d\s()-]{8,20}$/;

export function validate(data: Record<string, string>) {
  const errors: Partial<Record<Field, string>> = {};
  const v = (k: Field) => (data[k] ?? '').trim();

  if (!v('name')) errors.name = 'Please enter your name.';
  if (!v('email')) errors.email = 'Please enter your email address.';
  else if (!EMAIL_RE.test(v('email'))) errors.email = 'Please enter a valid email address, like name@example.com.';
  if (!v('whatsapp')) errors.whatsapp = 'Please enter your WhatsApp number.';
  else if (!PHONE_RE.test(v('whatsapp'))) errors.whatsapp = 'Please enter a valid phone number, like +65 9123 4567.';
  if (!v('childAge')) errors.childAge = "Please enter your child's age.";
  if (!v('message')) errors.message = 'Please enter a message.';

  for (const k of Object.keys(LIMITS) as Field[]) {
    if (!errors[k] && v(k).length > LIMITS[k]) errors[k] = `Please keep this under ${LIMITS[k]} characters.`;
  }
  return errors;
}

export const POST: APIRoute = async ({ request }) => {
  let data: Record<string, string>;
  try {
    const type = request.headers.get('content-type') ?? '';
    if (type.includes('application/json')) {
      data = await request.json();
    } else {
      const form = await request.formData();
      data = Object.fromEntries([...form.entries()].map(([k, val]) => [k, String(val)]));
    }
  } catch {
    return json(400, { ok: false, message: 'We could not read your message. Please try again.' });
  }

  // Spam checks. Bots get a normal-looking success so they do not retry; nothing is forwarded.
  const honeypot = (data.company ?? '').trim();
  const startedAt = Number(data.startedAt);
  const elapsed = Date.now() - startedAt;
  if (honeypot || !Number.isFinite(startedAt) || elapsed < MIN_FILL_MS || elapsed > MAX_AGE_MS) {
    return json(200, { ok: true, message: 'Thank you! Your message has been sent.' });
  }

  const errors = validate(data);
  if (Object.keys(errors).length) {
    return json(422, { ok: false, message: 'Please check the highlighted fields.', errors });
  }

  const webhook = import.meta.env.ZAPIER_WEBHOOK_URL ?? process.env.ZAPIER_WEBHOOK_URL;
  if (!webhook) {
    console.error('[contact] ZAPIER_WEBHOOK_URL is not set');
    return json(503, { ok: false, message: 'Our form is not available right now.' });
  }

  const payload = {
    name: data.name.trim(),
    email: data.email.trim(),
    whatsapp: data.whatsapp.trim(),
    childAge: data.childAge.trim(),
    message: data.message.trim(),
    page: (data.page ?? '').slice(0, 300),
    submittedAt: new Date().toISOString(),
    source: 'themindfulcamp.com contact form',
  };

  try {
    const res = await fetch(webhook, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify(payload),
      signal: AbortSignal.timeout(8000),
    });
    if (!res.ok) throw new Error(`Zapier responded ${res.status}`);
  } catch (err) {
    console.error('[contact] forward failed', err);
    return json(502, { ok: false, message: 'Sorry, your message could not be sent.' });
  }

  return json(200, { ok: true, message: 'Thank you! Your message has been sent. We will get back to you soon.' });
};

export const ALL: APIRoute = () =>
  new Response(null, { status: 405, headers: { allow: 'POST' } });
