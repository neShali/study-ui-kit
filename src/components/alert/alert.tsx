import { forwardRef, type HTMLAttributes, type ReactNode } from 'react';
import clsx from 'clsx';
import { Icon } from '../icon';
import { Typography } from '../typography';
import styles from './alert.module.scss';

const icons = {
  info: 'alert_info_24',
  success: 'tickCircle_24',
  warning: 'alert_warning_24',
  error: 'alert_error_24',
  link: 'alert_link_24',
} as const;
export interface AlertProps extends HTMLAttributes<HTMLDivElement> {
  message?: ReactNode;
  description?: ReactNode;
  variant?: keyof typeof icons;
  onClose?: () => void;
  closeLabel?: string;
}
export const Alert = forwardRef<HTMLDivElement, AlertProps>(function Alert(
  {
    variant = 'info',
    message,
    description,
    children,
    onClose,
    closeLabel = 'Закрыть',
    className,
    ...props
  },
  ref
) {
  return (
    <div
      role={variant === 'error' ? 'alert' : 'status'}
      {...props}
      ref={ref}
      className={clsx(styles.alertWrapper, styles[variant], className)}
    >
      <div className={clsx(styles.alertFlex, description && styles.withDescription)}>
        <Icon name={icons[variant]} />
        <div className={styles.content}>
          {message && (
            <Typography component="span" variant={description ? 'h10' : 'c1'}>
              {message}
            </Typography>
          )}
          {description && (
            <Typography component="p" variant="c1">
              {description}
            </Typography>
          )}
          {children}
        </div>
      </div>
      {onClose && (
        <button
          className={styles.cursorPoint}
          type="button"
          onClick={onClose}
          aria-label={closeLabel}
        >
          <Icon name="close_24" />
        </button>
      )}
    </div>
  );
});
