import { forwardRef } from 'react';
import clsx from 'clsx';

import styles from './skeleton.module.scss';

type TSkeletonVariant = 'dark' | 'default';

export interface ISkeletonProps extends React.HTMLAttributes<HTMLDivElement> {
  circle?: boolean;
  className?: string;
  variant?: TSkeletonVariant;
}

const Skeleton = forwardRef<HTMLDivElement, ISkeletonProps>(function Skeleton(
  { circle, className, variant = 'default', ...props },
  ref
) {
  return (
    <div
      ref={ref}
      aria-hidden="true"
      className={clsx(styles.skeleton, className, {
        [styles.circle]: circle,
        [styles.dark]: variant === 'dark',
      })}
      {...props}
    />
  );
});

export { Skeleton };
export type { TSkeletonVariant };
