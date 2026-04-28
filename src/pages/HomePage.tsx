import { Link } from 'react-router-dom';
import { allCourses } from '../data/courses';
import { useProgress } from '../hooks/useProgress';
import styles from './HomePage.module.css';

export default function HomePage() {
  const { progress } = useProgress();

  const totalLessons = allCourses.reduce((sum, c) => sum + c.lessons.length, 0);
  const totalSteps = allCourses.reduce(
    (sum, course) => sum + course.lessons.reduce((lessonSum, lesson) => lessonSum + lesson.steps.length, 0),
    0,
  );
  const startedCourses = allCourses.filter((course) => (progress.completedSteps[course.id] ?? []).length > 0).length;

  return (
    <div>
      <section className={styles.hero}>
        <div className={styles.heroInner}>
          <span className={styles.heroIcon} role="img" aria-label="Market research">📈</span>
          <h1 className={styles.title}>GitHub Copilot Learning Platform Market Research</h1>
          <p className={styles.subtitle}>
            A detailed buyer-oriented report on where teams can learn GitHub Copilot effectively
          </p>
          <p className={styles.description}>
            Review the market landscape, compare major providers, evaluate selection
            criteria, and get practical recommendations for individual learners,
            engineering managers, and enterprise enablement teams.
          </p>
          <div className={styles.ctaGroup}>
            <Link to={`/course/${allCourses[0]?.id}`} className={styles.primaryCta}>
              Open Full Report
            </Link>
            <Link to="/dashboard" className={styles.secondaryCta}>
              View Reading Progress
            </Link>
          </div>
        </div>
      </section>

      <div className={styles.statsBar}>
        <span className={styles.stat}>
          <span className={styles.statIcon}>📚</span> {allCourses.length} report{allCourses.length !== 1 && 's'}
        </span>
        <span className={styles.stat}>
          <span className={styles.statIcon}>📝</span> {totalLessons} Sections
        </span>
        <span className={styles.stat}>
          <span className={styles.statIcon}>🔎</span> {totalSteps} Research Findings
        </span>
        <span className={styles.stat}>
          <span className={styles.statIcon}>✅</span> {startedCourses} Started
        </span>
      </div>

      <section className={styles.coursesSection}>
        <h2 className={styles.sectionTitle}>Report Contents</h2>
        <p className={styles.sectionSubtitle}>
          Open the report to explore the market landscape, benchmark major providers,
          and review audience-specific recommendations.
        </p>
        <div className={styles.courseGrid}>
          {allCourses.map((course) => (
            <article key={course.id} className={styles.courseCard}>
              <div className={styles.courseHeader}>
                <span className={styles.courseIcon}>{course.icon}</span>
                <div>
                  <h3 className={styles.courseTitle}>{course.title}</h3>
                  <p className={styles.courseDescription}>{course.description}</p>
                </div>
              </div>
              <div className={styles.courseMeta}>
                <span>{course.difficulty}</span>
                <span>{course.duration}</span>
                <span>{course.lessons.length} sections</span>
              </div>
              <div className={styles.tags}>
                {course.tags.map((tag) => (
                  <span key={tag} className={styles.tag}>
                    {tag}
                  </span>
                ))}
              </div>
              <ol className={styles.lessonList}>
                {course.lessons.map((lesson) => (
                  <li key={lesson.id} className={styles.lessonItem}>
                    <span className={styles.lessonTitle}>{lesson.title}</span>
                    <span className={styles.lessonDuration}>{lesson.duration}</span>
                  </li>
                ))}
              </ol>
              <Link to={`/course/${course.id}`} className={styles.primaryCta}>
                Read report
              </Link>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
