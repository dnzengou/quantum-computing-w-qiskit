# Quantum Computing with Qiskit — MOOC Architecture

## Course summary
A 12-module studio that takes a working software engineer from complex numbers to running a portfolio optimizer on a quantum simulator in under 18 hours of focused work. Every module ends with executable Qiskit code the learner has typed, run, and debugged themselves — not watched. The course is orchestrated by EvoMetaClaw: assessment telemetry rewires the recommended path in real time so no two learners see the same sequence twice.

## Target learner profile
- **Role**: Working software/data engineer, quant, or ML practitioner. Some CS background, comfortable in Python.
- **Prereqs held**: Linear algebra to matrix multiplication; basic NumPy; comfort with Jupyter.
- **Prereqs NOT assumed**: Quantum mechanics, complex analysis beyond high-school algebra, Dirac notation, tensor calculus.
- **Motivation**: Wants a defensible engineering skill before quantum-cloud pricing collapses (2027-2029 window). Not a physicist. Doesn't want a textbook.
- **Time budget**: 6–8 weeks at ~2.5h/week, or a 3-day sprint.
- **Success signal**: Ships a working Grover search and a 4-asset VQE portfolio optimizer, explains the Bell-state measurement correlation without a script.

## Delivery frameworks applied

| Framework | Role in this course |
|---|---|
| **KafCa (E + Im + Bl)** | Every module opens with **Explain** (3-min narrated concept), moves to **Immerse** (guided Qiskit REPL), closes with **Blueprint** (learner builds from a spec). |
| **KafCade** | Modules cascade — every module's Blueprint asset becomes an input primitive for the next module's Immerse. State compounds. |
| **B + P + D** | Build → Practice → Deploy loop inside each module. No module ends without deployable code. |
| **RRSS** | Assessment ladder: **Recall** (flashcards) → **Recognize** (MCQ) → **Solve** (code repair) → **Synthesize** (open build). SkillOpt gates progression. |
| **ARM** | **Anchor** (prior-module callback) → **Retrieve** (5-question spaced quiz) → **Master** (adaptive drill until 3-of-3 streak). Fires at start of every module. |
| **EvoMetaClaw** | Meta-adaptive engine. Reads learner trajectory (time-on-task, error mode, hint-consumption, RRSS score) and rewrites the next 3 modules' difficulty, examples, and asset selection. |
| **SkillOpt** | Per-skill Elo-style rating. Learner cannot advance past a module until their SkillOpt score on that module's target skill crosses the threshold. Failure re-routes to remediation micro-lessons, not repeat modules. |

## Module map

### Module 0 — Cold Start: "Your First Bell State in 90 Seconds"
**Purpose**: Immediate-gratification micro-win. Learner installs Qiskit, pastes 6 lines, sees entanglement histogram. Pure dopamine hit before any theory.
**Outcomes** (Bloom):
- **Apply** an entangling circuit using pre-written Qiskit code.
- **Interpret** a measurement histogram showing 50/50 |00⟩ / |11⟩ correlation.
- **Predict** what would happen if the CNOT were removed.
**Key concepts**: Circuit, gate, measurement, histogram.
**Hands-on**: Copy-paste-run in Colab. Change one gate. Observe delta.
**Assessment**: RRSS-R (Recognize) — "Which histogram shows entanglement?" 3 options.
**KafCade output**: Working Colab notebook with saved credentials → primitive for Module 1.

### Module 1 — Complex Numbers, Vectors, Dirac Notation
**Outcomes**:
- **Compute** inner products of complex vectors using NumPy.
- **Translate** between column-vector notation and Dirac ket notation.
- **Explain** why the norm must equal 1 for a valid quantum state.
**Key concepts**: Complex conjugate, norm, bra ⟨A|, ket |B⟩, inner product, tensor product ⊗.
**Hands-on**: Rewrite `notebooks/Programming_a_Quantum_Computer_with_Qiskit_IBM_SDK.ipynb` Task One cells from memory. Verify ‖ψ‖ = 1 for three states.
**Assessment**: RRSS-S (Solve) — repair 3 broken inner-product cells.
**KafCade output**: Learner's own `linalg_helpers.py` used in Modules 2+.

