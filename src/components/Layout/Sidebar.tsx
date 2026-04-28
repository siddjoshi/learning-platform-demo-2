import { Link } from 'react-router-dom';
import type { Course, UserProgress } from '../../types/course';
import styles from './Sidebar.module.css';

interface SidebarProps {
  course: Course;
  currentLessonId?: string;
  progress: UserProgress;
}

export function Sidebar({ course, currentLessonId, progress }: SidebarProps) {
  const completedSteps = progress.completedSteps[course.id] ?? [];
  const totalSteps = course.lessons.reduce((sum, lesson) => sum + lesson.steps.length, 0);
  const completedCount = completedSteps.length;
  const percent = totalSteps > 0 ? Math.round((completedCount / totalSteps) * 100) : 0;

  const isLessonComplete = (lesson: typeof course.lessons[number]) =>
    lesson.steps.length > 0 && lesson.steps.every((step) => completedSteps.includes(step.id));

  return (
    <aside className={styles.sidebar}>
      <div className={styles.progressSection}>
        <div className={styles.progressLabel}>Course Progress</div>
        <div className={styles.progressBarTrack}>
          <div className={styles.progressBarFill} style={{ width: `${percent}%` }} />
        </div>
        <div className={styles.progressText}>{percent}% complete</div>
      </div>

      <nav>
        {course.lessons.map((lesson) => {
          const isCurrent = lesson.id === currentLessonId;
          const complete = isLessonComplete(lesson);

          return (
            <Link
              key={lesson.id}
              to={`/course/${course.id}/lesson/${lesson.id}`}
              className={`${styles.lessonLink} ${isCurrent ? styles.lessonLinkActive : ''}`}
            >
              {complete ? (
                <span className={styles.statusComplete}>✓</span>
              ) : (
                <span className={styles.statusIncomplete} />
              )}
              <div className={styles.lessonInfo}>
                <span className={`${styles.lessonTitle} ${isCurrent ? styles.lessonTitleActive : ''}`}>
                  {lesson.title}
                </span>
                <span className={styles.lessonDuration}>{lesson.duration}</span>
              </div>
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}
