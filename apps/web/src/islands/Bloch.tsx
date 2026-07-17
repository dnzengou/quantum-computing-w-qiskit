import { useState } from 'react';

type Preset =
  | { label: string; theta: number; phi: number };

const PRESETS: Preset[] = [
  { label: '|0⟩',   theta: 0,           phi: 0 },
  { label: '|1⟩',   theta: Math.PI,     phi: 0 },
  { label: '|+⟩',   theta: Math.PI / 2, phi: 0 },
  { label: '|−⟩',   theta: Math.PI / 2, phi: Math.PI },
  { label: '|+i⟩',  theta: Math.PI / 2, phi: Math.PI / 2 },
  { label: '|−i⟩',  theta: Math.PI / 2, phi: -Math.PI / 2 },
];

type Props = {
  initial?: string;
  showPresets?: boolean;
  size?: number;
};

/**
 * Lightweight SVG Bloch sphere.
 * No 3D lib — an isometric projection is enough for pedagogical purposes.
 * Learners pick one of the six cardinal states; a state vector arrow renders.
 */
export default function Bloch({
  initial = '|0⟩',
  showPresets = true,
  size = 260,
}: Props) {
  const [picked, setPicked] = useState<Preset>(
    PRESETS.find((p) => p.label === initial) ?? PRESETS[0]
  );

  const cx = size / 2;
  const cy = size / 2;
  const r = size / 2 - 20;

  // Convert (theta, phi) to a 2D isometric projection.
  // Bloch vector: (sin θ cos φ, sin θ sin φ, cos θ)
  const x = Math.sin(picked.theta) * Math.cos(picked.phi);
  const y = Math.sin(picked.theta) * Math.sin(picked.phi);
  const z = Math.cos(picked.theta);

  // Isometric-ish: project onto (x + 0.4y, -z + 0.3y)
  const px = cx + r * (x + 0.4 * y);
  const py = cy + r * (-z + 0.3 * y);

  return (
    <div className="my-4">
      <svg viewBox={`0 0 ${size} ${size}`} width={size} height={size} className="mx-auto">
        {/* outer sphere */}
        <circle cx={cx} cy={cy} r={r} fill="none" stroke="#6B7A8F" strokeOpacity={0.4} />
        {/* equator (foreshortened) */}
        <ellipse cx={cx} cy={cy} rx={r} ry={r * 0.3} fill="none" stroke="#6B7A8F" strokeOpacity={0.3} strokeDasharray="4 4" />
        {/* meridian */}
        <ellipse cx={cx} cy={cy} rx={r * 0.3} ry={r} fill="none" stroke="#6B7A8F" strokeOpacity={0.3} strokeDasharray="4 4" />
        {/* axes */}
        <line x1={cx} y1={cy - r} x2={cx} y2={cy + r} stroke="#6B7A8F" strokeOpacity={0.5} />
        <line x1={cx - r} y1={cy} x2={cx + r} y2={cy} stroke="#6B7A8F" strokeOpacity={0.5} />
        {/* poles + equator labels */}
        <text x={cx} y={cy - r - 6} textAnchor="middle" fontSize="12" fill="#F5F5F0">|0⟩</text>
        <text x={cx} y={cy + r + 14} textAnchor="middle" fontSize="12" fill="#F5F5F0">|1⟩</text>
        <text x={cx + r + 12} y={cy + 4} fontSize="12" fill="#6B7A8F">x</text>
        <text x={cx - r - 18} y={cy + 4} fontSize="12" fill="#6B7A8F">−x</text>
        {/* state vector */}
        <line x1={cx} y1={cy} x2={px} y2={py} stroke="#FFD700" strokeWidth={2.5} />
        <circle cx={px} cy={py} r={5} fill="#FFD700" />
        <text
          x={px + 8}
          y={py - 8}
          fontSize="13"
          fill="#FFD700"
          fontFamily="JetBrains Mono, monospace"
        >
          {picked.label}
        </text>
      </svg>
      {showPresets && (
        <div className="flex flex-wrap justify-center gap-2 mt-3">
          {PRESETS.map((p) => (
            <button
              key={p.label}
              type="button"
              onClick={() => setPicked(p)}
              className={[
                'px-3 py-1 text-xs rounded-md font-mono border transition-all',
                picked.label === p.label
                  ? 'bg-gold text-navy border-gold'
                  : 'bg-navy border-muted/40 text-body hover:border-gold/50',
              ].join(' ')}
            >
              {p.label}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
