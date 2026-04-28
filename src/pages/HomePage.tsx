import { Link } from 'react-router-dom';
import { allCourses } from '../data/courses';
import { useProgress } from '../hooks/useProgress';
import { CourseList } from '../components/Course/CourseList';
import { Button } from '../components/common/Button';
import styles from './HomePage.module.css';

export default function HomePage() {
  const { progress } = useProgress();

  const totalLessons = allCourses.reduce((sum, c) => sum + c.lessons.length, 0);

  return (
    <div>
      {/* Hero */}
      <section className={styles.hero}>
        <div className={styles.heroInner}>
          <span className={styles.heroIcon} role="img" aria-label="Copilot">🚀</span>
          <h1 className={styles.title}>Copilot Academy</h1>
          <p className={styles.subtitle}>
            Master GitHub Copilot with interactive, hands-on courses
          </p>
          <p className={styles.description}>
            Explore the latest 2026 features — from Copilot Chat and Agent Mode to
            the Coding Agent, MCP Servers, and Extensions. Build real-world skills
            through guided lessons and exercises.
          </p>
          <div className={styles.ctaGroup}>
            <Link to={`/course/${allCourses[0]?.id}`}>
              <Button variant="primary" size="lg">Start Learning</Button>
            </Link>
            <Link to="/dashboard">
              <Button variant="secondary" size="lg">Your Dashboard</Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Stats */}
      <div className={styles.statsBar}>
        <span className={styles.stat}>
          <span className={styles.statIcon}>📚</span> {allCourses.length} Courses
        </span>
        <span className={styles.stat}>
          <span className={styles.statIcon}>📝</span> {totalLessons} Lessons
        </span>
        <span className={styles.stat}>
          <span className={styles.statIcon}>✨</span> Free &amp; Open
        </span>
      </div>

      {/* Course listing */}
      <section className={styles.coursesSection}>
        <h2 className={styles.sectionTitle}>All Courses</h2>
        <p className={styles.sectionSubtitle}>
          Pick a topic and start learning at your own pace.
        </p>
        <CourseList courses={allCourses} progress={progress} />
      </section>
    </div>
  );
}
