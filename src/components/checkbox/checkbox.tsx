import clsx from 'clsx';
import {
  forwardRef,
  useEffect,
  useImperativeHandle,
  useRef,
  type ChangeEvent,
  type InputHTMLAttributes,
  type ReactNode,
} from 'react';
import { Icon } from '../icon';
import { Typography, type TypographyVariant } from '../typography';
import styles from './checkbox.module.scss';

export type CheckboxVariant = 'default' | 'intermediate';
export interface ICheckboxProps extends Omit<
  InputHTMLAttributes<HTMLInputElement>,
  'onChange' | 'type'
> {
  isError?: boolean;
  isNa?: boolean;
  label?: ReactNode;
  labelClassName?: string;
  labelVariant?: TypographyVariant;
  variant?: CheckboxVariant;
  indeterminate?: boolean;
  onChange?: (checked: boolean, event: ChangeEvent<HTMLInputElement>) => void;
}

export const Checkbox = forwardRef<HTMLInputElement, ICheckboxProps>(function Checkbox(
  {
    checked,
    defaultChecked,
    disabled,
    isError,
    isNa,
    label,
    labelClassName,
    labelVariant = 'b5',
    variant = 'default',
    indeterminate,
    className,
    onChange,
    ...input
  },
  ref
) {
  const element = useRef<HTMLInputElement>(null);
  useImperativeHandle(ref, () => element.current!);
  const mixed = indeterminate ?? (variant === 'intermediate' && !!checked);
  useEffect(() => {
    if (element.current) element.current.indeterminate = mixed;
  }, [mixed]);
  return (
    <label
      className={clsx(
        styles.container,
        styles[mixed ? 'intermediate' : variant],
        checked && styles.checked,
        disabled && styles.disabled,
        isError && styles.error,
        isNa && styles.na,
        className
      )}
    >
      <input
        {...input}
        ref={element}
        className={styles.input}
        disabled={disabled || isNa}
        type="checkbox"
        checked={checked}
        defaultChecked={defaultChecked}
        aria-invalid={isError || input['aria-invalid']}
        aria-checked={mixed ? 'mixed' : undefined}
        onChange={(event) => {
          if (disabled || isNa) return;
          if (mixed) event.currentTarget.indeterminate = true;
          onChange?.(event.currentTarget.checked, event);
        }}
      />
      <span className={styles.checkbox} aria-hidden="true">
        {isNa ? (
          <Typography className={styles.naLabel} variant="h12" component="span">
            N/A
          </Typography>
        ) : mixed || variant === 'intermediate' ? (
          <span className={styles.checkBlock} />
        ) : (
          <Icon className={styles.checkIcon} name="check_bold_24" />
        )}
      </span>
      {label && (
        <Typography
          component="span"
          variant={labelVariant}
          className={clsx(styles.label, labelClassName)}
        >
          {label}
        </Typography>
      )}
    </label>
  );
});
