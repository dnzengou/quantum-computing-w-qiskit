# Quantum Computing with Qiskit — Slides Blueprint

**Theme**: navy `#0A1628` background, teal `#00D4AA` accents, gold `#FFD700` highlights, off-white `#F5F5F0` body text. Typography: Inter for UI, JetBrains Mono for code. All circuit diagrams rendered from `qc.draw('mpl')` with matching palette. Total slides: **76**.

---

## Frame 1 — Opening

### Slide 1: Cover
- **On-screen**: "Quantum Computing with Qiskit. From complex numbers to a running portfolio optimizer, in six weeks."
- **Layout**: full-bleed hero, Bloch sphere in gold on navy, course title in Inter Bold 72pt.
- **Engagement**: none.
- **Speaker notes**: Set the tone in the first ten seconds. No apologies, no "this is a hard field." The Bloch sphere on-screen is deliberate — it's what they'll be drawing from memory by Module 2. Say: "In six weeks you'll ship code that a physics PhD from 2015 would have called impossible. The goal today isn't to teach you quantum mechanics. It's to make you an engineer who can build with quantum primitives. If you have a Python installation and 2.5 hours a week, you're ready."

### Slide 2: What This Course Is (And Isn't)
- **On-screen**: IS: build working circuits, ship a portfolio optimizer, credential in 6–8 weeks. IS NOT: physics theory, math derivations, career advice.
- **Layout**: split (IS left in teal, IS NOT right in muted grey).
- **Engagement**: reflection prompt — "Which side did you come here for?"
- **Speaker notes**: The single most common reason engineers bounce off quantum computing courses is the mismatch between their expectations ("teach me to build") and the delivery ("here's a proof of Bell's inequality"). We set the contract up front. The reflection prompt captures intent for EvoMetaClaw — a learner who came for "theory" gets more optional-depth callouts; a learner who came for "build" gets fewer. This is our first personalization signal.

### Slide 3: The 12-Module Map
- **On-screen**: cascaded module titles M0–M12 as a KafCade flow diagram.
- **Layout**: timeline / dependency graph, left-to-right, gold nodes with teal edges.
- **Engagement**: hover prompt — "Click any module to preview its capstone."
- **Speaker notes**: Show the whole arc so learners know where each module fits. Every module compounds — the Bell-state factory from M4 is a Grover primitive in M7 and a VQE test-fixture in M9. This is KafCade in action: state persists forward. A learner who skips M4 has broken code by M9. Say it plainly.

### Slide 4: The Cold Start Promise
- **On-screen**: "By minute 6 of Module 0, you will have measured entanglement. Not read about it. Measured it."
- **Layout**: full-bleed quote, gold pull-quote treatment.
- **Engagement**: countdown timer graphic (6:00 counting down).
- **Speaker notes**: This slide sets the KPI: median time-to-first-Bell-state ≤ 6 minutes from enrollment. It's a commercial claim. The rest of the course has to earn the promise. Repeat it at the end of M0 as verification. Learners who beat 6 minutes get a shareable "First Bell State" achievement asset — organic social loop.

---

## Module 0 — Cold Start (5 slides)

### Slide 5: M0 Title Card
- **On-screen**: "Module 0. Your first Bell state, in 90 seconds of Python."
- **Layout**: title-only, navy with teal underline motif.
- **Engagement**: single-click "Open Colab" button.
- **Speaker notes**: The whole point of M0 is not teaching — it's proving the platform works and the promise is real. Zero prerequisites. No math yet. Learner clicks Colab, hits Runtime → Run All, watches the histogram render. That's it.

### Slide 6: The Six Lines
- **On-screen**: 6-line Qiskit snippet: import, `QuantumCircuit(2,2)`, H, CX, measure, execute+plot.
- **Layout**: code block full-width, syntax-highlighted in matching palette.
- **Engagement**: "Copy" button telemetry event.
- **Speaker notes**: The six lines are frozen — no modification asked. The point is to see quantum entanglement rendered as a chart in 90 seconds. Save the "understand each line" for M2–M4. Emphasize that the code they just ran is not a toy — it's the exact primitive used in Shor's algorithm, quantum teleportation, and their capstone portfolio optimizer.

### Slide 7: What You Just Saw
- **On-screen**: Two bars, |00⟩ ~50%, |11⟩ ~50%. Caption: "The two qubits are perfectly correlated. Neither is 0 or 1 until measured. Both agree."
- **Layout**: data-table / chart, bar chart in teal.
- **Engagement**: MCQ — "Why are |01⟩ and |10⟩ missing?"
- **Speaker notes**: First RRSS-Recognize question of the course. Three options: (a) noise (b) entanglement (c) the CNOT gate. Correct answer is (b) and (c) both — the CNOT creates entanglement, which is why 01 and 10 don't appear. This is our first SkillOpt data point. A learner who picks (a) gets a 30-second remediation clip explaining that a simulator has no noise.

### Slide 8: Change One Thing
- **On-screen**: "Delete the CX line. Re-run. What happens?"
- **Layout**: split — code on left with `qc.cx(0,1)` struck through, empty right panel awaiting prediction.
- **Engagement**: micro-task — type prediction before revealing.
- **Speaker notes**: Retrieval before result. A learner predicts, then verifies. When they run without CX, they get four equal bars (|00⟩, |01⟩, |10⟩, |11⟩ each ~25%) — the superposition without entanglement. This is the intuition anchor for M4. SkillOpt logs prediction accuracy — high accuracy fast-forwards through M2's basics; low accuracy slows and expands M2.

