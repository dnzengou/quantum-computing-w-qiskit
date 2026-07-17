import { useState } from 'react';
import { bumpSkill } from '~/lib/store';
import { rewardFor, type RRSSRung } from '~/lib/pedagogy';
import { track } from '~/lib/telemetry';

type Option = {
  label: string;
  correct: boolean;
  hint?: string;
};

type Props = {
  id: string;
  question: string;
  options: Option[];
  skill: string;
  rung?: RRSSRung;
};

export default function MCQ({ id, question, options, skill, rung = 'recognize' }: Props) {
  const [picked, setPicked] = useState<number | null>(null);
  const [locked, setLocked] = useState(false);

  const pick = (i: number) => {
    if (locked) return;
    const opt = options[i];
    setPicked(i);
    setLocked(opt.correct);
    const delta = rewardFor(rung, opt.correct);
    bumpSkill(skill, delta);
    track('mcq_answer', {
      id,
      skill,
      rung,
      correct: opt.correct,
      option: opt.label,
    });
  };

  return (
    <div className="my-6 p-5 rounded-lg border border-teal/25 bg-navy-2/60 animate-slide-up">
      <div className="flex items-start justify-between gap-3 mb-4">
        <p className="text-body font-medium">{question}</p>
        <span className="chip-teal shrink-0">{rung}</span>
      </div>
      <ul className="space-y-2">
        {options.map((o, i) => {
          const isPicked = picked === i;
          const revealed = picked !== null;
          const isRight = revealed && o.correct;
          const isWrong = isPicked && !o.correct;
          return (
            <li key={i}>
              <button
                type="button"
                onClick={() => pick(i)}
                disabled={locked}
                className={[
                  'w-full text-left px-4 py-2.5 rounded-md border transition-all',
                  'flex items-center gap-3',
                  isRight
                    ? 'bg-teal/15 border-teal text-body'
                    : isWrong
                    ? 'bg-red-500/10 border-red-500/50 text-body'
                    : revealed && o.correct
                    ? 'bg-teal/10 border-teal/60 text-body'
                    : 'bg-navy border-muted/30 text-body hover:border-teal/50 hover:bg-navy-2',
                  locked ? 'cursor-default' : 'cursor-pointer',
                ].join(' ')}
              >
                <span className="text-sm font-mono text-muted">{String.fromCharCode(65 + i)}</span>
                <span className="flex-1">{o.label}</span>
                {isRight && <span className="text-teal text-sm">✓</span>}
                {isWrong && <span className="text-red-400 text-sm">retry</span>}
              </button>
              {isPicked && o.hint && (
                <p className="text-xs text-muted mt-1 pl-11 italic">{o.hint}</p>
              )}
            </li>
          );
        })}
      </ul>
    </div>
  );
}
