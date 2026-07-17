"""
pptx_generator.py — Quantum Computing with Qiskit MOOC deck builder.

Renders all 76 slides from slides_blueprint.md into a themed .pptx.
Palette: navy #0A1628 / teal #00D4AA / gold #FFD700 / off-white #F5F5F0.

Deps:
    pip install python-pptx tqdm

Run:
    python pptx_generator.py
Output:
    Quantum-Computing-with-Qiskit.pptx (in this directory)
"""

from pathlib import Path
from pptx import Presentation
from pptx.util import Inches, Pt, Emu
from pptx.dml.color import RGBColor
from pptx.enum.shapes import MSO_SHAPE
from pptx.enum.text import PP_ALIGN, MSO_ANCHOR
from tqdm import tqdm


# ---------- Theme ----------

NAVY = RGBColor(0x0A, 0x16, 0x28)
TEAL = RGBColor(0x00, 0xD4, 0xAA)
GOLD = RGBColor(0xFF, 0xD7, 0x00)
BODY = RGBColor(0xF5, 0xF5, 0xF0)
MUTED = RGBColor(0x6B, 0x7A, 0x8F)

SLIDE_W = Inches(13.333)
SLIDE_H = Inches(7.5)

OUTPUT_PATH = Path(__file__).parent / "Quantum-Computing-with-Qiskit.pptx"


# ---------- Slide data ----------
# Layout types: "title" | "split" | "full_bleed" | "code" | "chart" | "diagram" | "table"
# Each entry: {n, title, on_screen, layout, engagement, notes}

