import { useMemo, useState } from 'react';
import { track } from '~/lib/telemetry';

type Vec = { label: string; values: number[]; latex: string };

const PRESETS: Vec[] = [
  { label: '|0⟩',   values: [1, 0], latex: '\\begin{pmatrix}1\\\\0\\end{pmatrix}' },
  { label: '|1⟩',   values: [0, 1], latex: '\\begin{pmatrix}0\\\\1\\end{pmatrix}' },
  { label: '|+⟩',   values: [0.7071, 0.7071], latex: '\\tfrac{1}{\\sqrt{2}}\\begin{pmatrix}1\\\\1\\end{pmatrix}' },
  { label: '|−⟩',   values: [0.7071, -0.7071], latex: '\\tfrac{1}{\\sqrt{2}}\\begin{pmatrix}1\\\\-1\\end{pmatrix}' },
];

type Props = {
  id?: string;
};

/**
 * Interactive Kronecker product visualizer.
 * Pick two 2-vectors, watch the 4-vector output build cell by cell.
 * Highlights the block structure that Dirac notation makes obvious.
 */
export default function TensorViz({ id = 'tensor' }: Props) {
  const [left, setLeft] = useState<Vec>(PRESETS[0]);
  const [right, setRight] = useState<Vec>(PRESETS[1]);
  const [reveal, setReveal] = useState(false);

  const output = useMemo(() => {
    // Kronecker product of two 2-vectors: [a, b] ⊗ [c, d] = [ac, ad, bc, bd]
    const [a, b] = left.values;
    const [c, d] = right.values;
    return [
      { value: a * c, factors: [a, c], label: `|${labelFor(left)}⟩ · |${labelFor(right)}⟩[0]` },
      { value: a * d, factors: [a, d], label: `` },
      { value: b * c, factors: [b, c], label: `` },
      { value: b * d, factors: [b, d], label: `` },
    ];
  }, [left, right]);

  const pick = (side: 'left' | 'right', v: Vec) => {
    if (side === 'left') setLeft(v); else setRight(v);
    setReveal(false);
    track('tensor_pick', { id, side, state: v.label });
  };

  const totalNorm = Math.sqrt(output.reduce((s, o) => s + o.value * o.value, 0));

  return (
    <div className="my-6 p-5 rounded-lg border border-teal/25 bg-navy-2/60">
      <div className="flex items-center justify-between mb-4">
        <span className="chip-teal">Tensor product</span>
        <span className="text-xs font-mono text-muted">|A⟩ ⊗ |B⟩ ∈ ℂ⁴</span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-center">
        <VecCol side="left" picked={left} onPick={(v) => pick('left', v)} />
        <div className="text-center text-3xl text-gold font-mono">⊗</div>
        <VecCol side="right" picked={right} onPick={(v) => pick('right', v)} />
      </div>

      <div className="mt-6 flex justify-center">
        <button
          type="button"
          onClick={() => setReveal(true)}
          disabled={reveal}
          className="btn-primary disabled:opacity-50"
        >
          {reveal ? 'Result shown ↓' : 'Compute →'}
        </button>
      </div>

      {reveal && (
        <div className="mt-4 animate-slide-up">
          <div className="text-xs text-muted mb-2 text-center">
            |{labelFor(left)}⟩ ⊗ |{labelFor(right)}⟩ =
          </div>
          <div className="mx-auto max-w-xs grid grid-cols-[auto_1fr_auto] gap-3 text-sm font-mono">
            <div className="text-gold text-3xl leading-none pt-1">(</div>
            <div className="space-y-1">
              {output.map((o, i) => (
                <div
                  key={i}
                  className="flex items-center justify-between px-3 py-1.5 bg-navy border-l-2 border-teal rounded-r"
                >
                  <span className="text-muted text-xs">
                    {o.factors[0].toFixed(3)} · {o.factors[1].toFixed(3)}
                  </span>
                  <span className="text-gold">{o.value.toFixed(3)}</span>
                </div>
              ))}
            </div>
            <div className="text-gold text-3xl leading-none pt-1">)</div>
          </div>
          <p className="mt-3 text-xs text-center text-muted">
            Norm √{'{'}∑|c<sub>i</sub>|²{'}'} = <span className="text-teal">{totalNorm.toFixed(3)}</span>
            {' — unit-length, still a valid quantum state.'}
          </p>
        </div>
      )}
    </div>
  );
}

function VecCol({
  side, picked, onPick,
}: { side: 'left' | 'right'; picked: Vec; onPick: (v: Vec) => void }) {
  return (
    <div className="text-center">
      <p className="text-xs text-muted mb-2 uppercase tracking-wider font-mono">
        {side === 'left' ? '|A⟩ (left)' : '|B⟩ (right)'}
      </p>
      <div className="flex flex-wrap justify-center gap-1.5 mb-3">
        {PRESETS.map((p) => (
          <button
            key={p.label}
            type="button"
            onClick={() => onPick(p)}
            className={[
              'px-2.5 py-1 text-xs rounded-md font-mono border transition-all',
              picked.label === p.label
                ? 'bg-teal text-navy border-teal'
                : 'bg-navy border-muted/40 text-body hover:border-teal/50',
            ].join(' ')}
          >
            {p.label}
          </button>
        ))}
      </div>
      <div className="inline-block px-3 py-2 bg-navy border border-muted/30 rounded font-mono text-sm text-gold">
        [{picked.values.map((v) => v.toFixed(3)).join(', ')}]
      </div>
    </div>
  );
}

function labelFor(v: Vec) {
  return v.label.replace(/[|⟩]/g, '');
}
