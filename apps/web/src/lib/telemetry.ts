import { getLearnerId } from './store';

/**
 * Lightweight telemetry client. Batches events in memory, flushes on
 * visibilitychange or every 5s. No PII beyond the anonymous learner id.
 * If the endpoint is unreachable the events are dropped silently — this
 * is opt-in metrics, not durable state.
 */

export type TelemetryEvent = {
  ts: number;
  learner: string;
  kind: string;
  props?: Record<string, string | number | boolean>;
};

const queue: TelemetryEvent[] = [];
let flushTimer: ReturnType<typeof setTimeout> | null = null;

const FLUSH_INTERVAL = 5000;
const ENDPOINT = '/api/telemetry';

export function track(kind: string, props?: TelemetryEvent['props']) {
  if (typeof window === 'undefined') return;
  queue.push({
    ts: Date.now(),
    learner: getLearnerId(),
    kind,
    props,
  });
  scheduleFlush();
}

function scheduleFlush() {
  if (flushTimer) return;
  flushTimer = setTimeout(flush, FLUSH_INTERVAL);
}

async function flush() {
  flushTimer = null;
  if (queue.length === 0) return;
  const batch = queue.splice(0, queue.length);
  try {
    await fetch(ENDPOINT, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ events: batch }),
      keepalive: true,
    });
  } catch {
    // dropped — no retry loop for opt-in analytics
  }
}

if (typeof window !== 'undefined') {
  window.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'hidden') flush();
  });
  window.addEventListener('pagehide', () => {
    flush();
  });
}