### Module 2 — The Qubit, Bloch Sphere, Basis States
**Outcomes**:
- **Diagram** the six cardinal Bloch-sphere states from a state vector.
- **Justify** why |ψ⟩ = α|0⟩ + β|1⟩ requires |α|² + |β|² = 1.
- **Construct** the two-qubit basis states |00⟩, |01⟩, |10⟩, |11⟩ via tensor product.
**Key concepts**: Superposition, Bloch sphere, spin-up/down, basis states, normalization.
**Hands-on**: `plot_bloch_vector` for [0,0,1], [1,0,0], [-1,0,0], [0,1,0]. Predict before running.
**Assessment**: RRSS-R + RRSS-S — 4 predict-then-verify tasks.
**KafCade output**: Learner-annotated Bloch-sphere gallery → reused in Module 3.

### Module 3 — Single-Qubit Gates: Pauli, Hadamard, Identity
**Outcomes**:
- **Apply** X, Y, Z, H, I gates in Qiskit and predict the output state.
- **Derive** the effect of H on |0⟩ and |1⟩ by matrix multiplication.
- **Compare** X|0⟩ vs H|0⟩ using Bloch-sphere reasoning.
**Key concepts**: Pauli matrices, Hadamard superposition, statevector simulator, `plot_bloch_multivector`.
**Hands-on**: Build a 1-qubit circuit, apply each gate, compare simulator output to hand calculation.
**Assessment**: RRSS-S — given a target state, choose the correct gate sequence.
**KafCade output**: Learner's own gate cheat-sheet (auto-generated from their notebook) → Module 4.

### Module 4 — Multiple Qubits & Entanglement (Bell States)
**Outcomes**:
- **Construct** the four Bell states from |00⟩ using H and CNOT.
- **Explain** why measuring one qubit collapses the other's state.
- **Distinguish** entangled from separable two-qubit states given a state vector.
**Key concepts**: CNOT, control/target, entanglement, Bell states, non-separability.
**Hands-on**: Build all 4 Bell states. Verify measurement correlation over 1000 shots.
**Assessment**: RRSS-Synthesize — "Given |ψ⟩ = ½(|00⟩ + |01⟩ + |10⟩ + |11⟩), is it entangled? Prove."
**KafCade output**: `bell_state_factory.py` — used as an oracle primitive in Module 6.

### Module 5 — Circuits at Scale: Composition, Barriers, Measurement
**Outcomes**:
- **Design** multi-qubit circuits with classical registers and measurements.
- **Debug** a mis-ordered circuit using `qc.draw()` and barriers.
- **Estimate** shot counts needed for a given statistical confidence.
**Key concepts**: `QuantumCircuit(n, m)`, barrier, `measure`, shot statistics, transpilation.
**Hands-on**: Take a 5-qubit tangle, isolate the bug using barriers, fix it.
**Assessment**: RRSS-Solve — fix a broken circuit that fails 90% of shots.
**KafCade output**: Learner's debugging playbook → Module 7 & 8.

### Module 6 — Bernstein-Vazirani: First Real Quantum Advantage
**Outcomes**:
- **Implement** BV for arbitrary secret string s using CNOT oracle pattern.
- **Contrast** classical (n queries) vs quantum (1 query) query complexity.
- **Explain** why the H-oracle-H sandwich extracts s in a single measurement.
**Key concepts**: Oracle, phase kickback, query complexity, one-shot algorithm.
**Hands-on**: Reverse-engineer 6-bit secret with 1 shot. Extend to 10-bit.
**Assessment**: RRSS-Synthesize — build BV for a secret the platform generates for you.
**KafCade output**: `oracle_kit.py` — feeds into Module 7.

### Module 7 — Grover's Algorithm & Amplitude Amplification
**Outcomes**:
- **Implement** Grover search for a marked state using the Qiskit `Grover` class.
- **Compute** the optimal iteration count for known n and k.
- **Adapt** Grover to a bit-flip oracle by converting it to phase-flip.
**Key concepts**: Grover operator Q, diffusion, marked states, √N speedup, bit-flip → phase-flip conversion.
**Hands-on**: Run textbook Grover on 2-qubit `cz`. Then scale to a 4-qubit SAT-style problem.
**Assessment**: RRSS-Solve + Synthesize — given an unknown k, find the right iteration count empirically.
**KafCade output**: `grover_toolkit.py` — supplies amplitude amplification for Modules 8+.

### Module 8 — Variational Circuits: The Bridge to Real Problems
**Outcomes**:
- **Construct** a parameterized `TwoLocal` ansatz.
- **Explain** why variational methods survive NISQ noise where textbook algorithms don't.
- **Tune** ansatz depth and entanglement pattern for a given problem.
**Key concepts**: Ansatz, parameters, classical optimizer (COBYLA), hybrid quantum-classical loop, expressibility vs trainability.
**Hands-on**: Fit an ansatz to a target statevector. Watch loss curve.
**Assessment**: RRSS-Solve — pick the ansatz (given 3 candidates) that will converge on a given Hamiltonian.
**KafCade output**: Learner's `ansatz_zoo.py` → Modules 9 and 10.

