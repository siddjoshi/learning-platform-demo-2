import React from 'react';
import styles from './ProgressBar.module.css';

interface ProgressBarProps {
  percent: number;
  size?: 'sm' | 'md';
  showLabel?: boolean;
}

export const ProgressBar: React.FC<ProgressBarProps> = ({
  percent,
  size = 'md',
  showLabel = false,
}) => {
  const clamped = Math.max(0, Math.min(percent, 100));
  const fillClass = [
    styles.fill,
    clamped >= 100 ? styles.fillComplete : styles.fillActive,
  ].join(' ');
  const containerClass = [styles.container, styles[size]].join(' ');

  const bar = (
    <div
      className={containerClass}
      role="progressbar"
      aria-valuenow={Math.round(clamped)}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-label={`${Math.round(clamped)}% complete`}
    >
      <div className={fillClass} style={{ width: `${clamped}%` }} />
    </div>
  );

  if (!showLabel) return bar;

  return (
    <div className={styles.wrapper}>
      {bar}
      <span className={styles.label}>{Math.round(clamped)}%</span>
    </div>
  );
};
