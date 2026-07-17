import { useMemo, useRef, useState } from 'react';
import { track } from '~/lib/telemetry';

type Preset = { label: string; theta: number; phi: number };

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
  showSliders?: boolean;
  showAmplitudes?: boolean;
  size?: number;
  interactive?: boolean;
  id?: string;
};

/**
 * Lightweight draggable Bloch sphere.
 * Pure SVG + pointer events — no 3D lib. Learners drag to rotate the camera,
 * pick presets, or dial θ/φ directly. Amplitudes (α, β) render below.
 *
 * Coordinate system:
 *   State vector in Bloch coordinates: (sin θ cos φ, sin θ sin φ, cos θ)
 *   Camera: two Euler angles (camYaw, camPitch), applied as world→view rotation.
 *   Project: orthographic — (x_view, y_view) → screen after depth-based occlusion.
 */
export default function Bloch({
  initial = '|0⟩',
  showPresets = true,
  showSliders = false,
  showAmplitudes = false,
  size = 280,
  interactive = true,
  id = 'bloch',
}: Props) {
  const [theta, setTheta] = useState(() =>
    (PRESETS.find((p) => p.label === initial) ?? PRESETS[0]).theta
  );
  const [phi, setPhi] = useState(() =>
    (PRESETS.find((p) => p.label === initial) ?? PRESETS[0]).phi
  );
  const [camYaw, setCamYaw] = useState(-0.35);
  const [camPitch, setCamPitch] = useState(-0.25);
  const [dragging, setDragging] = useState(false);
  const dragOrigin = useRef<{ x: number; y: number; yaw: number; pitch: number } | null>(null);

  const cx = size / 2;
  const cy = size / 2;
  const r = size / 2 - 24;

  // ---- 3D → 2D projection ----------------------------------------------
  const project = useMemo(() => {
    const cosY = Math.cos(camYaw);
    const sinY = Math.sin(camYaw);
    const cosP = Math.cos(camPitch);
    const sinP = Math.sin(camPitch);
    // World-to-view: yaw around Y, then pitch around X.
    return (x: number, y: number, z: number) => {
      // yaw (rotate around y-axis)
      const x1 = x * cosY + z * sinY;
      const y1 = y;
      const z1 = -x * sinY + z * cosY;
      // pitch (rotate around x-axis)
      const x2 = x1;
      const y2 = y1 * cosP - z1 * sinP;
      const z2 = y1 * sinP + z1 * cosP;
      return { sx: cx + r * x2, sy: cy - r * y2, depth: z2 };
    };
  }, [camYaw, camPitch, cx, cy, r]);

  // ---- Sphere lines (equator + meridian) --------------------------------
  const equatorPath = useMemo(() => buildRing((t) => [Math.cos(t), 0, Math.sin(t)], project), [project]);
  const meridianPath = useMemo(() => buildRing((t) => [0, Math.sin(t), Math.cos(t)], project), [project]);
  const meridianXPath = useMemo(() => buildRing((t) => [Math.sin(t), Math.cos(t), 0], project), [project]);

  // ---- Axes (three lines) -----------------------------------------------
  const axes = useMemo(() => {
    const ends: { p: [number, number, number]; label: string; color: string }[] = [
      { p: [1.05, 0, 0], label: 'x', color: '#6B7A8F' },
      { p: [0, 1.05, 0], label: 'z (|0⟩)', color: '#F5F5F0' },
      { p: [0, 0, 1.05], label: 'y', color: '#6B7A8F' },
    ];
    return ends.map(({ p, label, color }) => {
      const a = project(0, 0, 0);
      const b = project(p[0], p[1], p[2]);
      return { a, b, label, color };
    });
  }, [project]);

  // ---- State vector -----------------------------------------------------
  const state = useMemo(() => {
    const vx = Math.sin(theta) * Math.cos(phi);
    const vy = Math.cos(theta);
    const vz = Math.sin(theta) * Math.sin(phi);
    const origin = project(0, 0, 0);
    const tip = project(vx, vy, vz);
    return { origin, tip, vx, vy, vz };
  }, [theta, phi, project]);

  const alpha = Math.cos(theta / 2);
  const betaMag = Math.sin(theta / 2);
  const betaRe = betaMag * Math.cos(phi);
  const betaIm = betaMag * Math.sin(phi);

  // ---- Pointer drag handlers --------------------------------------------
  const onPointerDown = (e: React.PointerEvent<SVGSVGElement>) => {
    if (!interactive) return;
    (e.target as SVGElement).setPointerCapture?.(e.pointerId);
    setDragging(true);
    dragOrigin.current = { x: e.clientX, y: e.clientY, yaw: camYaw, pitch: camPitch };
  };
  const onPointerMove = (e: React.PointerEvent<SVGSVGElement>) => {
    if (!dragging || !dragOrigin.current) return;
    const dx = e.clientX - dragOrigin.current.x;
    const dy = e.clientY - dragOrigin.current.y;
    setCamYaw(dragOrigin.current.yaw + dx * 0.01);
    setCamPitch(clamp(dragOrigin.current.pitch - dy * 0.01, -Math.PI / 2 + 0.05, Math.PI / 2 - 0.05));
  };
  const onPointerUp = (e: React.PointerEvent<SVGSVGElement>) => {
    if (dragging) {
      track('bloch_rotate', { id, yaw: Number(camYaw.toFixed(2)), pitch: Number(camPitch.toFixed(2)) });
    }
    setDragging(false);
    dragOrigin.current = null;
  };

  const pickPreset = (p: Preset) => {
    setTheta(p.theta);
    setPhi(p.phi);
    track('bloch_preset', { id, state: p.label });
  };

  return (
    <div className="my-4">
      <svg
        viewBox={`0 0 ${size} ${size}`}
        width={size}
        height={size}
        className="mx-auto touch-none select-none"
        style={{ cursor: interactive ? (dragging ? 'grabbing' : 'grab') : 'default' }}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
      >
        {/* sphere outline */}
        <circle cx={cx} cy={cy} r={r} fill="rgba(0, 212, 170, 0.03)" stroke="#6B7A8F" strokeOpacity={0.5} />

        {/* meridians */}
        <path d={equatorPath} fill="none" stroke="#6B7A8F" strokeOpacity={0.4} strokeDasharray="3 3" />
        <path d={meridianPath} fill="none" stroke="#6B7A8F" strokeOpacity={0.4} strokeDasharray="3 3" />
        <path d={meridianXPath} fill="none" stroke="#6B7A8F" strokeOpacity={0.3} strokeDasharray="3 3" />

        {/* axes */}
        {axes.map((a, i) => (
          <g key={i}>
            <line
              x1={a.a.sx} y1={a.a.sy}
              x2={a.b.sx} y2={a.b.sy}
              stroke={a.color}
              strokeOpacity={a.b.depth < 0 ? 0.35 : 0.75}
              strokeWidth={1.2}
            />
            <text
              x={a.b.sx + (a.b.sx > cx ? 6 : -6)}
              y={a.b.sy}
              fontSize="11"
              fill={a.color}
              textAnchor={a.b.sx > cx ? 'start' : 'end'}
              opacity={0.85}
              fontFamily="JetBrains Mono, monospace"
            >
              {a.label}
            </text>
          </g>
        ))}

        {/* poles */}
        <text x={project(0, 1, 0).sx} y={project(0, 1, 0).sy - 8} fontSize="12" fill="#F5F5F0" textAnchor="middle" fontFamily="JetBrains Mono, monospace">|0⟩</text>
        <text x={project(0, -1, 0).sx} y={project(0, -1, 0).sy + 16} fontSize="12" fill="#F5F5F0" textAnchor="middle" fontFamily="JetBrains Mono, monospace">|1⟩</text>

        {/* state vector */}
        <line
          x1={state.origin.sx} y1={state.origin.sy}
          x2={state.tip.sx} y2={state.tip.sy}
          stroke="#FFD700"
          strokeWidth={2.5}
          opacity={state.tip.depth < 0 ? 0.5 : 1}
        />
        <circle
          cx={state.tip.sx} cy={state.tip.sy}
          r={6}
          fill="#FFD700"
          opacity={state.tip.depth < 0 ? 0.5 : 1}
        />
      </svg>

      {showPresets && (
        <div className="flex flex-wrap justify-center gap-2 mt-2">
          {PRESETS.map((p) => {
            const isActive = Math.abs(theta - p.theta) < 0.01 && Math.abs(phi - p.phi) < 0.01;
            return (
              <button
                key={p.label}
                type="button"
                onClick={() => pickPreset(p)}
                className={[
                  'px-3 py-1 text-xs rounded-md font-mono border transition-all',
                  isActive
                    ? 'bg-gold text-navy border-gold'
                    : 'bg-navy border-muted/40 text-body hover:border-gold/50',
                ].join(' ')}
              >
                {p.label}
              </button>
            );
          })}
        </div>
      )}

      {showSliders && (
        <div className="mt-3 space-y-2 text-xs">
          <SliderRow label="θ (polar)" value={theta} min={0} max={Math.PI} onChange={setTheta} displayFn={rad2deg} />
          <SliderRow label="φ (azimuth)" value={phi} min={-Math.PI} max={Math.PI} onChange={setPhi} displayFn={rad2deg} />
        </div>
      )}

      {showAmplitudes && (
        <div className="mt-3 p-3 rounded-md bg-navy-2 border border-muted/20 text-xs font-mono text-body/85 leading-relaxed">
          |ψ⟩ = <span className="text-gold">{alpha.toFixed(3)}</span> |0⟩
          {' + '}
          <span className="text-gold">
            ({betaRe.toFixed(3)}{betaIm >= 0 ? ' + ' : ' − '}{Math.abs(betaIm).toFixed(3)}i)
          </span>
          {' '}|1⟩
          <div className="mt-1 text-muted">
            |α|² + |β|² = {(alpha * alpha + betaMag * betaMag).toFixed(3)} · drag to rotate view
          </div>
        </div>
      )}
    </div>
  );
}