### Slide 9: M0 Wrap — What You Now Have
- **On-screen**: "You have: working Qiskit install, a saved notebook, and one measured entanglement. You do not yet have: any idea why."
- **Layout**: split — "have" (teal) vs "don't have yet" (muted). Bridge sentence in gold.
- **Engagement**: SkillOpt score reveal — "Your Qubit-Intuition rating: 42/100. Let's build."
- **Speaker notes**: The first SkillOpt visualization. A single skill rating on a single dimension. It's low because we haven't taught anything yet — that's the point. Every module raises it. By M11 the rating is 400+ and gates the capstone. The bridge sentence transitions to M1: the math. Frame it as necessary: "You cannot debug what you cannot describe."

---

## Module 1 — Complex Numbers, Vectors, Dirac (5 slides)

### Slide 10: M1 Title Card
- **On-screen**: "Module 1. The math you already know, wearing different clothes."
- **Layout**: title-only.
- **Engagement**: ARM drill — 3 questions on M0 concepts before the module opens.
- **Speaker notes**: Every module begins with an ARM (Anchor + Retrieve + Master) drill on the prior module. Failure re-plays M0 slide 7. Success unlocks M1. This is not busywork — spaced retrieval on Day-1 material at Day-2 is the highest-ROI intervention in adult learning research.

### Slide 11: The Renaming Table
- **On-screen**: Table: `np.array([1,0])` = |0⟩, `np.conj().T` = ⟨A|, `np.dot` = ⟨A|B⟩, `np.kron` = |A⟩⊗|B⟩.
- **Layout**: data-table, monospace on left, Dirac on right.
- **Engagement**: none — pure reference.
- **Speaker notes**: Every quantum notation on the right is a NumPy operation on the left. Show this once, print it as a poster. The intimidation of Dirac notation collapses when you see it's just a coordinate change. Encourage learners to keep this slide open in a second monitor for the next four modules.

### Slide 12: Inner Product, Live
- **On-screen**: Code — `A = np.array([[1],[4-5j],[5],[3]]); B = np.array([1,5,-4j,-1j]); np.dot(B,A)` → `array([21.-48.j])`.
- **Layout**: split — code left, math ⟨B|A⟩ = Σ b_i a_i right.
- **Engagement**: predict — "Will this be real or complex?"
- **Speaker notes**: Prediction before execution. Complex answer 21 - 48i lands. If learner predicted "real" they get a mini-lesson on why quantum inner products live in ℂ. Notice we're not deriving from axioms — we're running code and reading the output back into math.

### Slide 13: Tensor Products & Why They Matter
- **On-screen**: `np.kron(|0⟩,|0⟩) = [1,0,0,0].T`. Sidebar: 2-qubit state lives in ℂ⁴, 3 qubits in ℂ⁸, n qubits in ℂ^(2ⁿ).
- **Layout**: diagram — 2 stacked column vectors on left, 4-vector output on right, dimensionality ramp below.
- **Engagement**: MCQ — "How many complex numbers describe 50 qubits?"
- **Speaker notes**: Answer: 2^50 ≈ 10^15. This is the "why quantum" moment — state space is exponential in qubit count. A classical simulator hits a wall around 40 qubits (petabyte memory). This is the theoretical floor of quantum advantage. Say it plainly.

### Slide 14: M1 Wrap + Retrieval Preview
- **On-screen**: "You now speak quantum math. Next module: geometry."
- **Layout**: split — earned skills (teal checklist) vs upcoming skills (gold preview).
- **Engagement**: SkillOpt update — Qubit-Intuition 42 → 58.
- **Speaker notes**: Show the score move. Set expectation for M2: we move from algebra to geometry. Reveal the M1 Day-3 retrieval touchpoint — a 5-question drill lands in learner's inbox in 72 hours. Not optional. Missing it doesn't gate anything, but SkillOpt penalizes the score.

---

## Module 2 — Qubit, Bloch Sphere, Basis States (6 slides)

### Slide 15: M2 Title Card
- **On-screen**: "Module 2. The qubit is not a bit. It's a point on a sphere."
- **Layout**: title-only with faded Bloch sphere backdrop.
- **Engagement**: ARM drill (5 questions from M1).
- **Speaker notes**: The pop-science lie — "a qubit is both 0 and 1" — is the biggest source of confusion. Replace it with geometry from the first slide. If a learner leaves M2 with one image in their head, we want it to be the sphere, not a Schrödinger cat.

### Slide 16: State Vector = Bloch Point
- **On-screen**: |ψ⟩ = α|0⟩ + β|1⟩ with |α|² + |β|² = 1. Sphere with |0⟩ north, |1⟩ south, |+⟩ equator front.
- **Layout**: split — algebra left, sphere right.
- **Engagement**: hover — click any point on sphere to reveal (α, β).
- **Speaker notes**: The normalization constraint is the geometric constraint: unit-length vectors trace the surface of a sphere. Antipodal points are orthogonal — |0⟩ and |1⟩ are 180° apart. Perpendicular points on the sphere are only 90° apart in state space (H is a 90° rotation, not 180°). This asymmetry confuses everyone once. Own it.

