import { useStore } from '@nanostores/react';
import { skillopt } from '~/lib/store';

type Props = {
  skill: string;
  label?: string;
  threshold?: number;
  compact?: boolean;
};

const MAX = 500;

export default function SkillOpt({ skill, label, threshold, compact = false }: Props) {
  const map = useStore(skillopt);
  const value = map[skill] ?? 40;
  const pct = Math.min(100, (value / MAX) * 100);
  const passing = threshold ? value >= threshold : true;

  if (compact) {
    return (
      <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-navy-2 border border-muted/30">
        <span className="text-xs text-muted font-mono">{label ?? skill}</span>
        <span className="text-xs text-gold font-mono">{value}</span>
      </div>
    );
  }

  return (
    <div className="my-4 p-4 rounded-lg bg-navy-2 border border-muted/20">
      <div className="flex justify-between items-baseline mb-2">
        <span className="text-sm text-body font-medium">{label ?? skill}</span>
        <span className="text-xs font-mono text-muted">
          {value}
          {threshold ? <span className="text-muted"> / {threshold}</span> : null}
        </span>
      </div>
      <div className="w-full h-2 bg-navy rounded overflow-hidden">
        <div
          className={`h-full transition-all duration-500 ${
            passing ? 'bg-gold' : 'bg-teal'
          }`}
          style={{ width: `${pct}%` }}
        />
      </div>
      {threshold && (
        <p className="mt-2 text-xs text-muted">
          {passing
            ? '✓ Threshold cleared. Next module unlocked.'
            : `${threshold - value} points to unlock next module.`}
        </p>
      )}
    </div>
  );
}
