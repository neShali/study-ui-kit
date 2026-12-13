import { forwardRef, type ProgressHTMLAttributes } from 'react';
import clsx from 'clsx';
import styles from './progressBar.module.scss';

export interface ProgressBarProps extends Omit<
  ProgressHTMLAttributes<HTMLProgressElement>,
  'value' | 'max'
> {
  progress?: number;
}
export const ProgressBar = forwardRef<HTMLProgressElement, ProgressBarProps>(
  function ProgressBar({ progress, className, ...props }, ref) {
    const value =
      progress === undefined || !Number.isFinite(progress)
        ? undefined
        : Math.min(100, Math.max(0, progress));
    return (
      <progress
        aria-label="Прогресс"
        {...props}
        ref={ref}
        className={clsx(styles.progressBar, className)}
        value={value}
        max={100}
      />
    );
  }
);
