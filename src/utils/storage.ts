import type { UserProgress } from '../types/course';

export const STORAGE_KEY = 'copilot-academy-progress';

function defaultProgress(): UserProgress {
  return { completedSteps: {}, lastAccessed: {}, startedAt: {} };
}

function isValidProgress(data: unknown): data is UserProgress {
  if (!data || typeof data !== 'object') return false;
  const obj = data as Record<string, unknown>;
  return (
    typeof obj.completedSteps === 'object' &&
    obj.completedSteps !== null &&
    typeof obj.lastAccessed === 'object' &&
    obj.lastAccessed !== null &&
    typeof obj.startedAt === 'object' &&
    obj.startedAt !== null
  );
}

export function getProgress(): UserProgress {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return defaultProgress();
    const parsed: unknown = JSON.parse(raw);
    if (!isValidProgress(parsed)) return defaultProgress();
    return parsed;
  } catch {
    return defaultProgress();
  }
}

export function saveProgress(progress: UserProgress): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  } catch {
    // QuotaExceededError or SecurityError — silently degrade
  }
}

export function clearProgress(): void {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch {
    // SecurityError in restricted environments
  }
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
