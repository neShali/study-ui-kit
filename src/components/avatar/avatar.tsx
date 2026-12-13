import * as AvatarPrimitive from '@radix-ui/react-avatar';
import { forwardRef, type HTMLAttributes, type Ref } from 'react';
import clsx from 'clsx';
import { Icon } from '../icon';
import type { IconName } from '../../icons/generated';
import { getInitialsAppearance } from '../../utils/getInitialsAppearance';
import styles from './avatar.module.scss';

export type AvatarSize = 'xxs' | 'xs' | 's' | 'sm' | 'm' | 'md' | 'l' | 'lg' | 'xl' | 'xxl';
export interface AvatarProps extends HTMLAttributes<HTMLElement> {
  name?: string;
  lastName?: string;
  image?: string;
  alt?: string;
  fallbackImageName?: IconName;
  size?: AvatarSize;
  badge?: boolean;
  borderVariant?:
    'defaultBorder' | 'glassBorder' | 'noneBorder' | 'customBorder' | 'selectedBorder';
  href?: string;
}
export const Avatar = forwardRef<HTMLElement, AvatarProps>(function Avatar(
  {
    name,
    lastName,
    image,
    alt,
    fallbackImageName = 'profile_circle_24',
    size = 'l',
    badge,
    borderVariant = 'defaultBorder',
    href,
    className,
    onClick,
    ...rest
  },
  ref
) {
  const label = alt ?? ([name, lastName].filter(Boolean).join(' ') || 'Аватар');
  const { initials, backgroundColorClass } = getInitialsAppearance(name, lastName);
  const classes = clsx(styles.root, styles[size], onClick && styles.resetButton, className);
  const content = (
    <>
      <AvatarPrimitive.Image
        src={image}
        alt={label}
        className={clsx(styles.image, styles[borderVariant])}
      />
      <AvatarPrimitive.Fallback
        role="img"
        aria-label={label}
        className={clsx(
          styles.container,
          styles[borderVariant],
          backgroundColorClass && styles[backgroundColorClass]
        )}
      >
        {initials ?? <Icon name={fallbackImageName} size="65%" />}
      </AvatarPrimitive.Fallback>
      {badge && <span aria-hidden="true" className={styles.badge} />}
      {borderVariant === 'selectedBorder' && (
        <span className={styles.selectedBadge}>
          <Icon name="check_10" />
        </span>
      )}
    </>
  );
  const attrs = { ...rest, className: classes, onClick };
  if (href)
    return (
      <AvatarPrimitive.Root asChild>
        <a {...attrs} ref={ref as Ref<HTMLAnchorElement>} href={href}>
          {content}
        </a>
      </AvatarPrimitive.Root>
    );
  if (onClick)
    return (
      <AvatarPrimitive.Root asChild>
        <button {...attrs} ref={ref as Ref<HTMLButtonElement>} type="button">
          {content}
        </button>
      </AvatarPrimitive.Root>
    );
  return (
    <AvatarPrimitive.Root {...attrs} ref={ref}>
      {content}
    </AvatarPrimitive.Root>
  );
});
