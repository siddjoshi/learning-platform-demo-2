import { useState } from 'react';
import { Lesson, Step } from '../../types/course';
import { Button } from '../common/Button';
import { CodeBlock } from './CodeBlock';
import styles from './LessonView.module.css';

interface LessonViewProps {
  lesson: Lesson;
  courseId: string;
  completedSteps: string[];
  onStepComplete: (stepId: string) => void;
  currentStep?: number;
}

function StepExercise({ exercise }: { exercise: NonNullable<Step['exercise']> }) {
  const [showHint, setShowHint] = useState(false);

  return (
    <div className={styles.exerciseBox}>
      <div className={styles.exerciseLabel}>💡 Exercise</div>
      <p className={styles.exercisePrompt}>{exercise.prompt}</p>
      {exercise.hint && (
        <>
          {!showHint ? (
            <Button variant="ghost" size="sm" onClick={() => setShowHint(true)}>
              Show Hint
            </Button>
          ) : (
            <p className={styles.hintText}>{exercise.hint}</p>
          )}
        </>
      )}
    </div>
  );
}

export function LessonView({ lesson, completedSteps, onStepComplete, currentStep }: LessonViewProps) {
  const stepsToRender = currentStep !== undefined
    ? [lesson.steps[currentStep]].filter(Boolean)
    : lesson.steps;

  return (
    <div>
      <div className={styles.lessonHeader}>
        <h2>{lesson.title}</h2>
        <p className={styles.lessonDescription}>{lesson.description}</p>
      </div>

      <div>
        {stepsToRender.map((step) => {
          const isCompleted = completedSteps.includes(step.id);

          return (
            <section
              key={step.id}
              className={`${styles.stepSection} ${isCompleted ? styles.stepCompleted : ''}`}
            >
              <div className={styles.stepHeader}>
                <h3>{step.title}</h3>
                {isCompleted ? (
                  <span className={styles.completedIndicator}>✓ Completed</span>
                ) : (
                  <Button variant="ghost" size="sm" onClick={() => onStepComplete(step.id)}>
                    Mark Complete
                  </Button>
                )}
              </div>

              <p className={styles.stepContent}>{step.content}</p>

              {step.code && (
                <div className={styles.codeBlockWrapper}>
                  <CodeBlock code={step.code.snippet} language={step.code.language} />
                </div>
              )}

              {step.exercise && <StepExercise exercise={step.exercise} />}
            </section>
          );
        })}
      </div>
    </div>
  );
}