SLIDES = [
    # Frame 1 — Opening
    {"n": 1, "title": "Quantum Computing with Qiskit",
     "on_screen": "From complex numbers to a running portfolio optimizer, in six weeks.",
     "layout": "full_bleed",
     "engagement": "—",
     "notes": "Set the tone in the first ten seconds. No apologies, no 'this is a hard field.' The Bloch sphere is what learners will be drawing from memory by Module 2. In six weeks they'll ship code that a physics PhD from 2015 would have called impossible. The goal isn't to teach quantum mechanics — it's to make engineers who build with quantum primitives."},

    {"n": 2, "title": "What This Course Is (And Isn't)",
     "on_screen": "IS: build working circuits, ship a portfolio optimizer, credential in 6-8 weeks.\nIS NOT: physics theory, math derivations, career advice.",
     "layout": "split",
     "engagement": "Reflection: Which side did you come here for?",
     "notes": "Engineers bounce off quantum courses because of the expectation mismatch. We set the contract up front. The reflection captures intent for EvoMetaClaw: 'theory' learners get more optional-depth callouts; 'build' learners get fewer."},

    {"n": 3, "title": "The 12-Module Map",
     "on_screen": "M0 Cold Start → M1 Math → M2 Qubit → M3 Gates → M4 Entanglement → M5 Scale → M6 BV → M7 Grover → M8 Variational → M9 VQE → M10 QAOA → M11 Capstone → M12 Hardware.",
     "layout": "diagram",
     "engagement": "Hover any module to preview its capstone.",
     "notes": "Show the whole arc so learners know where each module fits. Modules compound: the Bell-state factory from M4 is a Grover primitive in M7 and a VQE test fixture in M9. KafCade in action — state persists forward. Skip M4 and code breaks by M9."},

    {"n": 4, "title": "The Cold Start Promise",
     "on_screen": "By minute 6 of Module 0, you will have measured entanglement. Not read about it. Measured it.",
     "layout": "full_bleed",
     "engagement": "6:00 countdown timer visual.",
     "notes": "Sets the KPI — median time-to-first-Bell-state ≤ 6 minutes from enrollment. It's a commercial claim. Repeat at the end of M0 as verification. Learners who beat 6 minutes get a shareable 'First Bell State' achievement asset — organic social loop."},

    # Module 0
    {"n": 5, "title": "Module 0",
     "on_screen": "Your first Bell state, in 90 seconds of Python.",
     "layout": "title",
     "engagement": "Open Colab.",
     "notes": "The whole point of M0 is not teaching — it's proving the platform works. Zero prerequisites. No math yet. Learner clicks Colab, hits Runtime → Run All, watches the histogram render."},

    {"n": 6, "title": "The Six Lines",
     "on_screen": "from qiskit import QuantumCircuit, execute, Aer\nqc = QuantumCircuit(2, 2)\nqc.h(0); qc.cx(0, 1); qc.measure([0,1],[0,1])\nresult = execute(qc, Aer.get_backend('qasm_simulator'), shots=1024).result()\nprint(result.get_counts())",
     "layout": "code",
     "engagement": "Copy button telemetry event.",
     "notes": "The six lines are frozen — no modification asked. See quantum entanglement rendered as a chart in 90 seconds. Save the 'understand each line' for M2-M4. Emphasize: this code is not a toy — it's the exact primitive used in Shor's algorithm, quantum teleportation, and their capstone."},

    {"n": 7, "title": "What You Just Saw",
     "on_screen": "Two bars: |00⟩ ~50%, |11⟩ ~50%. The two qubits are perfectly correlated. Neither is 0 or 1 until measured. Both agree.",
     "layout": "chart",
     "engagement": "MCQ: Why are |01⟩ and |10⟩ missing?",
     "notes": "First RRSS-Recognize question. Options: (a) noise (b) entanglement (c) the CNOT gate. Correct: (b) and (c) — the CNOT creates entanglement, which is why 01 and 10 don't appear. First SkillOpt data point. Learner picking (a) gets a 30-second remediation clip explaining a simulator has no noise."},

    {"n": 8, "title": "Change One Thing",
     "on_screen": "Delete the CX line. Re-run. What happens?",
     "layout": "split",
     "engagement": "Micro-task: type prediction before revealing.",
     "notes": "Retrieval before result. Predict, then verify. Without CX, four equal bars (~0.25 each) — superposition without entanglement. Intuition anchor for M4. SkillOpt logs prediction accuracy: high accuracy fast-forwards through M2's basics; low accuracy slows and expands M2."},

    {"n": 9, "title": "M0 Wrap — What You Now Have",
     "on_screen": "You have: working Qiskit install, saved notebook, one measured entanglement.\nYou do not yet have: any idea why.",
     "layout": "split",
     "engagement": "SkillOpt: Qubit-Intuition 42/100. Let's build.",
     "notes": "First SkillOpt visualization. Single skill rating, single dimension. Low because we haven't taught anything yet — that's the point. Every module raises it. By M11 the rating is 400+ and gates the capstone. Bridge to M1: 'You cannot debug what you cannot describe.'"},

    # Module 1
    {"n": 10, "title": "Module 1",
     "on_screen": "The math you already know, wearing different clothes.",
     "layout": "title",
     "engagement": "ARM drill (3 M0 questions).",
     "notes": "Every module begins with an ARM (Anchor + Retrieve + Master) drill on the prior module. Failure re-plays M0 slide 7. Success unlocks M1. Spaced retrieval on Day-1 material at Day-2 is the highest-ROI intervention in adult learning research."},

    {"n": 11, "title": "The Renaming Table",
     "on_screen": "np.array([1,0]) = |0⟩  |  np.conj().T = ⟨A|  |  np.dot = ⟨A|B⟩  |  np.kron = |A⟩⊗|B⟩",
     "layout": "table",
     "engagement": "—",
     "notes": "Every quantum notation on the right is a NumPy operation on the left. Show once, print as a poster. The intimidation of Dirac notation collapses when you see it's just a coordinate change. Keep this slide open in a second monitor for the next four modules."},

    {"n": 12, "title": "Inner Product, Live",
     "on_screen": "A = np.array([[1],[4-5j],[5],[3]])\nB = np.array([1, 5, -4j, -1j])\nnp.dot(B, A)  # → array([21.-48.j])",
     "layout": "code",
     "engagement": "Predict: real or complex?",
     "notes": "Prediction before execution. Complex answer 21 - 48i lands. Learners who predicted 'real' get a mini-lesson on why quantum inner products live in ℂ. We're not deriving from axioms — running code and reading output back into math."},

    {"n": 13, "title": "Tensor Products & Why They Matter",
     "on_screen": "np.kron(|0⟩,|0⟩) = [1,0,0,0].T\n2 qubits → ℂ⁴, 3 qubits → ℂ⁸, n qubits → ℂ^(2ⁿ)",
     "layout": "diagram",
     "engagement": "MCQ: How many complex numbers describe 50 qubits?",
     "notes": "Answer: 2^50 ≈ 10^15. This is the 'why quantum' moment — state space is exponential in qubit count. A classical simulator hits a wall around 40 qubits (petabyte memory). Theoretical floor of quantum advantage."},

    {"n": 14, "title": "M1 Wrap + Retrieval Preview",
     "on_screen": "You now speak quantum math. Next module: geometry.",
     "layout": "split",
     "engagement": "SkillOpt update. Qubit-Intuition 42 → 58.",
     "notes": "Show the score move. M2 shifts from algebra to geometry. Day-3 retrieval touchpoint lands in learner's inbox in 72 hours — not optional, but missing doesn't gate. SkillOpt penalizes the score."},

    # Module 2
    {"n": 15, "title": "Module 2",
     "on_screen": "The qubit is not a bit. It's a point on a sphere.",
     "layout": "title",
     "engagement": "ARM drill (5 M1 questions).",
     "notes": "The pop-science lie — 'a qubit is both 0 and 1' — is the biggest source of confusion. Replace it with geometry from the first slide. If a learner leaves M2 with one image, we want it to be the sphere, not a Schrödinger cat."},

    {"n": 16, "title": "State Vector = Bloch Point",
     "on_screen": "|ψ⟩ = α|0⟩ + β|1⟩, with |α|² + |β|² = 1.\n|0⟩ north pole, |1⟩ south pole, |+⟩ equator front.",
     "layout": "split",
     "engagement": "Click any point on sphere to reveal (α, β).",
     "notes": "The normalization constraint is the geometric constraint: unit-length vectors trace the surface of a sphere. Antipodal points are orthogonal — |0⟩ and |1⟩ are 180° apart. Perpendicular points on the sphere are only 90° apart in state space (H is a 90° rotation). This asymmetry confuses everyone once. Own it."},

    {"n": 17, "title": "The Six Cardinal States",
     "on_screen": "|0⟩, |1⟩, |+⟩, |−⟩, |+i⟩, |−i⟩. Their (α, β) values in the reference table.",
     "layout": "diagram",
     "engagement": "Micro-task: draw the sphere from memory.",
     "notes": "These six are the palette for most single-qubit reasoning. Memorize them. The canvas draw is deliberately low-fidelity — the point is spatial recall, not artistic accuracy. SkillOpt reads pole placement as a proxy for geometric understanding."},

    {"n": 18, "title": "Basis State Construction via Tensor",
     "on_screen": "np.kron(ket_zero, ket_zero) = [1,0,0,0] → |00⟩\nSame pattern for |01⟩, |10⟩, |11⟩.",
     "layout": "code",
     "engagement": "RRSS-Solve: which np.kron call gives |10⟩?",
     "notes": "Order matters. np.kron(|1⟩,|0⟩) = |10⟩, not |01⟩. This bug costs every learner ~30 minutes at some point. Front-load it. Refer back to the renaming table (slide 11) to keep momentum."},

    {"n": 19, "title": "Bloch Sphere Breaks After 1 Qubit",
     "on_screen": "One qubit = one sphere. Two qubits = no sphere. Twenty qubits = no picture at all.",
     "layout": "full_bleed",
     "engagement": "Reflection: What's the largest system you think you can visualize?",
     "notes": "Single Point of Failure moment. Learners cling to Bloch sphere and get lost at M4 when we introduce entanglement — entangled states are not products of Bloch vectors. Signpost the limitation now. Their answer feeds M4's cognitive-load routing."},

    {"n": 20, "title": "M2 Wrap",
     "on_screen": "You can now draw any single-qubit state. Gates come next — they're just rotations.",
     "layout": "split",
     "engagement": "Metacognition #1: Draw the Bloch sphere. Explain it in 60 seconds.",
     "notes": "First of three deliberate metacognition prompts. The 60-second explanation is a fluency test. 'A qubit is like a bit but both at once' → flagged for M4 remediation. 'A state on a sphere' → advance normally."},

    # Module 3
    {"n": 21, "title": "Module 3",
     "on_screen": "Five gates. Every quantum program you'll ever read.",
     "layout": "title",
     "engagement": "ARM drill.",
     "notes": "The single-qubit gate zoo has hundreds of entries but 90% of quantum circuits use I, X, Y, Z, H, S, T. We teach the first five formally and mention S/T as parameterized cousins."},

    {"n": 22, "title": "The Pauli Matrices",
     "on_screen": "I = does nothing.  X = bit flip.  Y = bit + phase.  Z = phase flip.",
     "layout": "table",
     "engagement": "MCQ: Which gate takes |0⟩ → |1⟩?",
     "notes": "Frame Pauli as classical bit ops plus phase. X is NOT. Z is a phase gate. Y is both. I is nothing. The single-line labels are what the learner should retain — matrix is a reference, not a memorization target."},

    {"n": 23, "title": "Hadamard = Superposition Maker",
     "on_screen": "H = (1/√2)[[1,1],[1,-1]]. H|0⟩ = |+⟩. H|1⟩ = |−⟩. H is its own inverse.",
     "layout": "split",
     "engagement": "Predict: H(H|0⟩) = ?",
     "notes": "Answer: |0⟩. H is its own inverse. Foundational property learners use every time they build an oracle-based algorithm (BV, Grover). The 90° Bloch rotation intuition — H rotates around X+Z axis by π — makes the 'H at start and H at end' pattern feel inevitable rather than magic."},

    {"n": 24, "title": "Building & Running Your First Gate Circuit",
     "on_screen": "qc = QuantumCircuit(1); qc.h(0)\nbackend = Aer.get_backend('statevector_simulator')\nout = execute(qc, backend).result().get_statevector()\nplot_bloch_multivector(out)",
     "layout": "code",
     "engagement": "Run in Colab.",
     "notes": "This is the B (Build) in B+P+D. From here every module has runnable code. Learners who don't run it are gated at the next assessment. Statevector simulator is the safe sandbox — no noise, no shots, exact answers. Real hardware waits for M12."},

    {"n": 25, "title": "Gate Cheat Sheet",
     "on_screen": "X = bit flip.  Z = phase flip.  H = superposition.  S = √Z.  T = √S.",
     "layout": "table",
     "engagement": "Download as PDF.",
     "notes": "Distribute the cheat sheet aggressively. Learners screenshot it, share it, keep it open. This is the shareable asset that drives organic acquisition. Watermark ('Quantum Computing with Qiskit') in corner. Track downloads as a top-of-funnel signal."},

    {"n": 26, "title": "M3 Wrap",
     "on_screen": "You have a gate palette. Next module: what happens when gates connect two qubits.",
     "layout": "split",
     "engagement": "RRSS-Solve: repair a broken 1-qubit circuit.",
     "notes": "2-minute timed. Learners get a circuit that was supposed to produce |−⟩ but produces |+⟩. Fix: add a Z gate. Fast solvers advance; slow solvers get an extra retrieval drill queued for Day 3."},

    # Module 4
    {"n": 27, "title": "Module 4",
     "on_screen": "Einstein called this 'spooky.' You will make it happen.",
     "layout": "title",
     "engagement": "ARM drill.",
     "notes": "Marketing hook for the whole course. If learners finish only one module, we want it to be this one. 'Spooky' is a deliberate rebrand — physics-adjacent learners recognize the Einstein reference; engineer-first learners take it at face value."},

    {"n": 28, "title": "Two-Qubit State Space",
     "on_screen": "|ψ⟩ = a₀₀|00⟩ + a₀₁|01⟩ + a₁₀|10⟩ + a₁₁|11⟩\n4 complex amplitudes for 2 qubits.",
     "layout": "split",
     "engagement": "MCQ: Is |ψ⟩ = ½(|00⟩+|01⟩+|10⟩+|11⟩) entangled?",
     "notes": "Answer: no. Factors as (|0⟩+|1⟩)⊗(|0⟩+|1⟩)/2 = |++⟩. Separable. This is the intuition trap: not every superposition is entangled. Wrong answers get a 60-second inline explanation with factoring shown."},

    {"n": 29, "title": "CNOT — The Entangling Gate",
     "on_screen": "Control 0 → target unchanged. Control 1 → target flipped.",
     "layout": "split",
     "engagement": "Predict: H on q0, then CX. Final state?",
     "notes": "The predict is the whole point of the module. Learners with M2/M3 intuition can piece it: H makes q0 into |+⟩, CX conditionally flips q1, result is ½(|00⟩+|11⟩) — a Bell state. Reveal after prediction. One of the moments the platform earns its price."},

    {"n": 30, "title": "Building a Bell State",
     "on_screen": "qc = QuantumCircuit(2); qc.h(0); qc.cx(0,1)\nstatevector = [0.707, 0, 0, 0.707]",
     "layout": "code",
     "engagement": "Run + 1000 shots + histogram.",
     "notes": "Learner sees ~500 counts on |00⟩, ~500 on |11⟩, near-zero on others. Same histogram as M0 slide 7. Callback: 'That's why the CNOT deletion killed the correlation.' KafCade in motion — M0 primitive is now grounded."},

    {"n": 31, "title": "All Four Bell States",
     "on_screen": "00:I → (|00⟩+|11⟩)/√2\n01:Z → (|00⟩−|11⟩)/√2\n10:X → (|01⟩+|10⟩)/√2\n11:Y → (|01⟩−|10⟩)/√2",
     "layout": "table",
     "engagement": "RRSS-Synthesize: Build (|00⟩−|11⟩)/√2.",
     "notes": "Answer: apply Z on q0 after H, before CX (or Z after CX on either qubit). Reinforces M3 palette + M4 mechanics. Fast solvers unlock M4 hard-mode; slow ones get an inline hint budget."},

    {"n": 32, "title": "M4 Wrap — What You Just Built",
     "on_screen": "You built entanglement. This primitive powers Grover, VQE, Shor, and your capstone. Save this notebook.",
     "layout": "split",
     "engagement": "SkillOpt jump. Save-to-Drive telemetry.",
     "notes": "Save telemetry matters — learners who keep the notebook active complete at 2.3× the rate. Prompt is a directive, not a suggestion. Day-7 retrieval touchpoint (untimed Bell state from scratch) announced here."},

    # Module 5
    {"n": 33, "title": "Module 5",
     "on_screen": "Debug quantum circuits like you debug production Python.",
     "layout": "title",
     "engagement": "ARM drill.",
     "notes": "The engineer-shaped detour. No fancy algorithm but delivers the debugging skill that separates learners who finish from learners who abandon. Frame as a professional workflow module — barriers, qc.draw(), shot statistics, transpilation."},

    {"n": 34, "title": "Barriers = Log Statements",
     "on_screen": "Circuit with 3 barriers separating prep, oracle, measurement. Barriers are print().",
     "layout": "full_bleed",
     "engagement": "—",
     "notes": "Barriers don't affect execution but prevent transpiler re-ordering across them. Use them like logging in production. Every barrier is a checkpoint you can inspect."},

    {"n": 35, "title": "Reading a Circuit Diagram",
     "on_screen": "H on q0, CX(0,1), Z on q1, measure. Labels: control, target, measurement register.",
     "layout": "diagram",
     "engagement": "Micro-task: identify the entangling gate.",
     "notes": "The qc.draw() output is the closest thing quantum has to a stack trace. Fluency — top-down, left-to-right, wire = qubit — unblocks every future debugging session."},

    {"n": 36, "title": "Shot Statistics",
     "on_screen": "For p(|11⟩) = 0.5, 100 shots gives σ ≈ 5.\nTo distinguish 0.5 vs 0.6: ~400 shots.\nRule: N ≈ 1/ε² for ±ε confidence.",
     "layout": "chart",
     "engagement": "RRSS-Solve: ±1% confidence needs how many shots?",
     "notes": "Answer: ~10 000 shots. This intuition separates 'quantum works' from 'quantum works in expectation.' Learners who under-shoot see noisy garbage and blame the quantum. Educate so they blame their sample size."},

    {"n": 37, "title": "M5 Wrap",
     "on_screen": "You can now debug. Next: your first quantum advantage — Bernstein-Vazirani.",
     "layout": "split",
     "engagement": "SkillOpt update. Debugging playbook saved.",
     "notes": "The playbook (barriers + draw + shot rules) is a reusable primitive. Future modules assume learners have it. Skippers are flagged — algorithms in M6+ get 3× harder to debug without it."},

    # Module 6
    {"n": 38, "title": "Module 6",
     "on_screen": "One quantum query beats N classical queries. Watch.",
     "layout": "title",
     "engagement": "ARM drill.",
     "notes": "BV is the first algorithm where quantum advantage is provable, obvious, and small enough to teach in one session. Do not skip in favor of Grover — the intuition for phase kickback is essential for everything after."},

    {"n": 39, "title": "The Problem",
     "on_screen": "Secret string s ∈ {0,1}ⁿ.  Oracle returns f(x) = s·x mod 2.  Find s.",
     "layout": "split",
     "engagement": "MCQ: How many classical queries to find s?",
     "notes": "Answer: n (one bit at a time). Baseline. Quantum answer is 1. Emphasize the gap — 10× to 100× to 1000× depending on n. For n = 6, one shot vs six classical queries. Not huge at n = 6, but scaling is the point."},

    {"n": 40, "title": "The Circuit",
     "on_screen": "n+1 qubit circuit. Input register: H, oracle, H. Output register: X, H. Measure input register.",
     "layout": "diagram",
     "engagement": "Hover each stage to reveal state.",
     "notes": "H-sandwich around the oracle is the algorithmic core. First H creates uniform superposition. Oracle imprints a phase pattern (via kickback). Second H maps the phase pattern to a computational basis state — exactly s. Measure and read."},

    {"n": 41, "title": "Phase Kickback (The Trick)",
     "on_screen": "Oracle: |x⟩|y⟩ → |x⟩|y ⊕ f(x)⟩\nWith y = |−⟩: |x⟩ → (−1)^f(x) |x⟩",
     "layout": "split",
     "engagement": "Reflection: Where does the minus sign go?",
     "notes": "The densest concept in M6 and one of two SPOFs (with Grover diffusion). The minus sign lives on the input register because |−⟩ is an eigenstate of X with eigenvalue −1. Learners who don't get it → a 3-minute inline 'how phases get remembered' side lesson."},

    {"n": 42, "title": "Run It",
     "on_screen": "6+1 qubit circuit, oracle for s=101011.\nexecute(shots=1) → {'101011': 1}\nOne shot. One shot.",
     "layout": "code",
     "engagement": "RRSS-Synthesize: your own secret s, verify in one shot.",
     "notes": "The moment learners see quantum advantage on their laptop. Platform generates a unique secret per learner. Success = one shot recovers the string. Failure modes: wrong oracle CNOT positions, missing X-H on ancilla. Platform provides inline diff view."},

    {"n": 43, "title": "M6 Wrap",
     "on_screen": "You just did what took 20 years of quantum research to discover, in 20 minutes. Grover is next.",
     "layout": "split",
     "engagement": "SkillOpt update. Day-14 retrieval touchpoint.",
     "notes": "The '20 minutes / 20 years' framing keeps learners motivated for harder Grover. Retrieval touchpoint at Day 14 is Grover iteration count under time pressure."},

    # Module 7
    {"n": 44, "title": "Module 7",
     "on_screen": "Grover: √N search. The teacher of amplitude amplification.",
     "layout": "title",
     "engagement": "ARM drill.",
     "notes": "Densest module and second SPOF. Cognitive load 5/5. Signpost explicitly — this will feel hard, and that's normal. Bouncers get routed to a 15-min 'Grover Intuition' remediation deck focusing on rotation geometry."},

    {"n": 45, "title": "The Search Problem",
     "on_screen": "N items. One (or k) marked.\nClassical: N/2 queries expected. Grover: √N.",
     "layout": "chart",
     "engagement": "Hover to set N and see the delta.",
     "notes": "N = 1000: classical ~500, Grover ~32. N = 10⁶: classical ~500 000, Grover ~1000. Quadratic speedup, not exponential — but applies to the biggest class of problems: unstructured search."},

    {"n": 46, "title": "The Grover Operator",
     "on_screen": "Q = A · S₀ · A† · Sf\nSf marks answer.  S₀ reflects around origin.  A is state prep.",
     "layout": "split",
     "engagement": "Replay 4-panel rotation animation.",
     "notes": "Two reflections make a rotation. Geometric heart of Grover — apply Q k times to rotate the state vector from uniform superposition to the marked state. k = ⌊π/4 · √N/k⌋ for k marked states. Overshoot and you rotate past the answer."},

    {"n": 47, "title": "Iteration Count Matters",
     "on_screen": "Success probability is sinusoidal in iteration count. Peak near k = π/4·√(N/k).",
     "layout": "chart",
     "engagement": "RRSS-Solve: N = 16, k = 1. Optimal iterations?",
     "notes": "Answer: π/4 · √16 ≈ 3.14 → round to 3. Under-iterate and probability is low; over-iterate and you pass the peak. This tuning is the practical craft of Grover."},

    {"n": 48, "title": "Textbook Grover, Live",
     "on_screen": "oracle = QuantumCircuit(2); oracle.cz(0,1)\ngrover = Grover(oracle=oracle, good_state=['11'])\nresult = grover.run(quantum_instance=qasm_simulator)\n# Success! Top measurement: 11",
     "layout": "code",
     "engagement": "Run + inspect.",
     "notes": "Qiskit hands us the operator wrapped in a class. Learners who ran raw Qiskit 0.x cells notice the abstraction level. Modern Qiskit primitives are cleaner — flag for M12."},

    {"n": 49, "title": "Bit-Flip → Phase-Flip Oracle",
     "on_screen": "X-H sandwich around a bit-flip target = phase-flip oracle. Universal converter.",
     "layout": "split",
     "engagement": "Micro-task: convert a bit-flip oracle for '110' to phase-flip.",
     "notes": "The oracle you write from a truth table is bit-flip. Grover needs phase-flip. X-H sandwich is a universal converter. More valuable than knowing Grover itself — applies to every oracle-based algorithm."},

    {"n": 50, "title": "M7 Wrap",
     "on_screen": "You survived the densest module. Variational algorithms next — hybrid quantum-classical.",
     "layout": "split",
     "engagement": "Metacognition #2: Explain quantum speedup in 3 sentences, no jargon.",
     "notes": "Second metacognition prompt. Clusters: 'quantum tries all answers at once' → pop-science trope, flag for M8 remediation. 'Quantum uses interference to amplify right answers' → engineer-grade, advance. Novel answer → high signal, boost score. EvoMetaClaw reads semantic content, not keywords."},

    # Module 8
    {"n": 51, "title": "Module 8",
     "on_screen": "The bridge from theory to now-usable quantum computing.",
     "layout": "title",
     "engagement": "ARM drill.",
     "notes": "Pivot module. Grover and BV are teaching algorithms — beautiful but noise-fragile. Variational circuits are what actually runs on today's hardware. Where the course starts paying job-market dividends."},

    {"n": 52, "title": "The Hybrid Loop",
     "on_screen": "Quantum: prepare U(θ)|0⟩, measure.  Classical: compute cost, propose new θ.  Loop.",
     "layout": "diagram",
     "engagement": "Click quantum or classical side for detail.",
     "notes": "Frame variational as ML training but with a quantum 'model.' Ansatz = architecture, θ = weights, Hamiltonian = loss. COBYLA/SPSA/Adam proposes θ updates. Worth memorizing — collapses a huge conceptual barrier."},

    {"n": 53, "title": "Ansatz Design",
     "on_screen": "TwoLocal(n_qubits, 'ry', 'cz', reps=3, entanglement='full')\nRotation layer → entangling layer → repeat.",
     "layout": "code",
     "engagement": "Predict: reps=1 vs reps=3 on a hard problem?",
     "notes": "Answer is nuanced. reps=1 under-parameterized. reps=3 often enough. reps=10 hits barren plateaus. Expressibility-vs-trainability tradeoff. Give intuition, defer theory."},

    {"n": 54, "title": "Barren Plateaus (The Watch-Out)",
     "on_screen": "Random deep ansatze have exponentially vanishing gradients. Warm-start or hardware-efficient design fixes this.",
     "layout": "full_bleed",
     "engagement": "Reflection: Where else in ML have you seen vanishing gradients?",
     "notes": "RNN vanishing-gradient analogy is exact and helps ML-fluent learners. Fix pattern is similar: initialize thoughtfully, use structured ansatze, avoid random deep. 'For further reading' flag — don't derive here."},

    {"n": 55, "title": "M8 Wrap",
     "on_screen": "You have the ML→QC translation. Next: VQE, the workhorse.",
     "layout": "split",
     "engagement": "SkillOpt update. ansatz_zoo.py saved.",
     "notes": "Learner's ansatz_zoo.py is a primitive for M9 and M10. Encourage them to add their own variants — top submissions get featured (with permission) in future cohort case studies."},

    # Module 9
    {"n": 56, "title": "Module 9",
     "on_screen": "VQE: gradient descent for quantum Hamiltonians.",
     "layout": "title",
     "engagement": "ARM drill.",
     "notes": "VQE put quantum computing on chemistry Nobel radar (small molecule ground states). Also the pattern learners will use for optimization in M11."},

    {"n": 57, "title": "The Setup",
     "on_screen": "qubitOp = ...; ansatz = TwoLocal(...)\noptimizer = COBYLA()\nvqe = VQE(qubitOp, ansatz, optimizer)\nresult = vqe.run(quantum_instance)",
     "layout": "code",
     "engagement": "Run + inspect.",
     "notes": "The setup pattern is worth memorizing — operator, ansatz, optimizer, backend. Same for every VQE problem. What changes is only the operator (problem-specific)."},

    {"n": 58, "title": "Reading the Result",
     "on_screen": "Optimal: selection [0 1 0 1], value -0.0005, probability 1.0",
     "layout": "table",
     "engagement": "MCQ: What does 'selection [0 1 0 1]' mean here?",
     "notes": "In portfolio context: don't buy asset 0, buy asset 1, don't buy 2, buy 3. Two assets selected, matches budget = 2. Perfect setup for M11. KafCade bridge — VQE output here becomes M11 primitive."},

    {"n": 59, "title": "When VQE Fails",
     "on_screen": "Failure modes: (a) barren plateau, (b) wrong ansatz, (c) noisy backend, (d) optimizer stuck.",
     "layout": "table",
     "engagement": "RRSS-Solve: Loss curve is flat. Which failure mode?",
     "notes": "Depends on shape: flat forever = plateau; flat then step-down = optimizer stuck in local min; noisy = shot count too low. Printable reference. Mastery unblocks the majority of variational quantum failures independently."},

    {"n": 60, "title": "M9 Wrap",
     "on_screen": "VQE works. QAOA is next — same family, different flavor.",
     "layout": "split",
     "engagement": "SkillOpt update. Day-21 retrieval touchpoint.",
     "notes": "vqe_runner.py primitive saved. Learners who write more than the minimum ansatz are flagged for capstone hard-mode variant."},

    # Module 10
    {"n": 61, "title": "Module 10",
     "on_screen": "QAOA: variational for combinatorial optimization.",
     "layout": "title",
     "engagement": "ARM drill.",
     "notes": "Same family as VQE but more structure — ansatz is derived from problem Hamiltonian, not chosen freely. Less flexibility, better theoretical guarantees at high p."},

    {"n": 62, "title": "The QAOA Circuit",
     "on_screen": "Alternating cost layer e^(-iγH_C) and mixer layer e^(-iβH_M), repeated p times.",
     "layout": "diagram",
     "engagement": "Hover a layer to see the Hamiltonian.",
     "notes": "p=1: shallow circuit. p=∞: converges to exact ground-state prep (adiabatic theorem). Real hardware today runs p=1 to p=3 reliably. Beyond that, noise dominates."},

    {"n": 63, "title": "QAOA vs VQE",
     "on_screen": "VQE: free ansatz, chemistry-focused.\nQAOA: problem-derived ansatz, combinatorial-focused.",
     "layout": "table",
     "engagement": "RRSS-Solve: MaxCut problem — VQE or QAOA?",
     "notes": "Either works. QAOA has theoretical guarantees for MaxCut at p=1 (Farhi et al.), so it's the natural first choice. VQE with a hardware-efficient ansatz might beat it in practice — try both, measure."},

    {"n": 64, "title": "M10 Wrap → Capstone",
     "on_screen": "You have every tool the capstone needs. One problem, two algorithms, one deliverable.",
     "layout": "split",
     "engagement": "SkillOpt threshold check — pass gate to M11.",
     "notes": "SkillOpt gates access to M11 here. Below threshold → personalized remediation queue (typically M4 refresh + M9 refresh). Threshold tuned so ~85% pass first attempt, ~10% pass second, ~5% never attempt capstone (get partial completion cert at M10)."},

    # Module 11
    {"n": 65, "title": "Module 11 — Capstone",
     "on_screen": "Build a quantum portfolio optimizer. Ship the memo.",
     "layout": "title",
     "engagement": "Download capstone brief.",
     "notes": "What learners paid for. Brief is 2 pages: business context, deliverables, evaluation rubric. Deliverables: working notebook + 1-page stakeholder memo + optional video walkthrough."},

    {"n": 66, "title": "The Business Problem",
     "on_screen": "4 assets, budget B=2, risk factor q=0.5.\nMaximize expected return minus q·variance. Pick exactly 2.",
     "layout": "split",
     "engagement": "Reflection: which asset would you pick classically?",
     "notes": "Ground the abstract. You're at a hedge fund, desk gave you 4 tickers, they want to know which 2 to hold. Math is mean-variance from Markowitz (1952) — same as classical portfolio theory. Quantum is a new solver for an old problem."},

    {"n": 67, "title": "Encoding to Ising",
     "on_screen": "Objective (binary vars) → penalty term for budget → Ising Hamiltonian\nvia portfolio.get_operator(mu, sigma, q, budget, penalty).",
     "layout": "diagram",
     "engagement": "Expand each step.",
     "notes": "Ising encoding is the reduction. x_i ∈ {0,1} → s_i = (1 − 2·x_i) ∈ {−1,+1} → Pauli-Z operators. Qiskit hands us the reduction. Learners can inspect the operator's Pauli-string decomposition."},

    {"n": 68, "title": "Classical Reference",
     "on_screen": "exact_eigensolver = NumPyMinimumEigensolver(qubitOp)\n# Optimal: selection [0 1 0 1], value -0.0005",
     "layout": "code",
     "engagement": "Run.",
     "notes": "Always establish a classical baseline. NumPyMinimumEigensolver brute-forces the eigenvalue problem. Doesn't scale, but for 4 assets gives ground truth to check quantum results against."},

    {"n": 69, "title": "VQE Solution",
     "on_screen": "vqe = VQE(qubitOp, TwoLocal(...), COBYLA())\n# top selection [0 0 1 1], probability 0.75",
     "layout": "chart",
     "engagement": "Run + compare.",
     "notes": "VQE typically doesn't nail the exact ground state on first run — you get a distribution. Top-probability selection may or may not match the classical answer. Feature: the distribution encodes solution quality across the search space."},

    {"n": 70, "title": "QAOA Solution",
     "on_screen": "qaoa = QAOA(qubitOp, COBYLA(), p=3)\n# top selection [0 1 0 1], probability 0.17 (matches classical)",
     "layout": "chart",
     "engagement": "Run + compare with VQE.",
     "notes": "QAOA typically produces a more spread distribution than VQE — explores broader, exploits less. For portfolio problems this is desirable: top few picks give a diversified set of candidate portfolios rather than one 'best' answer."},

    {"n": 71, "title": "The Stakeholder Memo",
     "on_screen": "Template: problem (2 sent) · method (3 sent) · result (2 sent) · recommendation (1 sent). 200 words max.",
     "layout": "full_bleed",
     "engagement": "RRSS-Synthesize: write it. Peer review opens for your cohort.",
     "notes": "The memo is the commercial deliverable. Recruiters and hiring managers want to see this — not the notebook. A 200-word memo written by an engineer who understood their model is worth ten pages of textbook theory. Peer review validates and creates cohort cohesion."},

    # Module 12
    {"n": 72, "title": "Module 12",
     "on_screen": "Now run it on a real quantum computer. Then choose what's next.",
     "layout": "title",
     "engagement": "ARM drill.",
     "notes": "Victory-lap module. Learners have all the skill they need. Real hardware access + reflect on where they want to go next."},

    {"n": 73, "title": "Real Hardware, Real Noise",
     "on_screen": "Same M4 Bell state, noiseless vs noisy simulator vs real hardware. Three histograms.",
     "layout": "chart",
     "engagement": "Submit to ibm_qasm_simulator with noise model.",
     "notes": "Delta between noiseless and noisy is the current NISQ reality. |01⟩ and |10⟩ show up at 3-8% each, |00⟩ and |11⟩ drop to ~45%. Every quantum engineer must build the intuition: real hardware is not a simulator, and error mitigation is a first-class engineering concern."},

    {"n": 74, "title": "The Path Forward",
     "on_screen": "(A) Error Correction   (B) Quantum Machine Learning   (C) Quantum Finance Advanced\nSkillOpt recommends based on your trajectory.",
     "layout": "table",
     "engagement": "Metacognition #3: Rank the 12 modules by how much you'd re-teach them.",
     "notes": "Final metacognition prompt lands here. Rankings feed SkillOpt recommendation directly. Modules a learner would 're-teach' are the modules they truly understood. Reverse of standard end-of-course survey — we ask what they mastered, not what they liked."},

    # Frame 3 — Closing
    {"n": 75, "title": "Your Certificate + Community",
     "on_screen": "Verifiable certificate with your capstone embedded. Discord invite. Alumni network.",
     "layout": "split",
     "engagement": "Download cert. Join Discord.",
     "notes": "Cert is a verifiable link with capstone artifact embedded. Post to LinkedIn drives organic acquisition. Discord is where cohort effects compound. Invest in seeding first cohorts with staff-graded questions."},

    {"n": 76, "title": "The Real Ending",
     "on_screen": "You're now closer to a quantum engineer than 99.9% of humans. Ship something.",
     "layout": "full_bleed",
     "engagement": "Share your capstone.",
     "notes": "Send them out with a nudge to build, not just to have a cert. Shared capstone = top-of-funnel asset for next cohort. Every capstone shared → estimated 4 landing-page visits, ~0.6 free-tripwire signups. Compounding loop."},
]


