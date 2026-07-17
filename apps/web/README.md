# Quantum Computing with Qiskit — Interactive MOOC (Astro + Vercel)

Lightweight, interactive delivery layer for the [MOOC design package](../../outputs/Quantum-Computing-with-Qiskit/). Built with Astro + MDX + React islands. Ships minimal JS (only the interactive widgets hydrate), targets < 100 KB first-paint on cold module load.

## Stack

- **Astro 4** — content islands, hybrid rendering (static pages, edge-rendered API routes)
- **MDX** — one file per module, interactive components inline
- **React (islands only)** — MCQ, Prediction, ARM drill, SkillOpt bar, Bloch sphere, Colab links
- **nanostores** — 1 KB reactive state, persisted to `localStorage`
- **Tailwind** — palette matches the deck (`navy`, `teal`, `gold`, `body`)
- **Vercel adapter** — serverless functions for telemetry

## Pedagogy baked in

- **RRSS ladder** — every assessment tagged `recall | recognize | solve | synthesize`. See `src/lib/pedagogy.ts`.
- **ARM cycle** — each module opens with an anchor→retrieve→master drill (`<ARMDrill/>` island), re-plays until 3-in-a-row.
- **SkillOpt** — per-skill Elo-style rating stored client-side; gates M11 access.
- **KafCade** — module manifest declares `prereqs`, next-module recommendations render from the graph.

## Run locally

```bash
cd apps/web
npm install
npm run dev
# → http://localhost:4321
```

## Build

```bash
npm run build       # typecheck + build to dist/
npm run preview     # preview the built site
```

## Deploy to Vercel

Point Vercel at this directory (`apps/web`) — the `vercel.json` here sets the correct framework and build command. Or:

```bash
npx vercel deploy    # dev preview
npx vercel deploy --prod
```

### Environment variables

All optional. Sensible fallbacks everywhere.

| Var | Purpose | Fallback |
|---|---|---|
| `KV_REST_API_URL`, `KV_REST_API_TOKEN` | Persist telemetry events to Vercel KV (Redis-backed list, capped at 10 000). Set by adding the Vercel KV integration to your project. | Log events to Vercel function stdout. |
| `TELEMETRY_ADMIN_TOKEN` | Enables the `/api/telemetry/export` endpoint (Bearer-token gated). Rotate periodically. | Endpoint returns 501. |

### Telemetry endpoints

| Route | Method | Purpose |
|---|---|---|
| `/api/telemetry` | POST | Batched event ingest. Rate-limited to 240 events/learner/min when KV is on. |
| `/api/telemetry` | GET | Health check + backend status. |
| `/api/telemetry/export` | GET | NDJSON dump of the last N (≤10 000) events. Admin-token gated. |

Export a recent batch:

```bash
curl -H "Authorization: Bearer $TELEMETRY_ADMIN_TOKEN" \
     "https://<your-app>.vercel.app/api/telemetry/export?count=1000" \
     > events.ndjson
```

Pipe to jq for analysis:

```bash
jq -r '.kind' events.ndjson | sort | uniq -c | sort -rn
```

## Structure

```
apps/web/
├── src/
│   ├── content/
│   │   ├── config.ts               ← schema for modules
│   │   └── modules/
│   │       ├── m0.mdx              ← full: Cold Start (Bell state in 90s)
│   │       ├── m1.mdx              ← full: Complex Numbers, Vectors, Dirac
│   │       ├── m2.mdx              ← full: Qubit, Bloch, Basis States
│   │       └── m3.mdx … m12.mdx    ← stubs with frontmatter
│   ├── layouts/
│   │   ├── Base.astro
│   │   └── Module.astro
│   ├── components/                  ← .astro (server-only)
│   │   ├── SlideFrame.astro
│   │   ├── CourseMap.astro
│   │   ├── Nav.astro
│   │   └── CodeBlock.astro
│   ├── islands/                     ← .tsx (hydrated on-demand)
│   │   ├── MCQ.tsx
│   │   ├── Prediction.tsx
│   │   ├── ARMDrill.tsx
│   │   ├── SkillOpt.tsx
│   │   ├── Bloch.tsx                ← draggable 3D-lite Bloch sphere
│   │   ├── TensorViz.tsx            ← live Kronecker product visualizer
│   │   ├── ColabLink.tsx
│   │   ├── Reflection.tsx
│   │   └── ProgressTracker.tsx
│   ├── lib/
│   │   ├── store.ts                 ← nanostores + localStorage
│   │   ├── pedagogy.ts              ← RRSS + ARM helpers
│   │   ├── telemetry.ts             ← POST to /api/telemetry
│   │   └── kv.ts                    ← Vercel KV REST client (env-gated)
│   ├── pages/
│   │   ├── index.astro              ← landing + course map
│   │   ├── m/[slug].astro           ← module renderer
│   │   └── api/telemetry.ts         ← Vercel edge function
│   └── styles/global.css
├── astro.config.mjs
├── tailwind.config.mjs
├── vercel.json
└── tsconfig.json
```

## Performance budget

- First-paint HTML < 30 KB per module
- Hydrated JS < 40 KB (islands only)
- Total transferred on landing page < 100 KB (excluding fonts)

Verify with `npm run build && npx lighthouse http://localhost:4321`.