### Slide 17: The Six Cardinal States
- **On-screen**: Sphere with |0⟩, |1⟩, |+⟩, |−⟩, |+i⟩, |−i⟩ marked. Table of their (α, β) values.
- **Layout**: diagram, sphere left, table right.
- **Engagement**: micro-task — draw the sphere from memory in the sidebar canvas.
- **Speaker notes**: These six are the entire palette for most single-qubit reasoning. Memorize them. The canvas draw is deliberately low-fidelity — the point is spatial recall, not artistic accuracy. SkillOpt reads the drawing (pole placement heuristics) as a proxy for geometric understanding.

### Slide 18: Basis State Construction via Tensor
- **On-screen**: `np.kron(ket_zero, ket_zero) = [1,0,0,0]` → |00⟩. Same for |01⟩, |10⟩, |11⟩.
- **Layout**: code-and-math split.
- **Engagement**: RRSS-Solve — "Which np.kron call gives |10⟩?"
- **Speaker notes**: The order matters. `np.kron(|1⟩, |0⟩)` = |10⟩, not |01⟩. This bug costs every learner ~30 minutes at some point. Front-load it. Refer back to the renaming table (slide 11) to keep momentum.

### Slide 19: Bloch Sphere Breaks After 1 Qubit
- **On-screen**: "One qubit = one sphere. Two qubits = no sphere. Twenty qubits = no picture at all."
- **Layout**: full-bleed callout, gold border.
- **Engagement**: reflection — "What's the largest system you think you can visualize?"
- **Speaker notes**: This is a Single Point of Failure moment. Learners cling to Bloch sphere and then get lost at Module 4 when we introduce entanglement, because entangled states are not products of Bloch vectors. Signpost the limitation now. Their answer to the reflection feeds M4's cognitive-load routing.

### Slide 20: M2 Wrap
- **On-screen**: "You can now draw any single-qubit state. Gates come next — they're just rotations."
- **Layout**: split — earned vs upcoming.
- **Engagement**: SkillOpt update. Metacognition prompt #1 — "Draw the Bloch sphere from memory. If you had to teach this in 60 seconds, what's your first sentence?"
- **Speaker notes**: This is the first of three deliberate metacognition prompts. The 60-second explanation is a fluency test — learners who type "a qubit is like a bit but both at once" get flagged for M4 remediation. Learners who type something about "a state on a sphere" advance normally.

---

## Module 3 — Single-Qubit Gates (6 slides)

### Slide 21: M3 Title Card
- **On-screen**: "Module 3. Five gates. Every quantum program you'll ever read."
- **Layout**: title-only.
- **Engagement**: ARM drill.
- **Speaker notes**: The single-qubit gate zoo has hundreds of entries but 90% of quantum circuits use I, X, Y, Z, H, S, T. We teach the first five formally and mention S/T as parameterized cousins.

### Slide 22: The Pauli Matrices
- **On-screen**: I, X, Y, Z as 2×2 matrices. Below each: "does nothing", "bit flip", "bit + phase", "phase flip".
- **Layout**: 4-column grid, matrix + label.
- **Engagement**: MCQ — "Which gate takes |0⟩ → |1⟩?"
- **Speaker notes**: Frame Pauli as classical bit ops plus phase. X is NOT. Z is a phase gate. Y is both. I is nothing. The single-line labels below each matrix are what the learner should retain — the matrix is a reference, not a memorization target.

### Slide 23: Hadamard = Superposition Maker
- **On-screen**: H = (1/√2) [[1,1],[1,-1]]. Below: H|0⟩ = |+⟩, H|1⟩ = |−⟩.
- **Layout**: split — matrix left, Bloch sphere with 90° rotation illustration right.
- **Engagement**: predict — "H applied twice: H(H|0⟩) = ?"
- **Speaker notes**: Answer: |0⟩. H is its own inverse. This is a foundational property learners will use every time they build an oracle-based algorithm (BV, Grover). The 90° Bloch rotation intuition — H rotates around the X+Z axis by π — is what makes the "H at start and H at end" pattern of BV/Grover feel inevitable rather than magic.

### Slide 24: Building & Running Your First Gate Circuit
- **On-screen**: 5 lines — `qc = QuantumCircuit(1)`, `qc.h(0)`, `backend = Aer.get_backend('statevector_simulator')`, `out = execute(qc, backend).result().get_statevector()`, `plot_bloch_multivector(out)`.
- **Layout**: code + expected output image (Bloch vector on x-axis).
- **Engagement**: "Run in Colab" telemetry.
- **Speaker notes**: This is the B (Build) in B+P+D. From this slide on, every module has runnable code. Learners who don't run it are gated at the next assessment. The statevector simulator is the safe sandbox — no noise, no shots, exact answers. Real-hardware submission waits for Module 12.

### Slide 25: Gate Cheat Sheet
- **On-screen**: X = bit flip, Z = phase flip, H = superposition, S = √Z, T = √S. Circuit-diagram icons for each.
- **Layout**: data-table, 5 rows.
- **Engagement**: download — "Get this as a PDF."
- **Speaker notes**: Distribute the cheat sheet aggressively. Learners screenshot it, share it, keep it open. That's fine — this is the shareable asset that drives organic acquisition. Add a small watermark ("Quantum Computing with Qiskit — [platform name]") in the corner. Track downloads as a top-of-funnel signal.

### Slide 26: M3 Wrap + KafCade Handoff
- **On-screen**: "You have a gate palette. Next module: what happens when gates connect two qubits."
- **Layout**: split.
- **Engagement**: SkillOpt update. RRSS-Solve — repair a broken 1-qubit circuit.
- **Speaker notes**: The RRSS-Solve is 2-minute timed. Learners get a circuit that was supposed to produce |−⟩ but produces |+⟩. Fix: add a Z gate. Learners who solve fast advance; slow solvers get an extra retrieval drill queued for Day 3.