### Module 9 — VQE: Finding Ground States
**Outcomes**:
- **Set up** a VQE run with a chosen ansatz, backend, and optimizer.
- **Interpret** VQE output: eigenvalue, eigenstate, probability distribution.
- **Diagnose** convergence failure (flat gradient, wrong ansatz, noisy backend).
**Key concepts**: Variational Quantum Eigensolver, expectation value, penalty terms, Ising encoding.
**Hands-on**: Solve a 4-qubit Ising Hamiltonian with VQE. Compare to `NumPyMinimumEigensolver`.
**Assessment**: RRSS-Synthesize — encode a small MaxCut problem as an Ising Hamiltonian and solve.
**KafCade output**: `vqe_runner.py` → Module 11.

### Module 10 — QAOA: Optimization at Depth p
**Outcomes**:
- **Implement** QAOA at p=1, 2, 3 for a small combinatorial problem.
- **Compare** QAOA vs VQE on the same Hamiltonian.
- **Explain** the mixer/cost Hamiltonian split.
**Key concepts**: QAOA, layers p, cost Hamiltonian, mixer, warm-starting.
**Hands-on**: Run QAOA on the same 4-asset portfolio from Module 11's preview.
**Assessment**: RRSS-Solve — pick p that trades quality for time on a given budget.
**KafCade output**: `qaoa_runner.py` → Capstone.

### Module 11 — Capstone: Portfolio Optimization with VQE + QAOA
**Outcomes**:
- **Design** a mean-variance portfolio problem as a QUBO / Ising Hamiltonian.
- **Deploy** VQE and QAOA solutions on 4-asset then 8-asset portfolios.
- **Justify** the choice of algorithm to a non-technical stakeholder in <200 words.
**Key concepts**: Mean-variance, budget constraint, penalty term, Ising encoding, hybrid runtime.
**Hands-on**: Full pipeline — random price data → μ, Σ → operator → VQE + QAOA → stakeholder memo.
**Assessment**: RRSS-Synthesize — capstone report + working notebook. Peer-reviewed.
**KafCade output**: Portfolio memo template + reusable pipeline. Learner keeps forever.

### Module 12 — What Now: Running on Real Hardware & Where the Field Is Going
**Outcomes**:
- **Submit** a job to IBM Quantum's real backend and interpret noise-affected results.
- **Assess** which of their work modules would break under current NISQ noise.
- **Choose** a next-90-days learning path from three options: error correction, quantum ML, quantum finance.
**Key concepts**: Real hardware, `IBMQ.load_account`, noise models, error mitigation, roadmap 2025-2030.
**Hands-on**: Take one Module 4-7 circuit, run it on `ibmq_qasm_simulator` with noise model, compare to noiseless.
**Assessment**: RRSS-Synthesize — hardware-vs-simulator delta report.
**KafCade output**: Certificate + adaptive path recommendation from SkillOpt.

## Required assets
- Bloch-sphere visualizations (6 cardinal + custom): SVG.
- Circuit diagrams (12+): rendered from `qc.draw('mpl')`, exported PNG.
- BV algorithm block diagram.
- Grover amplitude-amplification animation (before/after diffusion).
- VQE hybrid loop diagram (classical ↔ quantum).
- Portfolio Ising encoding walkthrough (μ, Σ → H).
- Query-complexity comparison chart (classical vs quantum) — Module 6.
- KPI dashboard mockup for SkillOpt (learner-facing) — Module 0 preview.
- 12 module-transition slides showing the KafCade dependency graph.

---

## Pedagogy Layer

### Cognitive load analysis (per module, 1–5, 5 = densest)

| Module | Load | Densest concept | Mitigation |
|---|---|---|---|
| 0 | 1 | None — pure win | N/A |
| 1 | 3 | Tensor product notation | Split ⊗ into a separate mini-lesson with visual grid. |
| 2 | 3 | Bloch sphere geometry | Interactive rotator widget before formal treatment. |
| 3 | 3 | Pauli algebra | Truth-table format, not derivations. |
| 4 | **5** | Non-separability proof | Dedicated 5-min side lesson. Optional deep dive. |
| 5 | 2 | Shot statistics | Frame as A/B testing analogy. |
| 6 | 4 | Phase kickback | Dedicated pre-lesson: "How a phase gets remembered." |
| 7 | **5** | Diffusion operator geometry | Animated reflection-about-mean visual. |
| 8 | 4 | Barren plateaus (mentioned) | Flag as "for further reading", don't derive. |
| 9 | 4 | Ising encoding | Worked example: MaxCut → Ising, step by step. |
| 10 | 4 | QAOA layer intuition | Loss-landscape animation. |
| 11 | 3 | Integration | Provide scaffolded notebook, learners fill gaps. |
| 12 | 2 | Noise models | Optional depth; core content stays light. |

