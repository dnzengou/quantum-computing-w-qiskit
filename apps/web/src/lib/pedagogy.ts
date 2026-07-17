/**
 * RRSS assessment ladder + ARM drill cycle helpers.
 *
 * RRSS = Recall · Recognize · Solve · Synthesize
 *   Each rung is worth more SkillOpt points than the previous.
 *
 * ARM = Anchor · Retrieve · Master
 *   Every module opens with a short quiz on the previous module's target
 *   skill. Wrong answers loop; three consecutive correct answers "master"
 *   the skill and unlock the module body.
 */

export type RRSSRung = 'recall' | 'recognize' | 'solve' | 'synthesize';

export const RRSS_REWARD: Record<RRSSRung, number> = {
  recall: 3,
  recognize: 6,
  solve: 12,
  synthesize: 22,
};

export const RRSS_PENALTY: Record<RRSSRung, number> = {
  recall: -1,
  recognize: -2,
  solve: -3,
  synthesize: -4,
};

export function rewardFor(rung: RRSSRung, correct: boolean): number {
  return correct ? RRSS_REWARD[rung] : RRSS_PENALTY[rung];
}

export type ARMQuestion = {
  id: string;
  prompt: string;
  options: { label: string; correct: boolean }[];
  skill: string;
};

export type ARMState = {
  index: number;
  streak: number;      // consecutive correct
  attempted: number;
  correct: number;
  completed: boolean;
};

export const ARM_MASTERY_STREAK = 3;

export function initARM(): ARMState {
  return { index: 0, streak: 0, attempted: 0, correct: 0, completed: false };
}

export function stepARM(state: ARMState, wasCorrect: boolean, total: number): ARMState {
  const streak = wasCorrect ? state.streak + 1 : 0;
  const next: ARMState = {
    index: (state.index + 1) % total,
    streak,
    attempted: state.attempted + 1,
    correct: state.correct + (wasCorrect ? 1 : 0),
    completed: streak >= ARM_MASTERY_STREAK,
  };
  return next;
}