---

## Module 4 — Multiple Qubits & Entanglement (6 slides)

### Slide 27: M4 Title Card
- **On-screen**: "Module 4. Einstein called this 'spooky.' You will make it happen."
- **Layout**: title-only.
- **Engagement**: ARM drill (5 questions from M3).
- **Speaker notes**: This is the marketing hook for the whole course. If learners finish only one module, we want it to be this one. The word "spooky" is a deliberate rebrand — physics-adjacent learners recognize the Einstein reference; engineer-first learners take it at face value.

### Slide 28: Two-Qubit State Space
- **On-screen**: |ψ⟩ = a₀₀|00⟩ + a₀₁|01⟩ + a₁₀|10⟩ + a₁₁|11⟩. Note: 4 complex amplitudes for 2 qubits.
- **Layout**: split — algebra left, coefficient table right.
- **Engagement**: MCQ — "Is |ψ⟩ = ½(|00⟩+|01⟩+|10⟩+|11⟩) entangled?"
- **Speaker notes**: Answer: no. This state factors as (|0⟩+|1⟩)⊗(|0⟩+|1⟩)/2 = |++⟩. Separable. This is the intuition trap: not every superposition is entangled. Learners who get this wrong get a 60-second inline explanation with the factoring shown.

### Slide 29: CNOT — The Entangling Gate
- **On-screen**: CX truth table. Control 0 = target unchanged, control 1 = target flipped. Circuit diagram: `q0 — control ●`, `q1 — target ⊕`.
- **Layout**: split — table left, circuit right.
- **Engagement**: predict — "H on q0, then CX. Final state?"
- **Speaker notes**: The predict is the whole point of the module. Learners with intuition from M2/M3 can piece this together: H makes q0 into |+⟩, CX conditionally flips q1, result is ½(|00⟩+|11⟩) — a Bell state. Reveal after prediction. This is one of the moments the platform earns its price.

### Slide 30: Building a Bell State
- **On-screen**: Code: `qc = QuantumCircuit(2)`, `qc.h(0)`, `qc.cx(0,1)`. Below: expected statevector `[0.707, 0, 0, 0.707]`.
- **Layout**: split — code left, output right.
- **Engagement**: run + measure — 1000 shots, histogram appears.
- **Speaker notes**: Learner runs and sees ~500 counts on |00⟩, ~500 on |11⟩, near-zero on the other two. This is the histogram they saw in M0 slide 7. Callback: "That's why the CNOT deletion killed the correlation." KafCade in motion — M0 primitive is now grounded.

### Slide 31: All Four Bell States
- **On-screen**: Table — 00:I → (|00⟩+|11⟩)/√2, 01:Z → (|00⟩−|11⟩)/√2, 10:X → (|01⟩+|10⟩)/√2, 11:Y → (|01⟩−|10⟩)/√2.
- **Layout**: data-table.
- **Engagement**: RRSS-Synthesize — "Build the (|00⟩−|11⟩)/√2 Bell state. What's the extra gate?"
- **Speaker notes**: Answer: apply Z on q0 after H, before CX (or equivalently, apply Z after CX on either qubit). The exercise reinforces the M3 palette + M4 mechanics. Learners who get it fast unlock the M4 hard-mode variant; slow learners get an inline hint budget.

### Slide 32: M4 Wrap — What You Just Built
- **On-screen**: "You built entanglement. This primitive powers Grover, VQE, Shor, and your capstone. Save this notebook."
- **Layout**: split — earned vs upcoming.
- **Engagement**: SkillOpt update (biggest jump so far). Save-to-Drive telemetry.
- **Speaker notes**: The save telemetry matters — learners who keep the notebook active complete the course at 2.3× the rate of those who don't. Prompt to save is worded as a directive, not a suggestion. The Day-7 retrieval touchpoint (untimed Bell-state build from scratch) is announced here.

---

## Module 5 — Circuits at Scale (5 slides)

### Slide 33: M5 Title Card
- **On-screen**: "Module 5. Debug quantum circuits like you debug production Python."
- **Layout**: title-only.
- **Engagement**: ARM drill.
- **Speaker notes**: This module is the engineer-shaped detour. It has no fancy algorithm but delivers the debugging skill that separates learners who finish from learners who abandon. Frame it as a professional workflow module — barriers, `qc.draw()`, shot statistics, transpilation.

### Slide 34: Barriers = Log Statements
- **On-screen**: Circuit with 3 barriers separating (a) prep, (b) oracle, (c) measurement. Caption: "Barriers are print()."
- **Layout**: full-bleed circuit diagram.
- **Engagement**: none — reference slide.
- **Speaker notes**: Barriers don't affect execution but they prevent the transpiler from re-ordering gates across them. Use them the way you'd use logging in production code. Every barrier is a checkpoint you can inspect.

### Slide 35: Reading a Circuit Diagram
- **On-screen**: Annotated 3-qubit circuit — H on q0, CX(0,1), Z on q1, measure. Arrows label control, target, measurement register.
- **Layout**: diagram with callouts.
- **Engagement**: micro-task — "Identify the entangling gate."
- **Speaker notes**: The `qc.draw()` output is the closest thing quantum has to a stack trace. Fluency with reading it — top-down, left-to-right, wire = qubit — is what unblocks every future debugging session.