# ---------- Rendering primitives ----------

def _set_slide_bg(slide, color):
    """Fill entire slide background with a solid color."""
    bg = slide.background
    fill = bg.fill
    fill.solid()
    fill.fore_color.rgb = color


def _add_module_badge(slide, text):
    """Small teal badge in the upper-left corner with module tag."""
    left, top = Inches(0.4), Inches(0.3)
    width, height = Inches(1.6), Inches(0.4)
    box = slide.shapes.add_shape(MSO_SHAPE.ROUNDED_RECTANGLE, left, top, width, height)
    box.fill.solid()
    box.fill.fore_color.rgb = TEAL
    box.line.fill.background()
    tf = box.text_frame
    tf.margin_left = Inches(0.1)
    tf.margin_right = Inches(0.1)
    tf.margin_top = Inches(0.05)
    tf.margin_bottom = Inches(0.05)
    p = tf.paragraphs[0]
    p.alignment = PP_ALIGN.CENTER
    run = p.add_run()
    run.text = text
    run.font.name = "Inter"
    run.font.size = Pt(12)
    run.font.bold = True
    run.font.color.rgb = NAVY


def _add_title(slide, text, y=Inches(0.9), size=Pt(36), color=GOLD, align=PP_ALIGN.LEFT):
    box = slide.shapes.add_textbox(Inches(0.6), y, SLIDE_W - Inches(1.2), Inches(1.0))
    tf = box.text_frame
    tf.word_wrap = True
    p = tf.paragraphs[0]
    p.alignment = align
    run = p.add_run()
    run.text = text
    run.font.name = "Inter"
    run.font.size = size
    run.font.bold = True
    run.font.color.rgb = color


