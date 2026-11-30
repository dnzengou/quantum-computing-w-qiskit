
[![ko-fi](https://ko-fi.com/img/githubbutton_sm.svg)](https://ko-fi.com/Q5Q81SLST0)


# Programming a Quantum Computer with Qiskit

A hands-on tour of quantum computing with Qiskit, paired with a browser-native quantum Game of Life so learners can build intuition for superposition, probability fields, and emergence before touching a circuit.

## Learn in two tracks

1. **Notebooks** — run `notebooks/Programming_a_Quantum_Computer_with_Qiskit_IBM_SDK.ipynb` for the gate-by-gate walkthrough, then `01_grover.ipynb` and `01_portfolio_optimization.ipynb` for applied algorithms.
2. **Interactive lab** — open `apps/qonway/index.html` in a browser, or serve it with `python3 -m http.server --directory apps/qonway 8000` and visit `http://localhost:8000`. Draw cells, drop named patterns (glider, pulsar, Gosper gun…), toggle the quantum probability-field mode, and share a seed with `#seed=<RLE>`. Keys: `Space` play/pause, `N` step, `C` clear, `R` randomize, `Q` quantum, `?` help.

The Qonway app ships from [`dnzengou/evo-qonwaygameolife`](https://github.com/dnzengou/evo-qonwaygameolife) (Apache-2.0); the original Python/pygame prototype lives there for historical reference.

## Basis state's Bloch sphere
![bloch sphere](img/bloch-sphere_spin-state.png)

## Hadamard gate (H)
![QC Identity Gate](img/identity-gate_qc.png)

## Bloch sphere of a three-qubits circuit with H-gate
![ 3 quibits circuit statevector](img/statevector-three-qc-circuit-w-hgate.png)

## Bernstein-Vaziran algorithm
![QC Identity Gate](img/Bernstein-Vazirani.png)