### Slide 36: Shot Statistics
- **On-screen**: For a state with p(|11⟩) = 0.5, 100 shots gives σ ≈ 5. To distinguish 0.5 vs 0.6, need ~400 shots. Below: quick rule N ≈ 1/ε² for ±ε confidence.
- **Layout**: chart — shot count vs measured probability variance.
- **Engagement**: RRSS-Solve — "You want ±1% confidence. Shots?"
- **Speaker notes**: Answer: ~10 000 shots (N ≈ 1/0.01² = 10 000). This intuition is what separates "quantum works" from "quantum works in expectation." Learners who under-shoot see noisy garbage and blame the quantum. Educate them so they blame their sample size instead.

### Slide 37: M5 Wrap
- **On-screen**: "You can now debug. Next: your first quantum advantage — Bernstein-Vazirani."
- **Layout**: split.
- **Engagement**: SkillOpt update + KafCade handoff — "Your debugging playbook is saved."
- **Speaker notes**: The playbook (barriers + draw + shot rules) is a reusable primitive. Every future module implicitly assumes learners have it. Learners who skipped M5 are flagged — the algorithms in M6+ get 3× harder to debug without it.

---

## Module 6 — Bernstein-Vazirani (6 slides)

### Slide 38: M6 Title Card
- **On-screen**: "Module 6. One quantum query beats N classical queries. Watch."
- **Layout**: title-only.
- **Engagement**: ARM drill.
- **Speaker notes**: BV is the first algorithm where quantum advantage is provable, obvious, and small enough to teach in one session. Do not skip it in favor of Grover — the intuition for phase kickback is essential for everything after.

### Slide 39: The Problem
- **On-screen**: "Secret string s ∈ {0,1}ⁿ. Oracle returns f(x) = s·x mod 2. Find s."
- **Layout**: split — problem statement left, classical solution right (n queries).
- **Engagement**: MCQ — "How many classical queries to find s?"
- **Speaker notes**: Answer: n (one bit at a time). This is the baseline. The quantum answer will be 1. Emphasize the gap — this is 10× to 100× to 1000× depending on n. For n = 6, one shot suffices where six classical queries were needed. It's not a huge speedup at n = 6, but the scaling is the point.

### Slide 40: The Circuit
- **On-screen**: n+1 qubit circuit. Input register: H, oracle, H. Output register: X, H. Measure input register.
- **Layout**: full-bleed circuit diagram.
- **Engagement**: hover — click each stage to reveal state.
- **Speaker notes**: The H-sandwich around the oracle is the algorithmic core. First H creates uniform superposition. Oracle imprints a phase pattern (via kickback). Second H maps the phase pattern to a computational basis state — exactly s. Measure and read.

### Slide 41: Phase Kickback (The Trick)
- **On-screen**: Oracle f(x) = s·x acts as |x⟩|y⟩ → |x⟩|y ⊕ f(x)⟩. With y = |−⟩, becomes |x⟩ → (−1)^f(x) |x⟩.
- **Layout**: split — before/after transformation.
- **Engagement**: reflection — "Where does the minus sign go?"
- **Speaker notes**: This is the single densest concept in M6 and one of the two SPOFs in the course (with Grover diffusion). The minus sign lives on the input register because |−⟩ is an eigenstate of X with eigenvalue −1. Learners who don't get it get a 3-minute inline "how phases get remembered" side lesson.

### Slide 42: Run It
- **On-screen**: Code — 6+1 qubit circuit, oracle for s=101011, `execute(shots=1)` → `{'101011': 1}`. Caption: "One shot. One shot."
- **Layout**: code + result.
- **Engagement**: RRSS-Synthesize — "Modify the code for your own secret s. Verify in one shot."
- **Speaker notes**: This is the moment learners see quantum advantage on their laptop. The platform generates a unique secret per learner and grades. Success = one shot recovers the string. Failure modes: (a) wrong oracle CNOT positions (most common), (b) missing X-H on ancilla. The platform provides an inline diff view.

### Slide 43: M6 Wrap
- **On-screen**: "You just did what took 20 years of quantum research to discover, in 20 minutes. Grover is next."
- **Layout**: split — earned skills + upcoming preview.
- **Engagement**: SkillOpt update. Day-14 retrieval touchpoint announced.
- **Speaker notes**: The "20 minutes / 20 years" framing is deliberate — it's the reframe that keeps learners motivated for the harder Grover module. Retrieval touchpoint at Day 14 is Grover iteration count under time pressure.

---

## Module 7 — Grover's Algorithm (7 slides)

### Slide 44: M7 Title Card
- **On-screen**: "Module 7. Grover: √N search. The teacher of amplitude amplification."
- **Layout**: title-only.
- **Engagement**: ARM drill.
- **Speaker notes**: The densest module and the second SPOF. Cognitive load 5/5. Signpost it explicitly — this one will feel hard, and that's normal. Learners who bounce here get routed to a 15-minute "Grover Intuition" remediation deck focusing on rotation geometry.

### Slide 45: The Search Problem
- **On-screen**: "N items. One (or k) marked. Classical: N/2 queries expected. Grover: √N."
- **Layout**: chart — classical N vs quantum √N curves.
- **Engagement**: hover — set N to see the delta.
- **Speaker notes**: For N = 1000, classical needs ~500 queries, Grover needs ~32. For N = 10⁶, classical ~500 000, Grover ~1000. The quadratic speedup is not the exponential BV/Shor speedup — but it applies to the biggest class of problems in existence: unstructured search.