def _add_body(slide, text, y=Inches(2.2), size=Pt(20), color=BODY, mono=False, align=PP_ALIGN.LEFT):
    box = slide.shapes.add_textbox(Inches(0.6), y, SLIDE_W - Inches(1.2), Inches(4.5))
    tf = box.text_frame
    tf.word_wrap = True
    for i, line in enumerate(text.split("\n")):
        p = tf.paragraphs[0] if i == 0 else tf.add_paragraph()
        p.alignment = align
        run = p.add_run()
        run.text = line
        run.font.name = "JetBrains Mono" if mono else "Inter"
        run.font.size = size
        run.font.color.rgb = color


def _add_engagement_footer(slide, text):
    if text == "—":
        return
    box = slide.shapes.add_textbox(Inches(0.6), Inches(6.8), SLIDE_W - Inches(1.2), Inches(0.4))
    tf = box.text_frame
    p = tf.paragraphs[0]
    p.alignment = PP_ALIGN.LEFT
    run = p.add_run()
    run.text = f"⇢  {text}"
    run.font.name = "Inter"
    run.font.size = Pt(12)
    run.font.italic = True
    run.font.color.rgb = TEAL


def _add_accent_bar(slide):
    """Thin gold accent bar at the bottom to give the deck a consistent frame."""
    bar = slide.shapes.add_shape(MSO_SHAPE.RECTANGLE,
                                 Inches(0), SLIDE_H - Inches(0.15),
                                 SLIDE_W, Inches(0.15))
    bar.fill.solid()
    bar.fill.fore_color.rgb = GOLD
    bar.line.fill.background()


