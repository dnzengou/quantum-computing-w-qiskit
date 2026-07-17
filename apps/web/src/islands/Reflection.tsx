import { useState } from 'react';
import { bumpSkill } from '~/lib/store';
import { track } from '~/lib/telemetry';

type Props = {
  id: string;
  prompt: string;
  wordTarget?: number;
  skill?: string;
};

/**
 * Metacognition prompt. Long-form input, no automatic scoring —
 * the value is in the act of retrieval. SkillOpt gets a small bump
 * for hitting the target word count.
 */
export default function Reflection({ id, prompt, wordTarget = 40, skill }: Props) {
  const [text, setText] = useState('');
  const [saved, setSaved] = useState(false);

  const words = text.trim().split(/\s+/).filter(Boolean).length;
  const met = words >= wordTarget;

  const save = () => {
    if (saved) return;
    setSaved(true);
    if (skill) bumpSkill(skill, met ? 8 : 3);
    track('reflection_save', { id, words, target: wordTarget, met });
    if (typeof window !== 'undefined') {
      try {
        window.localStorage.setItem(`qcq:reflect:${id}`, text);
      } catch {
        // no-op
      }
    }
  };

  return (
    <div className="my-6 p-5 rounded-lg border border-gold/40 bg-navy-2/60">
      <div className="flex items-start justify-between gap-3 mb-3">
        <p className="text-body font-medium">{prompt}</p>
        <span className="chip-gold shrink-0">metacognition</span>
      </div>
      <textarea
        value={text}
        onChange={(e) => setText(e.target.value)}
        rows={4}
        placeholder={`Aim for ~${wordTarget} words.`}
        disabled={saved}
        className="w-full px-3 py-2 bg-navy border border-muted/40 rounded-md text-body placeholder:text-muted focus:outline-none focus:border-gold disabled:opacity-70"
      />
      <div className="flex justify-between items-center mt-2">
        <span className={`text-xs font-mono ${met ? 'text-teal' : 'text-muted'}`}>
          {words}/{wordTarget} words
        </span>
        <button
          type="button"
          onClick={save}
          disabled={saved || words === 0}
          className="btn-primary disabled:opacity-40 disabled:cursor-not-allowed"
        >
          {saved ? 'Saved' : 'Save reflection'}
        </button>
      </div>
    </div>
  );
}
