import { useState } from 'react';
import { bumpSkill } from '~/lib/store';
import { rewardFor } from '~/lib/pedagogy';
import { track } from '~/lib/telemetry';

type Props = {
  id: string;
  prompt: string;
  placeholder?: string;
  reveal: string;         // markdown-ish plain text shown after submission
  skill: string;
  keywords?: string[];    // any-of match against learner input for a "close" flag
};

export default function Prediction({
  id,
  prompt,
  placeholder = 'Type your prediction…',
  reveal,
  skill,
  keywords = [],
}: Props) {
  const [value, setValue] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [close, setClose] = useState(false);

  const submit = () => {
    if (submitted || !value.trim()) return;
    const lowered = value.toLowerCase();
    const isClose = keywords.length > 0 && keywords.some((k) => lowered.includes(k.toLowerCase()));
    setClose(isClose);
    setSubmitted(true);
    bumpSkill(skill, rewardFor('solve', isClose));
    track('prediction_submit', { id, skill, close: isClose, length: value.length });
  };

  return (
    <div className="my-6 p-5 rounded-lg border border-gold/30 bg-navy-2/60 animate-slide-up">
      <div className="flex items-start justify-between gap-3 mb-3">
        <p className="text-body font-medium">{prompt}</p>
        <span className="chip-gold shrink-0">predict</span>
      </div>
      <textarea
        value={value}
        onChange={(e) => setValue(e.target.value)}
        placeholder={placeholder}
        disabled={submitted}
        rows={2}
        className="w-full px-3 py-2 bg-navy border border-muted/40 rounded-md text-body placeholder:text-muted focus:outline-none focus:border-teal disabled:opacity-70"
      />
      <div className="flex justify-end mt-2">
        <button
          type="button"
          onClick={submit}
          disabled={submitted || !value.trim()}
          className="btn-primary disabled:opacity-40 disabled:cursor-not-allowed"
        >
          {submitted ? 'Submitted' : 'Predict, then reveal'}
        </button>
      </div>
      {submitted && (
        <div className="mt-4 p-4 bg-navy border-l-2 border-teal rounded-r-md animate-fade-in">
          <p className="text-xs uppercase tracking-wider text-teal mb-2 font-mono">
            {close ? '≈ close' : 'reveal'}
          </p>
          <p className="text-body/90 leading-relaxed whitespace-pre-line">{reveal}</p>
        </div>
      )}
    </div>
  );
}
