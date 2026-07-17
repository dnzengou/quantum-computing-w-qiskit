import type { APIRoute } from 'astro';
import { kvEnabled, pushEvents, checkRateLimit } from '~/lib/kv';

export const prerender = false;

type TelemetryEvent = {
  ts: number;
  learner: string;
  kind: string;
  props?: Record<string, string | number | boolean>;
};

const MAX_EVENTS_PER_BATCH = 100;
const MAX_KIND_LEN = 64;
const MAX_LEARNER_LEN = 40;

/**
 * MVP telemetry sink.
 * - Rate-limits per anonymous learner id (via Vercel KV if configured).
 * - Persists to KV as an append-only list when configured, else console.
 * - Never blocks the client — 200 with best-effort persistence.
 */
export const POST: APIRoute = async ({ request }) => {
  try {
    const body = await request.json();
    const events = Array.isArray(body?.events) ? body.events : [];
    if (events.length === 0) {
      return json({ ok: true, count: 0, backend: 'noop' });
    }
    if (events.length > MAX_EVENTS_PER_BATCH) {
      return json({ ok: false, error: 'batch too large' }, 413);
    }

    const cleaned: TelemetryEvent[] = [];
    for (const raw of events) {
      const e = sanitize(raw);
      if (e) cleaned.push(e);
    }
    if (cleaned.length === 0) {
      return json({ ok: false, error: 'no valid events' }, 400);
    }

    const firstLearner = cleaned[0]!.learner;
    if (kvEnabled) {
      const rl = await checkRateLimit(firstLearner);
      if (!rl.allowed) {
        return json({ ok: false, error: 'rate limited', remaining: rl.remaining }, 429);
      }
    }

    let backend: 'kv' | 'console' = 'console';
    let length = 0;
    if (kvEnabled) {
      try {
        length = await pushEvents(cleaned);
        backend = 'kv';
      } catch (err) {
        for (const e of cleaned) console.log('[telemetry:kv-fallback]', JSON.stringify(e), String(err));
      }
    } else {
      for (const e of cleaned) console.log('[telemetry]', JSON.stringify(e));
    }

    return json({ ok: true, count: cleaned.length, backend, storeLen: length });
  } catch (err) {
    return json({ ok: false, error: 'bad request', message: String(err) }, 400);
  }
};

export const GET: APIRoute = () =>
  json({
    ok: true,
    hint: 'POST { events: [{ ts, learner, kind, props? }] }',
    kv: kvEnabled ? 'enabled' : 'disabled (set KV_REST_API_URL, KV_REST_API_TOKEN)',
  });

function sanitize(raw: unknown): TelemetryEvent | null {
  if (typeof raw !== 'object' || !raw) return null;
  const o = raw as Record<string, unknown>;
  const ts = typeof o.ts === 'number' && isFinite(o.ts) ? o.ts : Date.now();
  const learner = typeof o.learner === 'string' ? o.learner.slice(0, MAX_LEARNER_LEN) : '';
  const kind = typeof o.kind === 'string' ? o.kind.slice(0, MAX_KIND_LEN) : '';
  if (!learner || !kind) return null;
  const props = typeof o.props === 'object' && o.props ? sanitizeProps(o.props as Record<string, unknown>) : undefined;
  return { ts, learner, kind, props };
}

function sanitizeProps(raw: Record<string, unknown>): Record<string, string | number | boolean> {
  const out: Record<string, string | number | boolean> = {};
  let count = 0;
  for (const [k, v] of Object.entries(raw)) {
    if (count++ >= 20) break;
    const key = String(k).slice(0, 32);
    if (typeof v === 'string') out[key] = v.slice(0, 200);
    else if (typeof v === 'number' && isFinite(v)) out[key] = v;
    else if (typeof v === 'boolean') out[key] = v;
  }
  return out;
}

function json(payload: unknown, status = 200) {
  return new Response(JSON.stringify(payload), {
    status,
    headers: { 'content-type': 'application/json' },
  });
}
