import { forwardRef, type HTMLAttributes, type ReactNode } from 'react';
import clsx from 'clsx';
import { Typography } from '../typography';
import styles from './card.module.scss';

export interface CardProps extends Omit<HTMLAttributes<HTMLElement>, 'title'> {
  title?: ReactNode;
  headingLevel?: 2 | 3 | 4 | 5 | 6;
  description?: ReactNode;
  media?: ReactNode;
  actions?: ReactNode;
  variant?: 'outline' | 'elevated';
}
export const Card = forwardRef<HTMLElement, CardProps>(function Card(
  {
    title,
    headingLevel = 3,
    description,
    media,
    actions,
    variant = 'outline',
    children,
    className,
    ...props
  },
  ref
) {
  return (
    <article {...props} ref={ref} className={clsx(styles.card, styles[variant], className)}>
      {media && <div className={styles.media}>{media}</div>}
      <div className={styles.body}>
        {title && (
          <Typography component={`h${headingLevel}` as const} variant="h3">
            {title}
          </Typography>
        )}
        {description && (
          <Typography component="div" variant="b4" className={styles.description}>
            {description}
          </Typography>
        )}
        {children}
        {actions && <div className={styles.actions}>{actions}</div>}
      </div>
    </article>
  );
});
