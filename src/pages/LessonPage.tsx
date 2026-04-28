import { useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { allCourses } from '../data/courses';
import { useProgress } from '../hooks/useProgress';
import { useCourse } from '../hooks/useCourse';
import styles from './LessonPage.module.css';

export default function LessonPage() {
  const { courseId, lessonId } = useParams<{ courseId: string; lessonId: string }>();
  const { progress, markStepComplete, setLastAccessed } = useProgress();
  const { course, lesson, nextLesson, prevLesson } = useCourse(allCourses, courseId, lessonId);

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
        <Link to={courseId ? `/course/${courseId}` : '/'} className={styles.markButton}>
          {courseId ? 'Back to report' : 'Back to home'}
        </Link>
      </div>
    );
  }

  const completedSteps = progress.completedSteps[course.id] ?? [];

  const handleStepComplete = (stepId: string) => {
    markStepComplete(course.id, stepId);
  };

  return (
    <div className={styles.layout}>
      <aside className={styles.sidebar}>
        <div className={styles.sidebarCard}>
          <div className={styles.sidebarEyebrow}>Report navigation</div>
          <h2 className={styles.sidebarTitle}>{course.title}</h2>
          <ol className={styles.sidebarList}>
            {course.lessons.map((item, index) => {
              const isActive = item.id === lesson.id;
              const isComplete = item.steps.every((step) => completedSteps.includes(step.id));

              return (
                <li key={item.id}>
                  <Link
                    to={`/course/${course.id}/lesson/${item.id}`}
                    className={isActive ? styles.sidebarLinkActive : styles.sidebarLink}
                  >
                    <span>{isComplete ? '✓' : index + 1}</span>
                    <span>{item.title}</span>
                  </Link>
                </li>
              );
            })}
          </ol>
        </div>
      </aside>

      <div className={styles.content}>
        <nav className={styles.topNav}>
          <Link to={`/course/${course.id}`} className={styles.backLink}>
            ← Back to report overview
          </Link>
        </nav>

        <h1 className={styles.lessonTitle}>{lesson.title}</h1>
        <p className={styles.lessonDesc}>{lesson.description}</p>

        <div className={styles.stepNav}>
          <div className={styles.stepSummary}>
            {lesson.steps.filter((step) => completedSteps.includes(step.id)).length} of {lesson.steps.length} findings reviewed
          </div>
          <div className={styles.stepCards}>
            {lesson.steps.map((step, index) => {
              const isComplete = completedSteps.includes(step.id);

              return (
                <section key={step.id} className={styles.stepCard}>
                  <div className={styles.stepCardHeader}>
                    <div>
                      <div className={styles.stepNumber}>Finding {index + 1}</div>
                      <h2 className={styles.stepTitle}>{step.title}</h2>
                    </div>
                    <button
                      type="button"
                      className={isComplete ? styles.markButtonDone : styles.markButton}
                      onClick={() => handleStepComplete(step.id)}
                    >
                      {isComplete ? 'Reviewed' : 'Mark reviewed'}
                    </button>
                  </div>
                  <p className={styles.stepContent}>{step.content}</p>
                </section>
              );
            })}
          </div>
        </div>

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
