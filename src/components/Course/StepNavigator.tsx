import { Button } from '../common/Button';
import styles from './StepNavigator.module.css';

interface StepNavigatorProps {
  currentStep: number;
  totalSteps: number;
  onPrev: () => void;
  onNext: () => void;
  canGoPrev: boolean;
  canGoNext: boolean;
}

export function StepNavigator({
  currentStep,
  totalSteps,
  onPrev,
  onNext,
  canGoPrev,
  canGoNext,
}: StepNavigatorProps) {
  return (
    <div className={styles.container}>
      <Button variant="secondary" size="md" disabled={!canGoPrev} onClick={onPrev}>
        ← Previous
      </Button>

      <div className={styles.dots} role="group" aria-label="Step progress">
        {Array.from({ length: totalSteps }, (_, i) => (
          <span
            key={i}
            className={`${styles.dot} ${i === currentStep ? styles.dotActive : ''}`}
            role="img"
            aria-label={`Step ${i + 1} of ${totalSteps}${i === currentStep ? ' (current)' : ''}`}
          />
        ))}
      </div>

      <Button variant="primary" size="md" disabled={!canGoNext} onClick={onNext}>
        Next →
      </Button>
    </div>
  );
}
