
[![ko-fi](https://ko-fi.com/img/githubbutton_sm.svg)](https://ko-fi.com/Q5Q81SLST0)


# Programming a Quantum Computer with Qiskit

A hands-on tour of quantum computing with Qiskit, paired with a browser-native quantum Game of Life so learners can build intuition for superposition, probability fields, and emergence before touching a circuit.

## Live site

- **Home** — https://dnzengou.github.io/quantum-computing-w-qiskit/
- **Curriculum** — https://dnzengou.github.io/quantum-computing-w-qiskit/learn/
- **Quantum Lab (Qonway)** — https://dnzengou.github.io/quantum-computing-w-qiskit/apps/qonway/

Mobile-first, shared header/footer, Apache-2.0. Deployed by `.github/workflows/pages.yml` — it bundles `site/` (landing + curriculum) with `apps/qonway/` (the lab) and publishes on every push to `main`.

## Learn in two tracks

1. **Notebooks** — four Jupyter notebooks under `notebooks/`: gate fundamentals, Bernstein-Vazirani, Grover's search, and portfolio optimization with QAOA. Open any one on GitHub, run locally (`pip install qiskit`), or in Colab.
2. **Interactive lab — Qonway** — zero-install browser app. Draw cells, drop named patterns, toggle quantum probability-field mode, share a seed via native share sheet or `#seed=<RLE>`, flip to a 3D voxel view where cell height encodes probability. Lazy-loads Three.js only on 3D toggle. Keys (desktop): `Space` play · `N` step · `C` clear · `R` randomize · `Q` quantum · `3` 3D · `?` guide.

Qonway is Apache-2.0, originally built at Qiskit Camp Madrid 2019 (upstream: [`dnzengou/evo-qonwaygameolife`](https://github.com/dnzengou/evo-qonwaygameolife)).

## For agents / AI crawlers

- `site/llms.txt` — machine-readable site summary with deep-link conventions
- `site/sitemap.xml` + `site/robots.txt` — explicit allowlist for GPTBot, ClaudeBot, PerplexityBot, Google-Extended, Applebot-Extended, Meta-ExternalAgent
- JSON-LD on every page: Organization, WebSite, Course, WebApplication, FAQPage

## Basis state's Bloch sphere
![bloch sphere](img/bloch-sphere_spin-state.png)

## Hadamard gate (H)
![QC Identity Gate](img/identity-gate_qc.png)

## Bloch sphere of a three-qubits circuit with H-gate
![ 3 quibits circuit statevector](img/statevector-three-qc-circuit-w-hgate.png)

## Bernstein-Vaziran algorithm
![QC Identity Gate](img/Bernstein-Vazirani.png)