def _add_asset_placeholder(slide, label, left, top, width, height, color=TEAL):
    """A colored rectangle standing in for a rendered asset (Bloch sphere, chart, etc)."""
    box = slide.shapes.add_shape(MSO_SHAPE.RECTANGLE, left, top, width, height)
    box.fill.solid()
    box.fill.fore_color.rgb = color
    box.line.color.rgb = GOLD
    box.line.width = Pt(1.5)
    tf = box.text_frame
    tf.margin_left = Inches(0.15)
    tf.margin_right = Inches(0.15)
    p = tf.paragraphs[0]
    p.alignment = PP_ALIGN.CENTER
    run = p.add_run()
    run.text = f"[ {label} ]"
    run.font.name = "Inter"
    run.font.size = Pt(11)
    run.font.italic = True
    run.font.color.rgb = NAVY


# ---------- Layout renderers ----------

def render_title(slide, data):
    _add_title(slide, data["title"], y=Inches(2.6), size=Pt(56), align=PP_ALIGN.CENTER)
    _add_body(slide, data["on_screen"], y=Inches(4.0), size=Pt(24), color=BODY, align=PP_ALIGN.CENTER)


def render_full_bleed(slide, data):
    _add_title(slide, data["title"], y=Inches(0.9), size=Pt(32))
    _add_body(slide, data["on_screen"], y=Inches(2.6), size=Pt(28), color=GOLD, align=PP_ALIGN.CENTER)


