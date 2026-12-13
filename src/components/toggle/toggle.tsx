import clsx from 'clsx';
import { forwardRef, type InputHTMLAttributes } from 'react';
import styles from './toggle.module.scss';

export interface IToggleProps extends Omit<
  InputHTMLAttributes<HTMLInputElement>,
  'onChange' | 'type'
> {
  onChange?: (checked: boolean) => void;
  variant?: 'v1' | 'v2';
}
export const Toggle = forwardRef<HTMLInputElement, IToggleProps>(function Toggle(
  { checked, onChange, disabled, variant = 'v1', className, ...input },
  ref
) {
  return (
    <label
      className={clsx(
        styles.toggle,
        variant === 'v2' && styles.v2,
        checked && styles.on,
        disabled && styles.disabled,
        className
      )}
    >
      <input
        {...input}
        ref={ref}
        checked={checked}
        className={styles.checkboxInput}
        data-testid="toggle-checkbox"
        disabled={disabled}
        type="checkbox"
        role="switch"
        onChange={(event) => {
          if (!disabled) onChange?.(event.currentTarget.checked);
        }}
      />
      <span className={styles.circle} />
    </label>
  );
});
