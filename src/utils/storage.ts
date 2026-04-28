import type { UserProgress } from '../types/course';

export const STORAGE_KEY = 'copilot-academy-progress';

function defaultProgress(): UserProgress {
  return { completedSteps: {}, lastAccessed: {}, startedAt: {} };
}

export function getProgress(): UserProgress {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return defaultProgress();
    return JSON.parse(raw) as UserProgress;
  } catch {
    return defaultProgress();
  }
}

export function saveProgress(progress: UserProgress): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
}

export function clearProgress(): void {
  localStorage.removeItem(STORAGE_KEY);
}

export function isStepCompleted(
  progress: UserProgress,
  courseId: string,
  stepId: string,
): boolean {
  return progress.completedSteps[courseId]?.includes(stepId) ?? false;
}

export function getCourseCompletionPercent(
  progress: UserProgress,
  courseId: string,
  totalSteps: number,
): number {
  if (totalSteps <= 0) return 0;
  const completed = progress.completedSteps[courseId]?.length ?? 0;
  return Math.round((completed / totalSteps) * 100);
}