def render_split(slide, data):
    _add_title(slide, data["title"], size=Pt(30))
    # left / right split of on-screen text: split on "\n" or on ".  " into two halves
    text = data["on_screen"]
    parts = text.split("\n") if "\n" in text else text.split(".  ")
    mid = max(1, len(parts) // 2)
    left_text = "\n".join(parts[:mid])
    right_text = "\n".join(parts[mid:])

    left_box = slide.shapes.add_textbox(Inches(0.6), Inches(2.2), Inches(6.0), Inches(4.0))
    tf = left_box.text_frame
    tf.word_wrap = True
    p = tf.paragraphs[0]
    run = p.add_run()
    run.text = left_text
    run.font.name = "Inter"
    run.font.size = Pt(20)
    run.font.color.rgb = TEAL

    right_box = slide.shapes.add_textbox(Inches(6.9), Inches(2.2), Inches(6.0), Inches(4.0))
    tf2 = right_box.text_frame
    tf2.word_wrap = True
    p2 = tf2.paragraphs[0]
    run2 = p2.add_run()
    run2.text = right_text
    run2.font.name = "Inter"
    run2.font.size = Pt(20)
    run2.font.color.rgb = BODY


def render_code(slide, data):
    _add_title(slide, data["title"], size=Pt(30))
    # code block placeholder styling
    left, top = Inches(0.6), Inches(2.2)
    w, h = SLIDE_W - Inches(1.2), Inches(4.2)
    box = slide.shapes.add_shape(MSO_SHAPE.RECTANGLE, left, top, w, h)
    box.fill.solid()
    box.fill.fore_color.rgb = RGBColor(0x05, 0x0B, 0x14)  # slightly darker code bg
    box.line.color.rgb = TEAL
    box.line.width = Pt(1.5)
    tf = box.text_frame
    tf.word_wrap = True
    tf.margin_left = Inches(0.25)
    tf.margin_right = Inches(0.25)
    tf.margin_top = Inches(0.2)
    tf.margin_bottom = Inches(0.2)
    for i, line in enumerate(data["on_screen"].split("\n")):
        p = tf.paragraphs[0] if i == 0 else tf.add_paragraph()
        run = p.add_run()
        run.text = line
        run.font.name = "JetBrains Mono"
        run.font.size = Pt(16)
        run.font.color.rgb = TEAL if line.strip().startswith("#") else BODY


def render_chart(slide, data):
    _add_title(slide, data["title"], size=Pt(30))
    _add_body(slide, data["on_screen"], y=Inches(2.1), size=Pt(18))
    _add_asset_placeholder(slide, "chart",
                           Inches(0.6), Inches(4.0),
                           SLIDE_W - Inches(1.2), Inches(2.5), color=TEAL)


def render_diagram(slide, data):
    _add_title(slide, data["title"], size=Pt(30))
    _add_body(slide, data["on_screen"], y=Inches(2.1), size=Pt(18))
    _add_asset_placeholder(slide, "diagram",
                           Inches(0.6), Inches(4.0),
                           SLIDE_W - Inches(1.2), Inches(2.5), color=NAVY)


def render_table(slide, data):
    _add_title(slide, data["title"], size=Pt(30))
    _add_body(slide, data["on_screen"], y=Inches(2.2), size=Pt(18), mono=False)


LAYOUT_RENDERERS = {
    "title": render_title,
    "full_bleed": render_full_bleed,
    "split": render_split,
    "code": render_code,
    "chart": render_chart,
    "diagram": render_diagram,
    "table": render_table,
}


# ---------- Speaker notes ----------

def _set_notes(slide, notes_text):
    notes_slide = slide.notes_slide
    tf = notes_slide.notes_text_frame
    tf.text = notes_text


# ---------- Main ----------

def build():
    prs = Presentation()
    prs.slide_width = SLIDE_W
    prs.slide_height = SLIDE_H
    blank_layout = prs.slide_layouts[6]  # blank

    for data in tqdm(SLIDES, desc="Rendering slides", unit="slide"):
        slide = prs.slides.add_slide(blank_layout)
        _set_slide_bg(slide, NAVY)
        _add_accent_bar(slide)
        _add_module_badge(slide, f"Slide {data['n']:02d}")

        renderer = LAYOUT_RENDERERS.get(data["layout"], render_split)
        renderer(slide, data)

        _add_engagement_footer(slide, data.get("engagement", "—"))
        _set_notes(slide, data["notes"])

    prs.save(OUTPUT_PATH)
    print(f"\n[ok] Wrote {OUTPUT_PATH}  ({len(SLIDES)} slides)")


if __name__ == "__main__":
    build()
