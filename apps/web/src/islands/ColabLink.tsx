import { useState } from 'react';
import { track } from '~/lib/telemetry';

type Props = {
  href?: string;
  code?: string;
  label?: string;
  slideId?: string;
};

export default function ColabLink({
  href = 'https://colab.research.google.com/',
  code,
  label = 'Open in Colab',
  slideId,
}: Props) {
  const [copied, setCopied] = useState(false);

  const openColab = () => {
    track('colab_open', { slideId: slideId ?? '' });
    window.open(href, '_blank', 'noopener,noreferrer');
  };

  const copyCode = async () => {
    if (!code) return;
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      track('code_copy', { slideId: slideId ?? '', bytes: code.length });
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // no-op
    }
  };

  return (
    <div className="my-4 flex flex-wrap gap-2">
      <button type="button" onClick={openColab} className="btn-gold">
        <span aria-hidden>▶</span>
        <span>{label}</span>
      </button>
      {code && (
        <button type="button" onClick={copyCode} className="btn-outline">
          {copied ? '✓ Copied' : 'Copy code'}
        </button>
      )}
    </div>
  );
}
