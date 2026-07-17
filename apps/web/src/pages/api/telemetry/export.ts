import type { APIRoute } from 'astro';
import { kvEnabled, readEvents } from '~/lib/kv';

export const prerender = false;

/**
 * Secret-gated export of the last N events as NDJSON.
 * Usage: curl -H "Authorization: Bearer $TELEMETRY_ADMIN_TOKEN" \
 *          "https://…/api/telemetry/export?count=1000"
 *
 * The comparison is constant-time to avoid trivial timing side-channels.
 */
export const GET: APIRoute = async ({ request, url }) => {
  const expected = process.env.TELEMETRY_ADMIN_TOKEN;
  if (!expected) {
    return json({ ok: false, error: 'export disabled — set TELEMETRY_ADMIN_TOKEN' }, 501);
  }
  const provided = (request.headers.get('authorization') || '').replace(/^Bearer\s+/i, '');
  if (!provided || !safeEqual(provided, expected)) {
    return json({ ok: false, error: 'unauthorized' }, 401);
  }
  if (!kvEnabled) {
    return json({ ok: false, error: 'KV not configured — nothing to export' }, 501);
  }
  const countParam = Number(url.searchParams.get('count') ?? 500);
  const count = Math.max(1, Math.min(10_000, Number.isFinite(countParam) ? countParam : 500));
  const events = await readEvents(count);
  const ndjson = events.map((e) => JSON.stringify(e)).join('\n');
  return new Response(ndjson, {
    status: 200,
    headers: {
      'content-type': 'application/x-ndjson',
      'content-disposition': `attachment; filename="qcq-events-${Date.now()}.ndjson"`,
      'x-count': String(events.length),
    },
  });
};

function json(payload: unknown, status = 200) {
  return new Response(JSON.stringify(payload), {
    status,
    headers: { 'content-type': 'application/json' },
  });
}

function safeEqual(a: string, b: string): boolean {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return diff === 0;
}
