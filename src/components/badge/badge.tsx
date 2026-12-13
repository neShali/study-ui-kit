import { forwardRef, type HTMLAttributes } from 'react';
import clsx from 'clsx';
import { Icon } from '../icon';
import type { IconName } from '../../icons/generated';
import styles from './badge.module.scss';

export interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  tone?: 'neutral' | 'accent' | 'success' | 'warning' | 'error';
  iconName?: IconName;
}
export const Badge = forwardRef<HTMLSpanElement, BadgeProps>(function Badge(
  { tone = 'neutral', iconName, children, className, ...props },
  ref
) {
  return (
    <span {...props} ref={ref} className={clsx(styles.badge, styles[tone], className)}>
      {iconName && <Icon name={iconName} size="1em" />}
      {children}
    </span>
  );
});