### Slide 46: The Grover Operator
- **On-screen**: Q = A · S₀ · A† · Sf. Sf marks answer, S₀ reflects around origin, A is state prep.
- **Layout**: split — formula left, four-panel animation of state vector rotating right.
- **Engagement**: replay animation.
- **Speaker notes**: Two reflections make a rotation. That's the geometric heart of Grover — apply Q k times to rotate the state vector from uniform superposition to the marked state. The number of applications is ⌊π/4 · √N/k⌋ for k marked states. Overshoot and you rotate past the answer.

### Slide 47: Iteration Count Matters
- **On-screen**: Plot: success probability vs iteration k, sinusoid with peak at optimal k.
- **Layout**: chart.
- **Engagement**: RRSS-Solve — "N = 16, k = 1. Optimal iterations?"
- **Speaker notes**: Answer: π/4 · √16 ≈ 3.14 → round to 3. Under-iterate and probability is low; over-iterate and you pass the peak. This tuning is the whole practical craft of Grover.

### Slide 48: Textbook Grover, Live
- **On-screen**: Code — `from qiskit.aqua.algorithms import Grover; oracle = QuantumCircuit(2); oracle.cz(0,1); grover = Grover(oracle=oracle, good_state=['11']); result = grover.run(...)`.
- **Layout**: code + result.
- **Engagement**: run + inspect.
- **Speaker notes**: Qiskit hands us the operator wrapped in a class. Learners who ran raw Qiskit 0.x cells from the notebook will notice the abstraction level. Modern Qiskit primitives are even cleaner — flag it for Module 12.

### Slide 49: Bit-Flip → Phase-Flip Oracle
- **On-screen**: X-H sandwich around bit-flip target converts to phase-flip. Circuit diagram before/after.
- **Layout**: split — before/after.
- **Engagement**: micro-task — "Convert a bit-flip oracle for '110' to phase-flip."
- **Speaker notes**: The oracle you write from a truth table is a bit-flip oracle. Grover needs phase-flip. The X-H sandwich is a universal converter. This is a professional skill more valuable than knowing Grover itself — it applies to every oracle-based algorithm.

### Slide 50: M7 Wrap
- **On-screen**: "You survived the densest module. Everything from here is easier. Variational algorithms next — hybrid quantum-classical."
- **Layout**: split.
- **Engagement**: SkillOpt update. Metacognition prompt #2 — "Explain to a non-technical friend why quantum is faster at some problems but not others. 3 sentences. No jargon."
- **Speaker notes**: Second metacognition prompt. Answers cluster: (a) "quantum tries all answers at once" — pop-science trope, flag for M8 remediation; (b) "quantum uses interference to amplify right answers" — engineer-grade understanding, advance; (c) something novel — high signal, boost score. EvoMetaClaw reads the semantic content, not keywords.

---

## Module 8 — Variational Circuits (5 slides)

### Slide 51: M8 Title Card
- **On-screen**: "Module 8. The bridge from theory to now-usable quantum computing."
- **Layout**: title-only.
- **Engagement**: ARM drill.
- **Speaker notes**: The pivot module. Grover and BV are teaching algorithms — beautiful but noise-fragile. Variational circuits are what actually runs on today's hardware. This is where the course starts paying job-market dividends.

### Slide 52: The Hybrid Loop
- **On-screen**: Diagram — quantum: prepare U(θ)|0⟩, measure. Classical: compute cost, propose new θ. Loop.
- **Layout**: diagram, cyclic.
- **Engagement**: hover — click quantum or classical side for detail.
- **Speaker notes**: Frame variational as ML training but with a quantum "model." The ansatz is the architecture, θ are the weights, the Hamiltonian is the loss. Classical optimizer (COBYLA, SPSA, Adam) proposes θ updates. This framing is worth memorizing — it collapses a huge conceptual barrier.

### Slide 53: Ansatz Design
- **On-screen**: `TwoLocal(n_qubits, 'ry', 'cz', reps=3, entanglement='full')`. Below: rotation layer → entangling layer → repeat.
- **Layout**: code + circuit diagram.
- **Engagement**: predict — "reps=1 vs reps=3: which converges better on a hard problem?"
- **Speaker notes**: Answer is nuanced. reps=1 is under-parameterized. reps=3 is often enough. reps=10 hits barren plateaus (vanishing gradients). This is the expressibility-vs-trainability tradeoff. Give the intuition, defer the theory.

### Slide 54: Barren Plateaus (The Watch-Out)
- **On-screen**: "Random deep ansatze have exponentially vanishing gradients. Warm-start or hardware-efficient design fixes this."
- **Layout**: warning callout, gold border.
- **Engagement**: reflection — "Where else in ML have you seen vanishing gradients?"
- **Speaker notes**: The RNN vanishing-gradient analogy is exact and helps ML-fluent learners. The fix pattern is similar: initialize thoughtfully, use structured ansatze, avoid random deep. This is a "for further reading" flag — don't derive here.

### Slide 55: M8 Wrap
- **On-screen**: "You have the ML→QC translation. Next: VQE, the workhorse."
- **Layout**: split.
- **Engagement**: SkillOpt update. Ansatz zoo saved to learner drive.
- **Speaker notes**: The learner's `ansatz_zoo.py` becomes the primitive for M9 and M10. Encourage them to add their own ansatz variants — top submissions get featured (with permission) in future cohort case studies.

---

## Module 9 — VQE (5 slides)

