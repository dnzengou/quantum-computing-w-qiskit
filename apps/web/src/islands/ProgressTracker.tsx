import { useEffect } from 'react';
import { useStore } from '@nanostores/react';
import { progress, markSlideSeen } from '~/lib/store';

type Props = {
  slideId: string;
};

/**
 * Zero-UI marker island. Registers a slide as "seen" the moment it
 * hydrates. Renders nothing. Cheap: one hydration per slide.
 */
export default function ProgressTracker({ slideId }: Props) {
  useEffect(() => {
    markSlideSeen(slideId);
  }, [slideId]);

  // read once so nanostores subscribes; return null
  useStore(progress);
  return null;
}
