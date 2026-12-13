import * as Select from '@radix-ui/react-select';
import { forwardRef, type ReactNode } from 'react';
import clsx from 'clsx';
import { Icon } from '../icon';
import { PortalHost } from '../internal/portalHost';
import type { IMiniSelectItem } from './types';
import styles from '../../styles/popup.module.scss';

export type { IMiniSelectItem } from './types';
export interface MiniSelectProps extends Omit<Select.SelectProps, 'children'> {
  items: readonly IMiniSelectItem[];
  label: string;
  placeholder?: ReactNode;
  className?: string;
  id?: string;
  triggerProps?: Omit<Select.SelectTriggerProps, 'children'>;
  portalContainer?: HTMLElement;
  onChangeAction?: (item: IMiniSelectItem) => void;
}
export const MiniSelect = forwardRef<HTMLButtonElement, MiniSelectProps>(function MiniSelect(
  {
    items,
    label,
    placeholder,
    onChangeAction,
    onValueChange,
    className,
    id,
    triggerProps,
    portalContainer,
    ...root
  },
  ref
) {
  return (
    <Select.Root
      {...root}
      onValueChange={(value) => {
        onValueChange?.(value);
        const item = items.find((option) => option.id === value);
        if (item) onChangeAction?.(item);
      }}
    >
      <Select.Trigger
        aria-label={label}
        id={id}
        {...triggerProps}
        ref={ref}
        className={clsx(styles.trigger, triggerProps?.className, className)}
      >
        <Select.Value placeholder={placeholder ?? label} />
        <Select.Icon asChild>
          <Icon name="chevronDown_24" size={16} />
        </Select.Icon>
      </Select.Trigger>
      <PortalHost container={portalContainer}>
        {(target) => (
          <Select.Portal container={target}>
            <Select.Content
              position="popper"
              sideOffset={6}
              collisionPadding={8}
              className={styles.surface}
            >
              <Select.Viewport>
                {items.map((item) => (
                  <Select.Item
                    key={item.id}
                    value={item.id}
                    disabled={item.disabled}
                    className={styles.option}
                  >
                    {item.iconName && <Icon name={item.iconName} size={16} />}
                    <Select.ItemText>{item.label}</Select.ItemText>
                    <Select.ItemIndicator className={styles.indicator}>
                      <Icon name="check_24" size={16} />
                    </Select.ItemIndicator>
                  </Select.Item>
                ))}
              </Select.Viewport>
            </Select.Content>
          </Select.Portal>
        )}
      </PortalHost>
    </Select.Root>
  );
});
