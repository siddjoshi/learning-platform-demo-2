import { Course, UserProgress } from '../../types/course';
import { CourseCard } from './CourseCard';
import styles from './CourseList.module.css';

interface CourseListProps {
  courses: Course[];
  progress: UserProgress;
}

export const CourseList: React.FC<CourseListProps> = ({ courses, progress }) => {
  return (
    <div className={styles.grid}>
      {courses.map((course) => {
        const totalSteps = course.lessons.reduce(
          (sum, lesson) => sum + lesson.steps.length,
          0
        );
        const completedSteps = (progress.completedSteps[course.id] || []).length;
        const percent = totalSteps > 0
          ? Math.round((completedSteps / totalSteps) * 100)
          : 0;

        return (
          <CourseCard
            key={course.id}
            course={course}
            completionPercent={percent}
          />
        );
      })}
    </div>
  );
};
