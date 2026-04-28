import { useState } from 'react';
import type { UserProgress } from '../types/course';
import {
  getProgress,
  saveProgress,
  clearProgress,
  getCourseCompletionPercent,
} from '../utils/storage';

export function useProgress() {
  const [progress, setProgress] = useState<UserProgress>(getProgress);

  function update(next: UserProgress) {
    setProgress(next);
    saveProgress(next);
  }

  function markStepComplete(courseId: string, stepId: string) {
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
  }

  function setLastAccessed(courseId: string, lessonId: string) {
    setProgress((prev) => {
      const next: UserProgress = {
        ...prev,
        lastAccessed: { ...prev.lastAccessed, [courseId]: lessonId },
      };
      saveProgress(next);
      return next;
    });
  }

  function resetProgress() {
    clearProgress();
    setProgress({ completedSteps: {}, lastAccessed: {}, startedAt: {} });
  }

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