### Slide 56: M9 Title Card
- **On-screen**: "Module 9. VQE: gradient descent for quantum Hamiltonians."
- **Layout**: title-only.
- **Engagement**: ARM drill.
- **Speaker notes**: VQE is the algorithm that first put quantum computing on chemistry Nobel radar (small molecule ground states). It's also the pattern learners will use for optimization in M11.

### Slide 57: The Setup
- **On-screen**: Code — `qubitOp = ...`, `ansatz = TwoLocal(...)`, `optimizer = COBYLA()`, `vqe = VQE(qubitOp, ansatz, optimizer)`, `result = vqe.run(quantum_instance)`.
- **Layout**: code full-width.
- **Engagement**: run + inspect.
- **Speaker notes**: The setup pattern is worth memorizing — operator, ansatz, optimizer, backend. It's the same for every VQE problem. What changes is only the operator (which is problem-specific).

### Slide 58: Reading the Result
- **On-screen**: Result table — eigenvalue -0.0005, selection [0 1 0 1], full probability distribution.
- **Layout**: data-table with column highlights.
- **Engagement**: MCQ — "What does 'selection [0 1 0 1]' mean here?"
- **Speaker notes**: In a portfolio context, it means: don't buy asset 0, buy asset 1, don't buy 2, buy 3. Two assets selected, matches budget = 2. Perfect setup for M11. This slide is a KafCade bridge — the very output of VQE here becomes the M11 primitive.

### Slide 59: When VQE Fails
- **On-screen**: Failure modes: (a) barren plateau, (b) wrong ansatz, (c) noisy backend, (d) optimizer stuck.
- **Layout**: 4-quadrant diagnostic table.
- **Engagement**: RRSS-Solve — "Loss curve is flat. Which failure mode?"
- **Speaker notes**: Answer depends on shape — flat forever = plateau; flat then step-down = optimizer stuck in local min; noisy = shot count too low. The diagnostic table is a printable reference. Learners who master it can debug the majority of variational quantum failures independently.

### Slide 60: M9 Wrap
- **On-screen**: "VQE works. QAOA is next — same family, different flavor."
- **Layout**: split.
- **Engagement**: SkillOpt update. Day-21 retrieval touchpoint scheduled (VQE convergence diagnosis).
- **Speaker notes**: The `vqe_runner.py` primitive is saved. Learners who write more than the minimum ansatz get flagged for the capstone hard-mode variant.

---

## Module 10 — QAOA (4 slides)

### Slide 61: M10 Title Card
- **On-screen**: "Module 10. QAOA: variational for combinatorial optimization."
- **Layout**: title-only.
- **Engagement**: ARM drill.
- **Speaker notes**: QAOA sits in the same family as VQE but has more structure — the ansatz is derived from the problem Hamiltonian, not chosen freely. This makes it worse in some ways (less flexibility) and better in others (theoretical guarantees at high p).

### Slide 62: The QAOA Circuit
- **On-screen**: Alternating cost layer e^(-i γ H_C) and mixer layer e^(-i β H_M), repeated p times.
- **Layout**: diagram.
- **Engagement**: hover — click a layer to see the Hamiltonian.
- **Speaker notes**: At p=1, QAOA is a very shallow circuit. At p=∞, it converges to exact ground-state prep (adiabatic theorem). Real hardware today runs p=1 to p=3 reliably. Beyond that, noise dominates and results degrade.

### Slide 63: QAOA vs VQE
- **On-screen**: Table — VQE: free ansatz, chemistry-focused. QAOA: problem-derived ansatz, combinatorial-focused.
- **Layout**: data-table, 2 columns.
- **Engagement**: RRSS-Solve — "You have a MaxCut problem. VQE or QAOA?"
- **Speaker notes**: Answer: either works, but QAOA has theoretical guarantees for MaxCut at p=1 (Farhi et al.) so it's the natural first choice. VQE with a hardware-efficient ansatz might beat it in practice — try both, measure.

### Slide 64: M10 Wrap → Capstone
- **On-screen**: "You have every tool the capstone needs. One problem, two algorithms, one deliverable."
- **Layout**: split with capstone preview.
- **Engagement**: SkillOpt threshold check — pass gate to M11.
- **Speaker notes**: SkillOpt gates access to M11 here. Learners below threshold get a personalized remediation queue (typically one M4 refresh + one M9 refresh). No shame, no roadblock — just a redirect. The threshold is tuned so ~85% of learners pass on first attempt, ~10% pass on second, ~5% never attempt the capstone (they get a partial completion certificate at M10).

---

## Module 11 — Capstone: Portfolio Optimization (7 slides)

### Slide 65: M11 Title Card
- **On-screen**: "Module 11. Capstone. Build a quantum portfolio optimizer. Ship the memo."
- **Layout**: title-only, gold accents.
- **Engagement**: capstone brief download.
- **Speaker notes**: This is what learners paid for. The capstone brief is 2 pages: business context, deliverables, evaluation rubric. Deliverables: working notebook + 1-page stakeholder memo + optional video walkthrough.

### Slide 66: The Business Problem
- **On-screen**: "4 assets, budget B=2, risk factor q=0.5. Maximize expected return minus q·variance. Constraint: pick exactly 2."
- **Layout**: split — business context left, math formulation right.
- **Engagement**: reflection — "Which asset would you pick classically?"
- **Speaker notes**: Ground the abstract in concrete. Learners are told: you're at a hedge fund, the desk gave you 4 tickers, they want to know which 2 to hold. Explain that the math is a mean-variance formulation from Markowitz (1952), same as classical portfolio theory. Quantum is a new solver for an old problem.

