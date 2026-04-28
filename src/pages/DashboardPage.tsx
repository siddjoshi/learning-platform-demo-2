import { useState } from 'react';
import { Link } from 'react-router-dom';
import { allCourses } from '../data/courses';
import { useProgress } from '../hooks/useProgress';
import { ProgressTracker } from '../components/Progress/ProgressTracker';
import { ProgressBar } from '../components/Progress/ProgressBar';
import { Button } from '../components/common/Button';
import styles from './DashboardPage.module.css';

function getTotalSteps(course: { lessons: { steps: unknown[] }[] }): number {
  return course.lessons.reduce((sum, l) => sum + l.steps.length, 0);
}

export default function DashboardPage() {
  const { progress, resetProgress, getCompletionPercent } = useProgress();
  const [confirmReset, setConfirmReset] = useState(false);

  const totalPercent = allCourses.length
    ? allCourses.reduce((sum, c) => sum + getCompletionPercent(c.id, getTotalSteps(c)), 0) / allCourses.length
    : 0;

  const startedCourses = allCourses.filter((c) => getCompletionPercent(c.id, getTotalSteps(c)) > 0);
  const hasAnyProgress = startedCourses.length > 0;

  const encouragement = () => {
    if (totalPercent === 0) return { icon: '🌱', text: 'Start your first course to begin tracking your progress!' };
    if (totalPercent < 25) return { icon: '🚀', text: "Great start! You're on your way to mastering Copilot." };
    if (totalPercent < 50) return { icon: '💪', text: "Solid progress! You're building real Copilot skills." };
    if (totalPercent < 75) return { icon: '🔥', text: "You're on fire! More than halfway through the academy." };
    if (totalPercent < 100) return { icon: '🏆', text: 'Almost there! Just a few more lessons to complete.' };
    return { icon: '🎉', text: "Congratulations! You've completed the entire Copilot Academy!" };
  };

  const msg = encouragement();

  const handleReset = () => {
    if (confirmReset) {
      resetProgress();
      setConfirmReset(false);
    } else {
      setConfirmReset(true);
    }
  };

  return (
    <div className={styles.page}>
      <Link to="/" className={styles.backLink}>← Home</Link>

      <h1 className={styles.title}>Your Progress</h1>
      <p className={styles.subtitle}>
        Track your journey through the Copilot Academy.
      </p>

      {/* Encouragement */}
      <div className={styles.encouragement}>
        <span className={styles.encouragementIcon}>{msg.icon}</span>
        <span>{msg.text}</span>
      </div>

      {/* Summary tracker */}
      <div className={styles.trackerSection}>
        <ProgressTracker courses={allCourses} progress={progress} />
      </div>

      {/* Per-course progress */}
      <h2 className={styles.coursesHeading}>Course Progress</h2>

      {!hasAnyProgress ? (
        <div className={styles.emptyState}>
          <span className={styles.emptyIcon}>📚</span>
          <div className={styles.emptyTitle}>No courses started yet</div>
          <p className={styles.emptyText}>
            Jump into a course to start tracking your progress.
          </p>
          <Link to="/">
            <Button variant="primary">Browse Courses</Button>
          </Link>
        </div>
      ) : (
        <div className={styles.courseGrid}>
          {allCourses.map((course) => {
            const percent = getCompletionPercent(course.id, getTotalSteps(course));
            const lastLessonId = progress.lastAccessed[course.id];
            const linkTarget = lastLessonId
              ? `/course/${course.id}/lesson/${lastLessonId}`
              : `/course/${course.id}`;

            return (
              <div key={course.id} className={styles.courseCard}>
                <div className={styles.cardHeader}>
                  <span className={styles.cardIcon}>{course.icon}</span>
                  <span className={styles.cardTitle}>{course.title}</span>
                </div>
                <ProgressBar percent={percent} size="sm" showLabel />
                <span className={styles.cardStatus}>
                  {percent === 0
                    ? 'Not started'
                    : percent === 100
                      ? 'Completed ✓'
                      : `${Math.round(percent)}% complete`}
                </span>
                <div className={styles.cardActions}>
                  <Link to={linkTarget}>
                    <Button variant={percent > 0 && percent < 100 ? 'primary' : 'secondary'} size="sm">
                      {percent === 0 ? 'Start' : percent === 100 ? 'Review' : 'Continue'}
                    </Button>
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Reset */}
      {hasAnyProgress && (
        <div className={styles.resetSection}>
          <h3 className={styles.resetHeading}>Reset Progress</h3>
          <p className={styles.resetDesc}>
            This will clear all your progress across every course. This action cannot be undone.
          </p>
          <Button
            variant={confirmReset ? 'primary' : 'ghost'}
            size="sm"
            onClick={handleReset}
          >
            {confirmReset ? 'Confirm Reset — Are you sure?' : 'Reset All Progress'}
          </Button>
        </div>
      )}
    </div>
  );
}
