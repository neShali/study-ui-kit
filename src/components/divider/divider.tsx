import clsx from 'clsx';
import { forwardRef, type HTMLAttributes } from 'react';

import { Typography } from '../typography';

import styles from './divider.module.scss';

export interface IDividerProps extends HTMLAttributes<HTMLDivElement> {
  centered?: boolean;
  className?: string;
}

export const Divider = forwardRef<HTMLDivElement, IDividerProps>(function Divider(
  { children, centered, className, ...props },
  ref
) {
  const hasChildren = children != null && children !== false;

  if (hasChildren) {
    return (
      <div
        role="separator"
        ref={ref}
        {...props}
        className={clsx(styles.divider, className, {
          [styles.centered]: centered,
        })}
        data-testid="divider-root"
      >
        <span className={styles.lineLeft} />
        <Typography variant="c2" className={styles.label}>{children}</Typography>
        <span className={styles.lineRight} />
      </div>
    );
  }

  return (
    <div
      role="separator"
      ref={ref}
      {...props}
      className={clsx(styles.dividerSingle, className)}
      data-testid="divider-root"
    >
      <span className={styles.lineFull} />
    </div>
  );
});
