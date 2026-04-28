import { Link } from 'react-router-dom';
import { Course } from '../../types/course';
import { Badge } from '../common/Badge';
import { ProgressBar } from '../Progress/ProgressBar';
import styles from './CourseCard.module.css';

interface CourseCardProps {
  course: Course;
  completionPercent: number;
}

const difficultyVariant = {
  Beginner: 'success',
  Intermediate: 'warning',
  Advanced: 'info',
} as const;

export const CourseCard: React.FC<CourseCardProps> = ({ course, completionPercent }) => {
  return (
    <Link to={`/course/${course.id}`} className={styles.card}>
      <div className={styles.topRow}>
        <span className={styles.icon}>{course.icon}</span>
        <Badge text={course.difficulty} variant={difficultyVariant[course.difficulty]} />
      </div>
      <h3 className={styles.title}>{course.title}</h3>
      <p className={styles.description}>{course.description}</p>
      <div className={styles.meta}>
        <span>🕐 {course.duration}</span>
        <span>📚 {course.lessons.length} lessons</span>
      </div>
      <div className={styles.progress}>
        <ProgressBar
          percent={completionPercent}
          size="sm"
          showLabel={completionPercent > 0}
        />
      </div>
    </Link>
  );
};
