import { useState } from 'react';
import { bumpSkill } from '~/lib/store';
import { initARM, stepARM, ARM_MASTERY_STREAK, type ARMQuestion } from '~/lib/pedagogy';
import { track } from '~/lib/telemetry';

type Props = {
  id: string;
  moduleId: string;
  questions: ARMQuestion[];
};

export default function ARMDrill({ id, moduleId, questions }: Props) {
  const [state, setState] = useState(initARM());
  const [picked, setPicked] = useState<number | null>(null);

  if (state.completed) {
    return (
      <div className="my-6 p-5 rounded-lg border border-teal/60 bg-teal/10">
        <div className="flex items-center gap-3">
          <span className="text-2xl">✓</span>
          <div>
            <p className="text-teal font-medium">Anchor mastered.</p>
            <p className="text-sm text-body/80">
              {state.correct}/{state.attempted} correct. {ARM_MASTERY_STREAK}-in-a-row streak.
            </p>
          </div>
        </div>
      </div>
    );
  }

  const q = questions[state.index];
  const answer = (i: number) => {
    if (picked !== null) return;
    setPicked(i);
    const correct = q.options[i].correct;
    bumpSkill(q.skill, correct ? 4 : -1);
    track('arm_answer', {
      id,
      moduleId,
      questionId: q.id,
      correct,
      streak: state.streak + (correct ? 1 : 0),
    });
    setTimeout(() => {
      setState((s) => stepARM(s, correct, questions.length));
      setPicked(null);
    }, 700);
  };

  return (
    <div className="my-6 p-5 rounded-lg border border-teal/30 bg-navy-2/60">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <span className="chip-teal">ARM drill</span>
          <span className="text-sm text-muted">
            streak {state.streak}/{ARM_MASTERY_STREAK}
          </span>
        </div>
        <span className="text-xs font-mono text-muted">
          {state.correct}/{state.attempted}
        </span>
      </div>
      <div className="w-full h-1 bg-navy rounded mb-4 overflow-hidden">
        <div
          className="h-full bg-teal transition-all"
          style={{ width: `${(state.streak / ARM_MASTERY_STREAK) * 100}%` }}
        />
      </div>
      <p className="text-body font-medium mb-3">{q.prompt}</p>
      <ul className="space-y-2">
        {q.options.map((o, i) => {
          const isPicked = picked === i;
          const revealed = picked !== null;
          return (
            <li key={i}>
              <button
                type="button"
                onClick={() => answer(i)}
                disabled={picked !== null}
                className={[
                  'w-full text-left px-4 py-2 rounded-md border text-sm transition-all',
                  isPicked && o.correct
                    ? 'bg-teal/20 border-teal'
                    : isPicked && !o.correct
                    ? 'bg-red-500/10 border-red-500/50'
                    : revealed && o.correct
                    ? 'bg-teal/10 border-teal/50'
                    : 'bg-navy border-muted/30 hover:border-teal/50',
                ].join(' ')}
              >
                {o.label}
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
