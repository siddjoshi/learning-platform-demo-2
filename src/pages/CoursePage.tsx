import { useParams, Link } from 'react-router-dom';
import { allCourses } from '../data/courses';
import { useProgress } from '../hooks/useProgress';
import { useCourse } from '../hooks/useCourse';
import { Badge } from '../components/common/Badge';
import { Button } from '../components/common/Button';
import { ProgressBar } from '../components/Progress/ProgressBar';
import styles from './CoursePage.module.css';

export default function CoursePage() {
  const { courseId } = useParams<{ courseId: string }>();
  const { progress, getCompletionPercent } = useProgress();
  const { course, courseProgress } = useCourse(allCourses, courseId);

  if (!course) {
    return (
      <div className={styles.notFound}>
        <h1 className={styles.notFoundTitle}>Course Not Found</h1>
        <p className={styles.notFoundText}>
          The course you're looking for doesn't exist or may have been moved.
        </p>
        <Link to="/">
          <Button variant="primary">Back to Home</Button>
        </Link>
      </div>
    );
  }

  const percent = getCompletionPercent(course.id, courseProgress);
  const completedSteps = progress.completedSteps[course.id] ?? [];
  const lastLessonId = progress.lastAccessed[course.id];
  const hasStarted = percent > 0;

  const difficultyVariant = (d: string) => {
    if (d === 'Beginner') return 'success' as const;
    if (d === 'Intermediate') return 'warning' as const;
    return 'info' as const;
  };

  const isLessonComplete = (lessonId: string) => {
    const lesson = course.lessons.find((l) => l.id === lessonId);
    if (!lesson) return false;
    return lesson.steps.every((s) => completedSteps.includes(s.id));
  };

  const ctaLessonId = lastLessonId ?? course.lessons[0]?.id;

  return (
    <div className={styles.page}>
      <Link to="/" className={styles.backLink}>← All Courses</Link>

      {/* Course header */}
      <div className={styles.header}>
        <span className={styles.icon}>{course.icon}</span>
        <div className={styles.headerContent}>
          <h1 className={styles.title}>{course.title}</h1>
          <div className={styles.meta}>
            <Badge text={course.difficulty} variant={difficultyVariant(course.difficulty)} />
            <span className={styles.metaItem}>⏱ {course.duration}</span>
            <span className={styles.metaItem}>
              📝 {course.lessons.length} lesson{course.lessons.length !== 1 && 's'}
            </span>
          </div>
          <p className={styles.description}>{course.description}</p>
          {course.tags.length > 0 && (
            <div className={styles.tags}>
              {course.tags.map((tag) => (
                <span key={tag} className={styles.tag}>{tag}</span>
              ))}
            </div>
          )}
          {hasStarted && (
            <div style={{ marginTop: 'var(--space-4)', maxWidth: 320 }}>
              <ProgressBar percent={percent} size="sm" showLabel />
            </div>
          )}
        </div>
      </div>

      {/* Lessons */}
      <h2 className={styles.lessonsHeading}>Lessons</h2>
      <ol className={styles.lessonsList}>
        {course.lessons.map((lesson, idx) => {
          const complete = isLessonComplete(lesson.id);
          return (
            <li key={lesson.id}>
              <Link
                to={`/course/${course.id}/lesson/${lesson.id}`}
                className={styles.lessonCard}
              >
                <span className={complete ? styles.lessonNumberCompleted : styles.lessonNumber}>
                  {complete ? '✓' : idx + 1}
                </span>
                <div className={styles.lessonInfo}>
                  <div className={styles.lessonTitle}>{lesson.title}</div>
                  <div className={styles.lessonDesc}>{lesson.description}</div>
                </div>
                <span className={styles.lessonMeta}>{lesson.duration}</span>
                <span className={styles.arrow}>›</span>
              </Link>
            </li>
          );
        })}
      </ol>

      {/* CTA */}
      <div className={styles.ctaArea}>
        <Link to={`/course/${course.id}/lesson/${ctaLessonId}`}>
          <Button variant="primary" size="lg">
            {hasStarted ? 'Continue Learning' : 'Start Course'}
          </Button>
        </Link>
      </div>
    </div>
  );
}
