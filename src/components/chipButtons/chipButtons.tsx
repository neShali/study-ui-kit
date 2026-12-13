import { forwardRef, type HTMLAttributes, type ReactNode, useId } from 'react';
import clsx from 'clsx';
import { Typography } from '../typography';
import styles from './chipButtons.module.scss';

export interface ChipOption {
  label: ReactNode;
  value: string | number;
  disabled?: boolean;
}
export interface ChipButtonsProps extends Omit<
  HTMLAttributes<HTMLDivElement>,
  'onChange' | 'defaultValue'
> {
  items: readonly ChipOption[];
  value?: ChipOption['value'];
  defaultValue?: ChipOption['value'];
  name?: string;
  disabled?: boolean;
  onChange?: (item: ChipOption) => void;
}
export const ChipButtons = forwardRef<HTMLDivElement, ChipButtonsProps>(function ChipButtons(
  { items, value, defaultValue, name, disabled, onChange, className, ...props },
  ref
) {
  const group = useId();
  return (
    <div {...props} ref={ref} className={clsx(styles.container, className)} role="radiogroup">
      {items.map((item) => (
        <label key={item.value} className={styles.chip}>
          <input
            type="radio"
            name={name ?? group}
            value={item.value}
            disabled={disabled || item.disabled}
            checked={value === undefined ? undefined : item.value === value}
            defaultChecked={value === undefined ? item.value === defaultValue : undefined}
            onChange={() => onChange?.(item)}
          />
          <Typography variant="b5" component="span">
            {item.label}
          </Typography>
        </label>
      ))}
    </div>
  );
});