### Slide 67: Encoding to Ising
- **On-screen**: Objective (in binary vars x_i) → penalty term for budget → Ising Hamiltonian via `portfolio.get_operator(mu, sigma, q, budget, penalty)`.
- **Layout**: 3-step diagram.
- **Engagement**: code walkthrough — expand each step.
- **Speaker notes**: The Ising encoding is the reduction. `x_i ∈ {0,1}` → `s_i = (1 − 2·x_i) ∈ {−1,+1}` → Pauli-Z operators. Qiskit hands us the reduction for free via `portfolio.get_operator`. Learners can inspect the returned operator's Pauli-string decomposition to see the actual Hamiltonian.

### Slide 68: Classical Reference (NumPyMinimumEigensolver)
- **On-screen**: Code + result — `Optimal: selection [0 1 0 1], value -0.0005`.
- **Layout**: code + result.
- **Engagement**: run.
- **Speaker notes**: Always establish a classical baseline. NumPyMinimumEigensolver brute-forces the eigenvalue problem. It doesn't scale, but for 4 assets it gives us the ground truth to check quantum results against.

### Slide 69: VQE Solution
- **On-screen**: Code — VQE with COBYLA and TwoLocal. Result — probability distribution over selections, top pick.
- **Layout**: code + probability chart.
- **Engagement**: run + compare.
- **Speaker notes**: VQE typically doesn't nail the exact ground state on the first run — you get a distribution. The top-probability selection may or may not match the classical answer. That's a feature: the distribution encodes solution quality across the search space, useful for downstream risk analysis.

### Slide 70: QAOA Solution
- **On-screen**: Code — QAOA with p=3, COBYLA. Result — probability distribution, top pick.
- **Layout**: code + probability chart.
- **Engagement**: run + compare with VQE.
- **Speaker notes**: QAOA typically produces a more spread-out distribution than VQE — it explores the space more broadly, exploits less. For portfolio problems this is often desirable: the top few high-probability picks give you a diversified set of candidate portfolios rather than one "best" answer.

### Slide 71: The Stakeholder Memo
- **On-screen**: Template — problem (2 sent), method (3 sent), result (2 sent), recommendation (1 sent). 200 words max.
- **Layout**: full-bleed template with placeholders.
- **Engagement**: RRSS-Synthesize — "Write it. Peer review opens for your cohort."
- **Speaker notes**: The memo is the commercial deliverable. Recruiters, hiring managers, and internal L&D partners want to see this — not the notebook. A 200-word memo written by an engineer who has understood their model is worth ten pages of textbook theory. Peer review across the cohort validates and creates cohort cohesion.

---

## Module 12 — Real Hardware & What's Next (3 slides)

### Slide 72: M12 Title Card
- **On-screen**: "Module 12. Now run it on a real quantum computer. Then choose what's next."
- **Layout**: title-only.
- **Engagement**: ARM drill.
- **Speaker notes**: The victory-lap module. Learners have all the skill they need — this module gives them access to real hardware and asks them to reflect on where they want to go next.

### Slide 73: Real Hardware, Real Noise
- **On-screen**: Same M4 Bell-state circuit, noiseless vs noisy simulator vs real hardware. Three histograms side by side.
- **Layout**: 3-column comparison chart.
- **Engagement**: run — submit to `ibm_qasm_simulator` with noise model.
- **Speaker notes**: The delta between noiseless and noisy is the current NISQ reality. |01⟩ and |10⟩ show up at 3-8% each, |00⟩ and |11⟩ drop to ~45% each. Every quantum engineer must build the intuition: real hardware is not a simulator, and error mitigation is a first-class engineering concern.

### Slide 74: The Path Forward
- **On-screen**: Three options — (A) Error Correction, (B) Quantum Machine Learning, (C) Quantum Finance Advanced. SkillOpt recommends based on your trajectory.
- **Layout**: 3-column decision matrix with personalized highlight.
- **Engagement**: metacognition prompt #3 — "Rank the 12 modules by how much you'd re-teach them. What does the ranking tell you?"
- **Speaker notes**: The final metacognition prompt lands here. Learner rankings feed the SkillOpt recommendation directly. Modules that a learner would "re-teach" are the modules they truly understood. This is the reverse of the standard end-of-course survey — instead of asking what they liked, we ask what they mastered.

---

## Frame 3 — Closing (2 slides)

### Slide 75: Your Certificate + Community
- **On-screen**: Cert preview + Discord invite + alumni-network callout.
- **Layout**: split — cert left, community right.
- **Engagement**: cert download + Discord join.
- **Speaker notes**: The cert is a verifiable link with the capstone artifact embedded. Post to LinkedIn drives organic acquisition. Discord is where cohort effects compound — alumni help future learners, we invest in seeding the first few cohorts with staff-graded questions.

### Slide 76: The Real Ending
- **On-screen**: "You're now closer to a quantum engineer than 99.9% of humans. Ship something."
- **Layout**: full-bleed statement.
- **Engagement**: "Share your capstone" prompt with tracked link.
- **Speaker notes**: Send them out with a nudge to build, not just to have a cert. The shared capstone is the top-of-funnel asset for the next cohort. Every capstone shared → estimated 4 landing-page visits, ~0.6 free-tripwire signups. This is the compounding loop.

---

**Transition to assets**: Every slide references at least one visual asset. The asset manifest maps each slide number to a specific renderable primitive — see `assets.yaml`.
