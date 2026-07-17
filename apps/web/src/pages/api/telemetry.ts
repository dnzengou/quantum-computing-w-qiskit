import type { APIRoute } from 'astro';

export const prerender = false;

type TelemetryEvent = {
  ts: number;
  learner: string;
  kind: string;
  props?: Record<string, string | number | boolean>;
};

const MAX_EVENTS_PER_BATCH = 100;

/**
 * MVP: log events to stdout so they show up in Vercel function logs.
 * Swap for Postgres, BigQuery, or Segment when you have a real data pipeline.
 */
export const POST: APIRoute = async ({ request }) => {
  try {
    const body = await request.json();
    const events = Array.isArray(body?.events) ? body.events : [];
    if (events.length === 0) {
      return new Response(JSON.stringify({ ok: true, count: 0 }), {
        status: 200,
        headers: { 'content-type': 'application/json' },
      });
    }
    if (events.length > MAX_EVENTS_PER_BATCH) {
      return new Response(JSON.stringify({ ok: false, error: 'batch too large' }), {
        status: 413,
        headers: { 'content-type': 'application/json' },
      });
    }
    for (const ev of events as TelemetryEvent[]) {
      // eslint-disable-next-line no-console
      console.log('[telemetry]', JSON.stringify(ev));
    }
    return new Response(JSON.stringify({ ok: true, count: events.length }), {
      status: 200,
      headers: { 'content-type': 'application/json' },
    });
  } catch (err) {
    return new Response(JSON.stringify({ ok: false, error: 'bad request' }), {
      status: 400,
      headers: { 'content-type': 'application/json' },
    });
  }
};

export const GET: APIRoute = () =>
  new Response(JSON.stringify({ ok: true, hint: 'POST { events: [...] }' }), {
    status: 200,
    headers: { 'content-type': 'application/json' },
  });