**Flagged bottlenecks**: Modules 4 and 7 are Single Points of Failure. If a learner stalls here, SkillOpt reroutes to a 15-min "Entanglement Intuition" or "Grover Intuition" micro-remediation authored specifically for this trap.

### Engagement hooks (one per module)

- **M0**: "You just performed quantum entanglement. It took 90 seconds and cost $0. In 2005 this took a lab."
- **M1**: "You already know quantum math — you just call it linear algebra. Here's the renaming table."
- **M2**: "The qubit isn't a bit that's 'both 0 and 1' — that's the pop-science lie. Here's the truth in one sphere."
- **M3**: "Every quantum program is 90% these five gates. Master them and you can read almost any paper."
- **M4**: "Einstein called it 'spooky.' You're about to make it happen on your laptop."
- **M5**: "Debug a broken quantum circuit like you'd debug production Python — with prints, isolation, and coffee."
- **M6**: "One quantum query beats every classical algorithm ever written for this problem. Watch."
- **M7**: "The only quantum algorithm that ever ran on a real quantum ad."
- **M8**: "This is where quantum computing stops being a science project and becomes an engineering discipline."
- **M9**: "The Hamiltonian is just a loss function. VQE is just gradient descent. Stop being scared."
- **M10**: "QAOA is the quantum equivalent of 'we tried gradient boosting first.'"
- **M11**: "You're now closer to a quantum finance engineer than 99.9% of humans."
- **M12**: "The best time to be a quantum engineer was 2018. The second best time is now."

### Spaced repetition touchpoints (ARM cycle)

Every module opens with a 3-minute ARM drill on the previous module's target skill. The drills are SkillOpt-generated per learner — a learner who nailed CNOT semantics gets a harder drill on shot statistics; a learner who wobbled on CNOT gets the same drill again but easier and with a hint budget.

Recurring spaced-review checkpoints:
- **Day 3 after M1**: Tensor product 5-question refresh.
- **Day 7 after M4**: Bell states from scratch (untimed, 1 attempt).
- **Day 14 after M7**: Grover iteration count under time pressure.
- **Day 21 after M9**: VQE convergence diagnosis (multiple-choice, adaptive).

### Metacognition prompts (3 total, deployed at M2 end, M6 end, M11 end)

1. **After M2**: "Draw the Bloch sphere from memory. Where would |+⟩ sit? If you had to teach this to a colleague in 60 seconds, what one sentence would you say first?"
2. **After M6**: "Explain to a non-technical friend why quantum computers are faster at *some* problems but not others. Constrain: 3 sentences, no jargon."
3. **After M11**: "Rank the 12 modules by how much you'd re-teach them if you had to. What does that ranking tell you about what you actually understood vs completed?"

The learner's answers feed EvoMetaClaw. Confused answers → next-course recommendations tilt to fundamentals. Confident, novel-example answers → path advances to error correction / QML.

---

## Tech Depth

### Qiskit SDK
- **Beginner**: Qiskit is a Python library for building and running quantum circuits. You import gates, call methods on a `QuantumCircuit`, and run it on a simulator or IBM's cloud hardware.
- **Intermediate**: Qiskit is layered — Terra (circuits, transpiler), Aer (simulators), and the runtime (managed cloud jobs). Your Python code compiles to OpenQASM, which the transpiler rewrites for the specific target's gate set and topology.
- **Advanced**: Qiskit 1.x separated the primitives (`Sampler`, `Estimator`) from the raw circuit interface. Transpilation is now a pluggable pass manager; the `pass_manager_config` object exposes it. The Aqua application layer used in earlier notebooks is deprecated — production code targets `qiskit-algorithms`, `qiskit-optimization`, `qiskit-finance` as separate installable packages, letting infra teams pin blast-radius per app.
- **Case study**: JPMorgan's 2023 quantum portfolio-risk pilot used Qiskit Runtime primitives, not raw `execute()`, because primitives amortize the classical roundtrip cost across many shots — a 40% reduction in wall-clock time.

