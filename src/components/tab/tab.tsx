import { forwardRef, type ButtonHTMLAttributes, type ReactNode } from 'react';
import clsx from 'clsx';
import { Typography } from '../typography';
import { TabCounter } from './components/tabCounter';
import styles from './tab.module.scss';

export interface TabProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  label: ReactNode;
  active?: boolean;
  counter?: number;
}
export const Tab = forwardRef<HTMLButtonElement, TabProps>(function Tab(
  { label, active, counter, disabled, className, ...props },
  ref
) {
  return (
    <button
      type="button"
      role="tab"
      ref={ref}
      aria-selected={active}
      tabIndex={active ? 0 : -1}
      disabled={disabled}
      {...props}
      className={clsx(
        styles.tab,
        active && styles.active,
        disabled && styles.disabled,
        className
      )}
    >
      <Typography variant="h6" component="span">
        {label}
      </Typography>
      {counter !== undefined && <TabCounter count={counter} />}
    </button>
  );
});
