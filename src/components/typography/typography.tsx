import clsx from 'clsx';
import { Slot } from '@radix-ui/react-slot';
import { forwardRef, type ElementType, type HTMLAttributes } from 'react';
import { typographyConfig } from './typography.config';
import styles from './typography.module.scss';

const allVariants = {
  ...typographyConfig.webHeaders,
  ...typographyConfig.headers,
  ...typographyConfig.body,
  ...typographyConfig.caption,
};
export type TypographyVariant = keyof typeof allVariants;
export interface TypographyProps extends HTMLAttributes<HTMLElement> {
  component?: ElementType;
  variant: TypographyVariant;
  href?: string;
  target?: string;
  rel?: string;
  asChild?: boolean;
}

export const Typography = forwardRef<HTMLElement, TypographyProps>(function Typography(
  { variant, component, href, target, rel, asChild, className, ...props },
  ref
) {
  const token = allVariants[variant];
  if (!token) {
    console.error(`There is no such variant like ${variant}`);
    return null;
  }
  const Tag: ElementType = asChild ? Slot : href ? 'a' : (component ?? token.tag);
  const weight = 'weight' in token ? token.weight : 400;
  return (
    <Tag
      {...props}
      ref={ref}
      {...(href ? { href, target, rel } : {})}
      className={clsx(
        styles.base,
        styles['fs-' + token.size],
        styles['lh-' + token.lineHeight],
        styles['fw-' + weight],
        href && styles.link,
        props.onClick && styles.clickable,
        className
      )}
    />
  );
});
