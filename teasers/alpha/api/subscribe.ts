// Waitlist signup → Brevo. Runs as a Vercel Function; the Brevo key stays on the server
declare const process: { env: Record<string, string | undefined> };
// (env BREVO_API_KEY, optional BREVO_LIST_ID, default 2 = "Teaser waitlist").
// Body: { email, source, lang, consent: { version, at, page }, company } (company = honeypot).

const BREVO = 'https://api.brevo.com/v3';
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const LANGS = new Set(['en', 'sr', 'ru']);
const SOURCES = new Set(['teaser-alpha-hero', 'teaser-alpha-footer']);
const ATTRS: Record<string, 'text' | 'date'> = { LANGUAGE: 'text', SIGNUP_DATE: 'date', SIGNUP_SOURCE: 'text', CONSENT_VERSION: 'text' };

const json = (status: number, body: unknown) =>
  new Response(JSON.stringify(body), { status, headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' } });

function brevo(path: string, key: string, init: RequestInit) {
  return fetch(BREVO + path, { ...init, headers: { 'api-key': key, 'Content-Type': 'application/json', Accept: 'application/json' } });
}

// Brevo silently drops attributes the account doesn't have yet, so make sure they exist once per
// cold start (creating one that already exists just returns 400, which we ignore).
let ready: Promise<unknown> | null = null;
async function ensureAttributes(key: string) {
  await Promise.all(Object.entries(ATTRS).map(([name, type]) =>
    brevo(`/contacts/attributes/normal/${name}`, key, { method: 'POST', body: JSON.stringify({ type }) }).catch(() => null)));
}

export async function POST(request: Request): Promise<Response> {
  const key = process.env.BREVO_API_KEY;
  if (!key) return json(503, { ok: false, error: 'not_configured' });
  const host = request.headers.get('host');
  const origin = request.headers.get('origin');
  if (origin && host && new URL(origin).host !== host) return json(403, { ok: false });

  let body: Record<string, unknown>;
  try { body = await request.json(); } catch { return json(400, { ok: false, error: 'bad_json' }); }
  if (typeof body.company === 'string' && body.company) return json(200, { ok: true }); // bot

  const email = String(body.email ?? '').trim().toLowerCase();
  if (email.length > 254 || !EMAIL.test(email)) return json(400, { ok: false, error: 'invalid_email' });
  const lang = LANGS.has(String(body.lang)) ? String(body.lang) : 'en';
  const source = SOURCES.has(String(body.source)) ? String(body.source) : 'teaser-alpha';
  const consent = (body.consent ?? {}) as Record<string, unknown>;
  const version = String(consent.version ?? '').slice(0, 64);

  const contact = JSON.stringify({
    email,
    updateEnabled: true,
    listIds: [Number(process.env.BREVO_LIST_ID ?? 2)],
    attributes: { LANGUAGE: lang.toUpperCase(), SIGNUP_DATE: new Date().toISOString().slice(0, 10), SIGNUP_SOURCE: source, CONSENT_VERSION: version },
  });

  ready ??= ensureAttributes(key);
  await ready;
  const res = await brevo('/contacts', key, { method: 'POST', body: contact });
  if (res.status === 400) {
    console.error('brevo 400', (await res.text()).slice(0, 300));
    return json(400, { ok: false, error: 'rejected' });
  }
  if (res.ok || res.status === 204) return json(200, { ok: true });
  console.error('brevo', res.status, (await res.text()).slice(0, 300));
  return json(502, { ok: false, error: 'upstream' });
}

export function GET(): Response {
  return json(405, { ok: false });
}
