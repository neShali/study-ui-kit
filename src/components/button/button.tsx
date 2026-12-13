'use client';
import { Root, Slottable } from '@radix-ui/react-slot';
import { IconName } from '../../icons/generated';
import clsx from 'clsx';
import * as React from 'react';

import { Icon, iconNames } from '../icon';
import { Spin, TSpinTone } from '../spin';

import styles from './button.module.scss';

export type TButtonVariants =
  | 'bottom-text'
  | 'ghost'
  | 'glass'
  | 'icon-button'
  | 'outline'
  | 'primary'
  | 'secondary'
  | 'tertiary'
  | 'text'
  | 'modal-button'
  | 'frost-glass'
  | 'transparent';

type TBorderRadius = 'small' | 'medium' | 'round' | 'noRadius';

const allowedBorderRadiusByVariant: Record<TButtonVariants, TBorderRadius[]> = {
  'icon-button': ['round'],
  glass: ['small', 'medium', 'round'],
  transparent: ['small', 'medium', 'round'],
  primary: ['small', 'medium'],
  secondary: ['small', 'medium'],
  ghost: ['small', 'medium', 'round'],
  outline: ['small', 'medium', 'round'],
  text: [],
  tertiary: ['small', 'medium'],
  'bottom-text': [],
  'modal-button': [],
  'frost-glass': [],
};

const defaultBorderRadiusByVariant: Record<TButtonVariants, TBorderRadius> = {
  'icon-button': 'round',
  glass: 'medium',
  transparent: 'medium',
  primary: 'medium',
  secondary: 'medium',
  ghost: 'medium',
  outline: 'medium',
  text: 'medium',
  tertiary: 'medium',
  'bottom-text': 'medium',
  'modal-button': 'noRadius',
  'frost-glass': 'noRadius',
};

const spinSizeByVariant: Record<TButtonVariants, number> = {
  'icon-button': 24,
  glass: 24,
  transparent: 24,
  primary: 24,
  secondary: 24,
  ghost: 24,
  outline: 24,
  text: 24,
  tertiary: 24,
  'bottom-text': 24,
  'modal-button': 24,
  'frost-glass': 16,
};

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  asChild?: boolean;
  badge?: boolean;
  badgeClassName?: string;
  badgePosition?: 'top-right' | 'bottom-right';
  borderRadius?: TBorderRadius;
  children?: React.ReactNode;
  containerClassName?: string;
  disabled?: boolean;
  fullWidth?: boolean;
  iconName?: IconName;
  isActive?: boolean;
  loading?: boolean;
  spinSize?: number;
  spinTone?: TSpinTone;
  variant?: TButtonVariants;
}

const iconNameSet = new Set(iconNames);

function getCurrentIconName(iconName?: IconName, isActive?: boolean): IconName | undefined {
  if (!iconName) return;

  if (isActive) {
    const activeName = iconName.replace(/(_\d+)?$/, '_active$1') as IconName;
    if (iconNameSet.has(activeName)) {
      return activeName;
    }
  }

  return iconName;
}

function getSafeBorderRadius(
  allowedRadius: TBorderRadius[],
  defaultRadius: TBorderRadius,
  borderRadius?: TBorderRadius
): TBorderRadius | null {
  if (borderRadius && allowedRadius.includes(borderRadius)) {
    return borderRadius;
  }
  if (allowedRadius.length > 0) {
    return allowedRadius.includes(defaultRadius) ? defaultRadius : allowedRadius[0];
  }
  return null;
}

const borderRadiusClassMap = {
  small: styles.radiusSmall,
  medium: styles.radiusMedium,
  round: styles.radiusRound,
  noRadius: styles.noRadius,
};

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      asChild,
      children,
      className,
      containerClassName,
      disabled,
      loading = false,
      iconName,
      isActive,
      variant = 'primary',
      borderRadius,
      badge,
      badgeClassName,
      badgePosition = 'top-right',
      fullWidth = false,
      spinSize,
      spinTone,
      ...props
    },
    ref
  ) => {
    const Comp = asChild ? Root : 'button';

    // вспомогательная функция для того чтобы различать передан ли children или если тег есть, но он пустой
    function isEmptyChildren(children: React.ReactNode): boolean {
      if (children === null || children === undefined) {
        return true;
      }

      if (typeof children === 'string') {
        return children.trim() === '';
      }

      if (typeof children === 'boolean') {
        return true;
      }

      if (Array.isArray(children)) {
        return children.every(isEmptyChildren);
      }

      if (React.isValidElement(children)) {
        const element = children as React.ReactElement<React.PropsWithChildren>;
        return isEmptyChildren(element.props.children);
      }

      return false;
    }

    const slottedChild =
      asChild && React.isValidElement<React.PropsWithChildren>(children) ? children : null;
    const content = slottedChild ? slottedChild.props.children : children;
    const hasLabel = !isEmptyChildren(content);
    const currentIconName = getCurrentIconName(iconName, isActive);
    const isIconOnly = !!currentIconName && !hasLabel;

    let buttonChildren = children;
    if (hasLabel && (!asChild || slottedChild)) {
      const label = <span className={styles.label}>{content}</span>;
      buttonChildren = slottedChild ? React.cloneElement(slottedChild, undefined, label) : label;
    }

    const allowedRadius = allowedBorderRadiusByVariant[variant] ?? [];

    const safeBorderRadius = getSafeBorderRadius(
      allowedRadius,
      defaultBorderRadiusByVariant[variant],
      borderRadius
    );

    const isDisabled = disabled || loading;

    const classes = clsx(
      styles.button,
      variant && styles[variant],
      isDisabled && styles.disabled,
      fullWidth && styles.fullWidth,
      isIconOnly && styles.iconButton,
      isActive && styles.active,
      badge && (isIconOnly || variant === 'icon-button') && styles.withBadge,
      safeBorderRadius && borderRadiusClassMap[safeBorderRadius],
      className
    );

    const containerClasses = clsx(
      styles.buttonContainer,
      badgePosition === 'bottom-right' && styles.badgeBottomRight,
      fullWidth && styles.fullWidthContainer,
      containerClassName
    );

    const isNativeButton = !asChild;
    const blockActivation = (event: React.SyntheticEvent) => {
      event.preventDefault();
      event.stopPropagation();
    };

    return (
      <span
        className={containerClasses}
        onClickCapture={asChild && isDisabled ? blockActivation : undefined}
        onKeyDownCapture={
          asChild && isDisabled
            ? (event) => {
                if (event.key === 'Enter' || event.key === ' ') blockActivation(event);
              }
            : undefined
        }
      >
        {badge && (isIconOnly || variant === 'icon-button') && (
          <span className={clsx(styles.badge, badgeClassName)} />
        )}
        <Comp
          ref={ref}
          className={classes}
          type={isNativeButton ? 'button' : undefined}
          {...props}
          aria-busy={loading || props['aria-busy']}
          aria-disabled={isDisabled && asChild ? true : props['aria-disabled']}
          tabIndex={asChild && isDisabled ? -1 : props.tabIndex}
          disabled={isNativeButton ? isDisabled : undefined}
        >
          {loading && <Spin size={spinSize ?? spinSizeByVariant[variant]} tone={spinTone} />}
          {!loading && currentIconName && (
            <span className={styles.icon}>
              <Icon name={currentIconName} />
            </span>
          )}
          <Slottable>{buttonChildren}</Slottable>
        </Comp>
      </span>
    );
  }
);

Button.displayName = 'Button';

export type { ButtonProps };
