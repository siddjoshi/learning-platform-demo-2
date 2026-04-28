import { useState, useCallback } from 'react';
import type { UserProgress } from '../types/course';
import {
  getProgress,
  saveProgress,
  clearProgress,
  getCourseCompletionPercent,
} from '../utils/storage';

export function useProgress() {
  const [progress, setProgress] = useState<UserProgress>(getProgress);

  const markStepComplete = useCallback((courseId: string, stepId: string) => {
    setProgress((prev) => {
      const steps = prev.completedSteps[courseId] ?? [];
      if (steps.includes(stepId)) return prev;

      const next: UserProgress = {
        ...prev,
        completedSteps: {
          ...prev.completedSteps,
          [courseId]: [...steps, stepId],
        },
        startedAt: {
          ...prev.startedAt,
          ...(!prev.startedAt[courseId] ? { [courseId]: Date.now() } : {}),
        },
      };
      saveProgress(next);
      return next;
    });
  }, []);

  const setLastAccessed = useCallback((courseId: string, lessonId: string) => {
    setProgress((prev) => {
      if (prev.lastAccessed[courseId] === lessonId) return prev;

      const next: UserProgress = {
        ...prev,
        lastAccessed: { ...prev.lastAccessed, [courseId]: lessonId },
      };
      saveProgress(next);
      return next;
    });
  }, []);

  const resetProgress = useCallback(() => {
    clearProgress();
    setProgress({ completedSteps: {}, lastAccessed: {}, startedAt: {} });
  }, []);

  function getCompletionPercent(courseId: string, totalSteps: number): number {
    return getCourseCompletionPercent(progress, courseId, totalSteps);
  }

  return {
    progress,
    markStepComplete,
    setLastAccessed,
    resetProgress,
    getCompletionPercent,
  } as const;
}
