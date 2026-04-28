import React from 'react';
import styles from './Badge.module.css';

interface BadgeProps {
  text: string;
  variant?: 'default' | 'success' | 'warning' | 'info';
}

export const Badge: React.FC<BadgeProps> = ({
  text,
  variant = 'default',
}) => {
  const classes = [styles.badge, styles[variant]].join(' ');

  return <span className={classes}>{text}</span>;
};
