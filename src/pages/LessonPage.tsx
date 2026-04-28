import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { allCourses } from '../data/courses';
import { useProgress } from '../hooks/useProgress';
import { useCourse } from '../hooks/useCourse';
import { Sidebar } from '../components/Layout/Sidebar';
import { LessonView } from '../components/Course/LessonView';
import { StepNavigator } from '../components/Course/StepNavigator';
import { Button } from '../components/common/Button';
import styles from './LessonPage.module.css';

export default function LessonPage() {
  const { courseId, lessonId } = useParams<{ courseId: string; lessonId: string }>();
  const { progress, markStepComplete, setLastAccessed } = useProgress();
  const { course, lesson, nextLesson, prevLesson } = useCourse(allCourses, courseId, lessonId);

  // All hooks MUST be above conditional returns (Rules of Hooks)
  const [currentStep, setCurrentStep] = useState(0);

  // Reset step index when lesson changes
  useEffect(() => {
    setCurrentStep(0);
  }, [lessonId]);

  // Track last accessed lesson
  useEffect(() => {
    if (courseId && lessonId) {
      setLastAccessed(courseId, lessonId);
    }
  }, [courseId, lessonId, setLastAccessed]);

  if (!course || !lesson) {
    return (
      <div className={styles.notFound}>
        <h1 className={styles.notFoundTitle}>Lesson Not Found</h1>
        <p className={styles.notFoundText}>
          This lesson doesn't exist or may have been removed.
        </p>
        <Link to={courseId ? `/course/${courseId}` : '/'}>
          <Button variant="primary">
            {courseId ? 'Back to Course' : 'Back to Home'}
          </Button>
        </Link>
      </div>
    );
  }

  const completedSteps = progress.completedSteps[course.id] ?? [];
  const totalSteps = lesson.steps.length;

  const handleStepComplete = (stepId: string) => {
    markStepComplete(course.id, stepId);
  };

  return (
    <div className={styles.layout}>
      <aside className={styles.sidebar}>
        <Sidebar
          course={course}
          currentLessonId={lesson.id}
          progress={progress}
        />
      </aside>

      <div className={styles.content}>
        {/* Top navigation */}
        <nav className={styles.topNav}>
          <Link to={`/course/${course.id}`} className={styles.backLink}>
            ← {course.title}
          </Link>
        </nav>

        {/* Lesson header */}
        <h1 className={styles.lessonTitle}>{lesson.title}</h1>
        <p className={styles.lessonDesc}>{lesson.description}</p>

        {/* Lesson content — show current step only */}
        <LessonView
          lesson={lesson}
          courseId={course.id}
          completedSteps={completedSteps}
          onStepComplete={handleStepComplete}
          currentStep={currentStep}
        />

        {/* Step-level navigation */}
        <div className={styles.stepNav}>
          <StepNavigator
            currentStep={currentStep}
            totalSteps={totalSteps}
            onPrev={() => setCurrentStep((s) => s - 1)}
            onNext={() => setCurrentStep((s) => s + 1)}
            canGoPrev={currentStep > 0}
            canGoNext={currentStep < totalSteps - 1}
          />
        </div>

        {/* Lesson-level prev / next */}
        <nav className={styles.lessonNav}>
          {prevLesson ? (
            <Link
              to={`/course/${course.id}/lesson/${prevLesson.id}`}
              className={styles.navLink}
            >
              <span className={styles.navLabel}>← Previous</span>
              <span className={styles.navTitle}>{prevLesson.title}</span>
            </Link>
          ) : (
            <span className={styles.navSpacer} />
          )}

          {nextLesson ? (
            <Link
              to={`/course/${course.id}/lesson/${nextLesson.id}`}
              className={styles.navLink}
              style={{ textAlign: 'right' }}
            >
              <span className={styles.navLabel}>Next →</span>
              <span className={styles.navTitle}>{nextLesson.title}</span>
            </Link>
          ) : (
            <Link to={`/course/${course.id}`} className={styles.navLink} style={{ textAlign: 'right' }}>
              <span className={styles.navLabel}>Finished!</span>
              <span className={styles.navTitle}>Back to {course.title}</span>
            </Link>
          )}
        </nav>
      </div>
    </div>
  );
}
