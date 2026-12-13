import clsx from 'clsx';
import { forwardRef, type ChangeEvent, type InputHTMLAttributes, type ReactNode } from 'react';
import styles from './radioButton.module.scss';

export type RadioButtonVariant = 'default' | 'glass' | 'outlined';
export interface IRadioButtonProps extends Omit<
  InputHTMLAttributes<HTMLInputElement>,
  'onChange' | 'type'
> {
  isError?: boolean;
  label?: ReactNode;
  labelClassName?: string;
  onChange?: (checked: boolean, event: ChangeEvent<HTMLInputElement>) => void;
  variant?: RadioButtonVariant;
}
export const RadioButton = forwardRef<HTMLInputElement, IRadioButtonProps>(function RadioButton(
  {
    checked,
    disabled,
    isError,
    onChange,
    label,
    variant = 'default',
    className,
    labelClassName,
    ...input
  },
  ref
) {
  return (
    <label
      className={clsx(
        styles.container,
        styles[variant],
        checked && styles.checked,
        disabled && styles.disabled,
        isError && styles.error,
        !label && styles.noLabel,
        className
      )}
    >
      <input
        {...input}
        ref={ref}
        checked={checked}
        className={styles.input}
        type="radio"
        disabled={disabled}
        aria-invalid={isError || input['aria-invalid']}
        onChange={(event) => {
          if (!disabled) onChange?.(event.currentTarget.checked, event);
        }}
      />
      <span className={styles.radio} aria-hidden="true" />
      {label && <span className={clsx(styles.label, labelClassName)}>{label}</span>}
    </label>
  );
});