### The Bloch sphere
- **Beginner**: A globe. Every possible one-qubit state is a point on the surface.
- **Intermediate**: A stereographic projection of the two-dimensional complex Hilbert space of a single qubit. Antipodal points are orthogonal. Rotations correspond to unitary gates. |0⟩ is north pole, |1⟩ south pole.
- **Advanced**: The Bloch ball's interior encodes mixed states via the density matrix; the sphere surface is the pure-state manifold. The Bloch representation of a mixed state ρ = (I + r·σ)/2 where r is the Bloch vector; ‖r‖ = 1 for pure, < 1 for mixed. This collapses beyond one qubit — no Bloch sphere for two qubits because the state space is CP³, not S².
- **Case study**: IonQ's control system uses per-qubit Bloch representations for real-time drift correction — laser miscalibration shows up as a Bloch-vector rotation that a feedback controller compensates for every ~10ms.

### Grover's algorithm
- **Beginner**: Grover's finds a marked item in an unsorted list of N items in about √N queries instead of N. That's the promise. Everything else is machinery.
- **Intermediate**: The algorithm is a repeated application of the Grover operator Q = A·S₀·A†·Sf — where Sf marks the answer with a minus sign and S₀ reflects around the initial state. Each application rotates the state vector closer to the marked state; you stop after ⌊π/4 · √(N/k)⌋ iterations for k marked states.
- **Advanced**: Grover is amplitude amplification with a specific initial superposition. Amplitude amplification generalizes to any state preparation A, which is why Grover Adaptive Search works — the outer loop wraps optimization around the amplitude amplification core. The √N bound is provably tight (BBBV lower bound); no cleverness beats it for unstructured search.
- **Case study**: Grover's has never been run on a real quantum computer at scale that beats a classical laptop, because the required circuit depth exceeds current coherence times. The 2024 IBM Condor 1000-qubit chip could in principle run Grover on 10-qubit problems — but noise makes success probability drop below 50%. Grover is a teaching algorithm and a subroutine, not a production algorithm yet.

### Variational quantum algorithms (VQE, QAOA)
- **Beginner**: You build a quantum circuit with tunable dials (parameters). A classical optimizer adjusts the dials to minimize some cost. This is training a neural net, but the "net" is a quantum circuit.
- **Intermediate**: The ansatz is a parameterized circuit U(θ). You want to find θ minimizing ⟨ψ(θ)|H|ψ(θ)⟩ where H is your problem's Hamiltonian. The Hamiltonian is a sum of Pauli strings; you estimate the expectation by measuring each term over many shots. COBYLA or SPSA suggests new θ.
- **Advanced**: The whole variational family is a workaround for NISQ noise — shallow circuits stay coherent, classical optimizer absorbs noise as an effective regularizer. The barren-plateau problem (exponentially vanishing gradients for random deep ansatze) is why hardware-efficient ansatze and warm-starting matter more than convergence proofs. QAOA at p=1 is provably worse than classical for MaxCut on triangle-free graphs (Farhi-Harrow) — you need p ≥ 2 before any hope of advantage, and p → ∞ recovers exact optimization at the cost of depth.
- **Case study**: Volkswagen's 2019 traffic-flow QAOA pilot ran on D-Wave (not gate-model) at p=1 equivalent, and got results comparable to a well-tuned classical simulated annealer. The takeaway: variational quantum currently proves concept, not advantage. You learn it because in 2027–2029 the balance may tip.

### IBM Quantum runtime & hardware access
- **Beginner**: You get a free tier of a real quantum computer via `IBMQ.load_account()`. You submit a circuit, wait, get results back.
- **Intermediate**: The runtime queues your job on a specific backend (e.g., `ibm_brisbane`). Backends differ in qubit count, connectivity, and gate error rates. The transpiler routes your logical circuit to hardware qubits with SWAP gates. Every SWAP is 3 CNOTs — each CNOT ~1% error — so routing quality dominates output fidelity.
- **Advanced**: Since Qiskit 1.0, Runtime is the only path — direct hardware submission is gone. Primitives (`Sampler.run(circuits)`, `Estimator.run(circuits, observables)`) batch shots and handle error mitigation (dynamic decoupling, PEA, zero-noise extrapolation) transparently. You buy compute in shot-hours, not queue slots.
- **Case study**: A 2024 Nature paper (IBM Kim et al.) claimed "utility-scale" advantage on a 127-qubit Ising problem — 30 000 CNOTs on a real chip, error-mitigated, beat state-of-the-art classical tensor networks... briefly. Follow-up classical papers matched the result within months. The lesson: today's quantum advantage claims have a classical half-life of ~6 months. Build for the workflow, not the claim.

**Transition to Module 0**: Now that you have the map, take the win.
