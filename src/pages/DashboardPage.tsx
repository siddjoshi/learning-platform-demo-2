import { useState } from 'react';
import { Link } from 'react-router-dom';
import { allCourses } from '../data/courses';
import { useProgress } from '../hooks/useProgress';
import styles from './DashboardPage.module.css';

function getTotalSteps(courseId: string) {
  const course = allCourses.find((item) => item.id === courseId);
  return course?.lessons.reduce((sum, lesson) => sum + lesson.steps.length, 0) ?? 0;
}

export default function DashboardPage() {
  const { progress, resetProgress, getCompletionPercent } = useProgress();
  const [confirmReset, setConfirmReset] = useState(false);

  const totalPercent = allCourses.length
    ? allCourses.reduce((sum, c) => sum + getCompletionPercent(c.id, getTotalSteps(c.id)), 0) / allCourses.length
    : 0;

  const startedCourses = allCourses.filter((c) => getCompletionPercent(c.id, getTotalSteps(c.id)) > 0);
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

      <div className={styles.trackerSection}>
        <div className={styles.summaryGrid}>
          <div className={styles.summaryCard}>
            <div className={styles.summaryLabel}>Overall completion</div>
            <div className={styles.summaryValue}>{Math.round(totalPercent)}%</div>
          </div>
          <div className={styles.summaryCard}>
            <div className={styles.summaryLabel}>Reports started</div>
            <div className={styles.summaryValue}>{startedCourses.length}</div>
          </div>
          <div className={styles.summaryCard}>
            <div className={styles.summaryLabel}>Tracked findings</div>
            <div className={styles.summaryValue}>
              {Object.values(progress.completedSteps).reduce((sum, steps) => sum + steps.length, 0)}
            </div>
          </div>
        </div>
      </div>

      <h2 className={styles.coursesHeading}>Report progress</h2>

      {!hasAnyProgress ? (
        <div className={styles.emptyState}>
          <span className={styles.emptyIcon}>📚</span>
          <div className={styles.emptyTitle}>No report sections started yet</div>
          <p className={styles.emptyText}>
            Open the market research report to start tracking your reading progress.
          </p>
          <Link to="/" className={styles.primaryAction}>Browse report</Link>
        </div>
      ) : (
        <div className={styles.courseGrid}>
          {allCourses.map((course) => {
            const percent = getCompletionPercent(course.id, getTotalSteps(course.id));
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
                <div className={styles.progressTrack}>
                  <div className={styles.progressFill} style={{ width: `${percent}%` }} />
                </div>
                <span className={styles.cardStatus}>
                  {percent === 0
                    ? 'Not started'
                    : percent === 100
                      ? 'Completed ✓'
                      : `${Math.round(percent)}% complete`}
                </span>
                <div className={styles.cardActions}>
                  <Link to={linkTarget} className={styles.primaryAction}>
                    {percent === 0 ? 'Start' : percent === 100 ? 'Review' : 'Continue'}
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {hasAnyProgress && (
        <div className={styles.resetSection}>
          <h3 className={styles.resetHeading}>Reset Progress</h3>
          <p className={styles.resetDesc}>
            This will clear all tracked progress for the market research report. This action cannot be undone.
          </p>
          <button
            type="button"
            className={confirmReset ? styles.primaryActionButton : styles.secondaryActionButton}
            onClick={handleReset}
          >
            {confirmReset ? 'Confirm Reset — Are you sure?' : 'Reset All Progress'}
          </button>
        </div>
      )}
    </div>
  );
}