function SliderRow({
  label, value, min, max, onChange, displayFn,
}: {
  label: string; value: number; min: number; max: number;
  onChange: (v: number) => void; displayFn: (v: number) => string;
}) {
  return (
    <div className="flex items-center gap-3">
      <span className="w-24 text-muted font-mono">{label}</span>
      <input
        type="range"
        min={min}
        max={max}
        step={0.01}
        value={value}
        onChange={(e) => onChange(parseFloat(e.target.value))}
        className="flex-1 accent-teal"
      />
      <span className="w-14 text-right text-gold font-mono">{displayFn(value)}</span>
    </div>
  );
}

function buildRing(fn: (t: number) => [number, number, number], project: (x: number, y: number, z: number) => { sx: number; sy: number; depth: number }) {
  const N = 48;
  let d = '';
  for (let i = 0; i <= N; i++) {
    const t = (i / N) * Math.PI * 2;
    const [x, y, z] = fn(t);
    const p = project(x, y, z);
    d += (i === 0 ? 'M ' : 'L ') + p.sx.toFixed(2) + ' ' + p.sy.toFixed(2) + ' ';
  }
  return d;
}

function clamp(v: number, lo: number, hi: number) {
  return Math.max(lo, Math.min(hi, v));
}

function rad2deg(r: number) {
  return `${Math.round((r * 180) / Math.PI)}°`;
}
