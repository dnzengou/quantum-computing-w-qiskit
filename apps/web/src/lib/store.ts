import { atom, map } from 'nanostores';

/**
 * Client-side state, persisted to localStorage.
 * All stores are lazy: they read once from localStorage on module import
 * and write back on every change. No hydration flicker because we gate
 * reads on typeof window.
 */

const isBrowser = typeof window !== 'undefined';

// ---------- SkillOpt: per-skill Elo-style rating ----------

export type SkillMap = Record<string, number>;

const SKILLOPT_KEY = 'qcq:skillopt';

function loadSkillOpt(): SkillMap {
  if (!isBrowser) return {};
  try {
    const raw = window.localStorage.getItem(SKILLOPT_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

export const skillopt = map<SkillMap>(loadSkillOpt());

if (isBrowser) {
  skillopt.listen((value) => {
    window.localStorage.setItem(SKILLOPT_KEY, JSON.stringify(value));
  });
}

export function bumpSkill(skill: string, delta: number) {
  const current = skillopt.get()[skill] ?? 40;
  const next = Math.max(0, Math.min(1000, current + delta));
  skillopt.setKey(skill, next);
}

export function getSkill(skill: string): number {
  return skillopt.get()[skill] ?? 40;
}

// ---------- Progress: completed slides + modules ----------

export type ProgressState = {
  slidesSeen: Record<string, number>;  // slideId → timestamp
  slidesCompleted: Record<string, number>;
  modulesCompleted: string[];
  currentModule: string | null;
};

const PROGRESS_KEY = 'qcq:progress';

function loadProgress(): ProgressState {
  const empty: ProgressState = {
    slidesSeen: {},
    slidesCompleted: {},
    modulesCompleted: [],
    currentModule: null,
  };
  if (!isBrowser) return empty;
  try {
    const raw = window.localStorage.getItem(PROGRESS_KEY);
    return raw ? { ...empty, ...JSON.parse(raw) } : empty;
  } catch {
    return empty;
  }
}

export const progress = atom<ProgressState>(loadProgress());

if (isBrowser) {
  progress.listen((value) => {
    window.localStorage.setItem(PROGRESS_KEY, JSON.stringify(value));
  });
}

export function markSlideSeen(slideId: string) {
  const state = progress.get();
  progress.set({
    ...state,
    slidesSeen: { ...state.slidesSeen, [slideId]: Date.now() },
  });
}

export function markSlideCompleted(slideId: string) {
  const state = progress.get();
  progress.set({
    ...state,
    slidesCompleted: { ...state.slidesCompleted, [slideId]: Date.now() },
  });
}

export function markModuleCompleted(moduleId: string) {
  const state = progress.get();
  if (state.modulesCompleted.includes(moduleId)) return;
  progress.set({
    ...state,
    modulesCompleted: [...state.modulesCompleted, moduleId],
  });
}

export function setCurrentModule(moduleId: string | null) {
  const state = progress.get();
  progress.set({ ...state, currentModule: moduleId });
}

// ---------- Anonymous learner ID for telemetry ----------

const LEARNER_KEY = 'qcq:learner';

export function getLearnerId(): string {
  if (!isBrowser) return 'ssr';
  let id = window.localStorage.getItem(LEARNER_KEY);
  if (!id) {
    id = `l_${Math.random().toString(36).slice(2, 10)}${Date.now().toString(36)}`;
    window.localStorage.setItem(LEARNER_KEY, id);
  }
  return id;
}
