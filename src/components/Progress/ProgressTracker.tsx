import { Course, UserProgress } from '../../types/course';
import { ProgressBar } from '../Progress/ProgressBar';
import styles from './ProgressTracker.module.css';

interface ProgressTrackerProps {
  courses: Course[];
  progress: UserProgress;
}

export function ProgressTracker({ courses, progress }: ProgressTrackerProps) {
  const coursesStarted = Object.keys(progress.startedAt).length;
  const totalStepsCompleted = Object.values(progress.completedSteps).reduce(
    (sum, steps) => sum + steps.length,
    0
  );
  const totalStepsOverall = courses.reduce(
    (sum, course) => sum + course.lessons.reduce((s, l) => s + l.steps.length, 0),
    0
  );
  const overallPercent =
    totalStepsOverall > 0
      ? Math.round((totalStepsCompleted / totalStepsOverall) * 100)
      : 0;

  return (
    <div className={styles.card}>
      <h2 className={styles.title}>Your Progress</h2>

      <div className={styles.statsRow}>
        <div className={styles.statBox}>
          <div className={styles.statValue}>{coursesStarted}</div>
          <div className={styles.statLabel}>Courses Started</div>
        </div>
        <div className={styles.statBox}>
          <div className={styles.statValue}>{totalStepsCompleted}</div>
          <div className={styles.statLabel}>Steps Completed</div>
        </div>
        <div className={styles.statBox}>
          <div className={styles.statValue}>{overallPercent}%</div>
          <div className={styles.statLabel}>Overall Progress</div>
        </div>
      </div>

      <ProgressBar percent={overallPercent} size="md" showLabel />
    </div>
  );
}
