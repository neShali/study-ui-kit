import { forwardRef, type HTMLAttributes, type ReactNode, type Ref } from 'react';
import clsx from 'clsx';
import { Icon } from '../icon';
import { Typography, type TypographyVariant } from '../typography';
import type { IconName } from '../../icons/generated';
import styles from './menuItem.module.scss';

export interface MenuItemProps extends HTMLAttributes<HTMLElement> {
  label: ReactNode;
  href?: string;
  target?: string;
  rel?: string;
  disabled?: boolean;
  active?: boolean;
  iconName?: IconName;
  iconClassName?: string;
  labelClassName?: string;
  labelVariant?: TypographyVariant;
  paddingVariant?: 'default' | 'medium';
}
export const MenuItem = forwardRef<HTMLElement, MenuItemProps>(function MenuItem(
  {
    label,
    href,
    target,
    rel,
    disabled,
    active,
    iconName,
    iconClassName,
    labelClassName,
    labelVariant = 'b5',
    paddingVariant = 'default',
    className,
    ...rest
  },
  ref
) {
  const attrs = {
    role: 'menuitem',
    ...rest,
    className: clsx(
      styles.item,
      styles['padding_' + paddingVariant],
      active && styles.active,
      className
    ),
  };
  const content = (
    <>
      {iconName && <Icon name={iconName} className={clsx(styles.icon, iconClassName)} />}
      <Typography
        className={clsx(styles.label, labelClassName)}
        variant={labelVariant}
        component="span"
      >
        {label}
      </Typography>
    </>
  );
  if (href && !disabled)
    return (
      <a {...attrs} href={href} target={target} rel={rel} ref={ref as Ref<HTMLAnchorElement>}>
        {content}
      </a>
    );
  return (
    <button {...attrs} disabled={disabled} type="button" ref={ref as Ref<HTMLButtonElement>}>
      {content}
    </button>
  );
});
