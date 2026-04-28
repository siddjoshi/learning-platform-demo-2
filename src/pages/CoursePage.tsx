import { useParams, Link } from 'react-router-dom';
import { allCourses } from '../data/courses';
import { useProgress } from '../hooks/useProgress';
import { useCourse } from '../hooks/useCourse';
import styles from './CoursePage.module.css';

function getTotalSteps(courseId: string) {
  const course = allCourses.find((item) => item.id === courseId);
  return course?.lessons.reduce((sum, lesson) => sum + lesson.steps.length, 0) ?? 0;
}

export default function CoursePage() {
  const { courseId } = useParams<{ courseId: string }>();
  const { progress, getCompletionPercent } = useProgress();
  const { course } = useCourse(allCourses, courseId);

  if (!course) {
    return (
      <div className={styles.notFound}>
        <h1 className={styles.notFoundTitle}>Course Not Found</h1>
        <p className={styles.notFoundText}>
          The course you're looking for doesn't exist or may have been moved.
        </p>
        <Link to="/" className={styles.ctaButton}>Back to Home</Link>
      </div>
    );
  }

  const percent = getCompletionPercent(course.id, getTotalSteps(course.id));
  const completedSteps = progress.completedSteps[course.id] ?? [];
  const lastLessonId = progress.lastAccessed[course.id];
  const hasStarted = percent > 0;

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
            <span className={styles.difficultyPill}>{course.difficulty}</span>
            <span className={styles.metaItem}>⏱ {course.duration}</span>
            <span className={styles.metaItem}>
              📝 {course.lessons.length} section{course.lessons.length !== 1 && 's'}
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
            <div className={styles.progressSection}>
              <div className={styles.progressHeader}>
                <span>Report completion</span>
                <span>{percent}%</span>
              </div>
              <div className={styles.progressTrack}>
                <div className={styles.progressFill} style={{ width: `${percent}%` }} />
              </div>
            </div>
          )}
        </div>
      </div>

      <h2 className={styles.lessonsHeading}>Report sections</h2>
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
        <Link to={`/course/${course.id}/lesson/${ctaLessonId}`} className={styles.ctaButton}>
          {hasStarted ? 'Continue reading' : 'Start report'}
        </Link>
      </div>
    </div>
  );
}
