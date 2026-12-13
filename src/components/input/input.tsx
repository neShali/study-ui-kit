import {
  forwardRef,
  useImperativeHandle,
  useRef,
  useState,
  type ChangeEvent,
  type InputHTMLAttributes,
  type SelectHTMLAttributes,
} from 'react';
import clsx from 'clsx';
import { Button } from '../button';
import { Icon } from '../icon';
import { Spin } from '../spin';
import type { IconName } from '../../icons/generated';
import styles from './input.module.scss';

export type TInputVariant =
  'text' | 'password' | 'phone' | 'select' | 'date' | 'time' | 'search' | 'field';
interface InputAppearance {
  heightVariant?: 'small' | 'default';
  isErrorValidation?: boolean;
  isLoading?: boolean;
  prefixIconName?: IconName;
  suffixIconName?: IconName;
  prefixText?: string;
  prefixSeparator?: boolean;
  onChange?: (event: ChangeEvent<HTMLInputElement | HTMLSelectElement>) => void;
}
type TextProps = InputAppearance &
  Omit<InputHTMLAttributes<HTMLInputElement>, 'onChange'> & {
    variant?: Exclude<TInputVariant, 'select'>;
    options?: never;
    countryCode?: string;
    onClearValue?: () => void;
  };
type SelectProps = InputAppearance &
  Omit<SelectHTMLAttributes<HTMLSelectElement>, 'onChange'> & {
    variant: 'select';
    options?: readonly { value: string | number; label: string; disabled?: boolean }[];
    countryCode?: never;
    onClearValue?: never;
  };
export type IInputProps = TextProps | SelectProps;

export const Input = forwardRef<HTMLInputElement | HTMLSelectElement, IInputProps>(
  function Input(props, ref) {
    const {
      variant = 'text',
      className,
      heightVariant,
      isErrorValidation,
      isLoading,
      prefixIconName,
      suffixIconName,
      prefixText,
      prefixSeparator,
      options = [],
      countryCode,
      onClearValue,
      onChange,
      disabled,
      ...nativeProps
    } = props;
    const node = useRef<HTMLInputElement & HTMLSelectElement>(null);
    useImperativeHandle(ref, () => node.current!);
    const [visible, setVisible] = useState(false);
    const small = heightVariant === 'small';
    const prefix = prefixText ?? (variant === 'phone' ? countryCode : undefined);
    const before =
      prefixIconName ??
      (variant === 'search' ? (small ? 'search_normal_16' : 'search_24') : undefined);
    const suffix = suffixIconName ?? (variant === 'select' ? 'chevronDown_24' : undefined);
    const common = {
      disabled,
      'aria-invalid': isErrorValidation || props['aria-invalid'],
      'aria-busy': isLoading || undefined,
    };
    let control;
    let action;
    if (props.variant === 'select') {
      const attrs = nativeProps as SelectHTMLAttributes<HTMLSelectElement>;
      control = (
        <select
          {...attrs}
          {...common}
          ref={node}
          className={clsx(styles.inputField, prefix && styles.withTextPrefix)}
          onChange={onChange}
        >
          {options.map((option) => (
            <option key={option.value} value={option.value} disabled={option.disabled}>
              {option.label}
            </option>
          ))}
        </select>
      );
    } else {
      const {
        onKeyDown,
        type,
        ...attrs
      } = nativeProps as TextProps;
      const inputType =
        variant === 'password'
          ? visible
            ? 'text'
            : 'password'
          : variant === 'phone'
            ? 'tel'
            : variant === 'field' || variant === 'text'
              ? (type ?? 'text')
              : variant;
      const clear = () => {
        onClearValue?.();
        node.current?.focus();
      };
      control = (
        <input
          {...attrs}
          {...common}
          ref={node}
          type={inputType}
          onChange={onChange}
          className={clsx(
            styles.inputField,
            before && styles.withIconPrefix,
            prefix && styles.withTextPrefix,
            (suffix || isLoading) && styles.withSuffix
          )}
          onKeyDown={(event) => {
            onKeyDown?.(event);
            if (
              !event.defaultPrevented &&
              variant === 'search' &&
              event.key === 'Escape' &&
              onClearValue
            ) {
              event.preventDefault();
              clear();
            }
          }}
        />
      );
      if (variant === 'password') {
        action = (
          <Button
            type="button"
            disabled={disabled}
            variant="icon-button"
            aria-label={visible ? 'Скрыть пароль' : 'Показать пароль'}
            aria-pressed={visible}
            iconName={visible ? 'showPassword_24' : 'hidePassword_24'}
            onClick={() => {
              setVisible(!visible);
              node.current?.focus();
            }}
          />
        );
      } else if (onClearValue && props.value && !props.readOnly && !disabled) {
        action = (
          <Button
            type="button"
            aria-label="Очистить"
            containerClassName={styles.fieldButton}
            iconName="close_16"
            variant="icon-button"
            onClick={clear}
          />
        );
      }
    }
    return (
      <div
        className={clsx(
          styles.wrapper,
          styles[variant],
          isErrorValidation && styles.error,
          disabled && styles.disabled,
          small && styles.small,
          className
        )}
        aria-busy={isLoading || undefined}
      >
        {prefix && (
          <span className={styles.textPrefix}>{prefix}</span>
        )}
        {before && (
          <span className={styles.iconPrefix}>
            <Icon name={before} />
          </span>
        )}
        {prefixSeparator && <span className={styles.separator} />}
        {control}
        {isLoading ? (
          <span className={styles.fieldLoader}>
            <Spin size={small ? 16 : 24} />
          </span>
        ) : (
          (action ??
          (suffix && (
            <span className={styles.suffix}>
              <Icon name={suffix} />
            </span>
          )))
        )}
      </div>
    );
  }
);
