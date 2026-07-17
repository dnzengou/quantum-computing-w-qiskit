/**
 * Minimal Vercel KV client using its REST API — no @vercel/kv package,
 * zero extra deps. Gracefully degrades when env vars are missing.
 *
 * Env vars (Vercel KV integration sets these automatically):
 *   KV_REST_API_URL
 *   KV_REST_API_TOKEN
 */

const url = process.env.KV_REST_API_URL;
const token = process.env.KV_REST_API_TOKEN;

export const kvEnabled = Boolean(url && token);

async function call(command: string[]): Promise<unknown> {
  if (!kvEnabled) throw new Error('KV_NOT_CONFIGURED');
  const res = await fetch(url!, {
    method: 'POST',
    headers: {
      'authorization': `Bearer ${token}`,
      'content-type': 'application/json',
    },
    body: JSON.stringify(command),
  });
  if (!res.ok) throw new Error(`kv ${res.status}: ${await res.text()}`);
  const json = (await res.json()) as { result?: unknown; error?: string };
  if (json.error) throw new Error(`kv error: ${json.error}`);
  return json.result;
}

// ---- Append-only event log (Redis list) --------------------------------

const EVENTS_KEY = 'qcq:events';
const EVENTS_CAP = 10_000;

export async function pushEvents(events: unknown[]): Promise<number> {
  if (events.length === 0) return 0;
  const payload = events.map((e) => JSON.stringify(e));
  await call(['LPUSH', EVENTS_KEY, ...payload]);
  await call(['LTRIM', EVENTS_KEY, '0', String(EVENTS_CAP - 1)]);
  const len = await call(['LLEN', EVENTS_KEY]);
  return typeof len === 'number' ? len : 0;
}

export async function readEvents(count: number): Promise<unknown[]> {
  const stop = Math.max(0, Math.min(count, EVENTS_CAP) - 1);
  const list = (await call(['LRANGE', EVENTS_KEY, '0', String(stop)])) as string[];
  return list.map((s) => {
    try { return JSON.parse(s); } catch { return { _raw: s }; }
  });
}

// ---- Simple sliding-window rate limit ----------------------------------

const RATE_WINDOW_SEC = 60;
const RATE_LIMIT = 240; // events per learner per window (~4/sec sustained)

export async function checkRateLimit(learner: string): Promise<{ allowed: boolean; remaining: number }> {
  if (!kvEnabled) return { allowed: true, remaining: RATE_LIMIT };
  const key = `qcq:rl:${learner}`;
  const count = (await call(['INCR', key])) as number;
  if (count === 1) {
    await call(['EXPIRE', key, String(RATE_WINDOW_SEC)]);
  }
  return { allowed: count <= RATE_LIMIT, remaining: Math.max(0, RATE_LIMIT - count) };
}
