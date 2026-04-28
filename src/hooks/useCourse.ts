import { useMemo } from 'react';
import type { Course, Lesson } from '../types/course';

function getTotalSteps(course: Course): number {
  return course.lessons.reduce((sum, l) => sum + l.steps.length, 0);
}

export function useCourse(
  courses: Course[],
  courseId?: string,
  lessonId?: string,
) {
  const course = useMemo(
    () => courses.find((c) => c.id === courseId),
    [courses, courseId],
  );

  const lesson = useMemo(
    () => course?.lessons.find((l) => l.id === lessonId),
    [course, lessonId],
  );

  const { nextLesson, prevLesson } = useMemo<{
    nextLesson: Lesson | null;
    prevLesson: Lesson | null;
  }>(() => {
    if (!course || !lesson) return { nextLesson: null, prevLesson: null };
    const idx = course.lessons.findIndex((l) => l.id === lesson.id);
    return {
      prevLesson: idx > 0 ? course.lessons[idx - 1] : null,
      nextLesson: idx < course.lessons.length - 1 ? course.lessons[idx + 1] : null,
    };
  }, [course, lesson]);

  const courseProgress = useMemo(
    () => (course ? getTotalSteps(course) : 0),
    [course],
  );

  return { course, lesson, nextLesson, prevLesson, courseProgress } as const;
}
