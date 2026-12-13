import clsx from 'clsx';
import React, { useId } from 'react';

import { Icon } from '../icon';

import styles from './spin.module.scss';

export type TSpinTone = 'light' | 'dark' | 'gray';
export type TSpinVariant = 'default' | 'circle';

const SPIN_TONE_CLASS_NAMES: Record<TSpinTone, string> = {
  dark: styles.toneDark,
  gray: styles.toneGray,
  light: styles.toneLight,
};

export interface ISpinProps extends React.SVGProps<SVGSVGElement> {
  className?: string;
  size?: number;
  tone?: TSpinTone;
  variant?: TSpinVariant;
}

const getToneClassName = (tone?: TSpinTone) => (tone ? SPIN_TONE_CLASS_NAMES[tone] : undefined);

export const Spin = React.forwardRef<SVGSVGElement, ISpinProps>(function Spin(
  { size = 24, className, tone, variant = 'default', ...props },
  ref
) {
  const maskId = useId();

  if (variant === 'circle') {
    return (
      <Icon
        ref={ref}
        {...props}
        className={clsx(styles.root, styles.circle, getToneClassName(tone), className)}
        height={size}
        name="loaderCircle_24"
        width={size}
      />
    );
  }

  return (
    <svg
      ref={ref}
      aria-hidden={props['aria-label'] || props['aria-labelledby'] ? undefined : true}
      role={props['aria-label'] || props['aria-labelledby'] ? 'img' : undefined}
      {...props}
      className={clsx(styles.root, getToneClassName(tone), className)}
      height={size}
      width={size}
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
    >
      <defs>
        <mask id={maskId}>
          <path
            d="M11 6C11 6.55228 11.4477 7 12 7C12.5523 7 13 6.55228 13 6H11ZM13 3C13 2.44772 12.5523 2 12 2C11.4477 2 11 2.44772 11 3H13ZM15.5429 7.0429C15.1524 7.43342 15.1524 8.06659 15.5429 8.45711C15.9334 8.84764 16.5666 8.84764 16.9571 8.45711L15.5429 7.0429ZM19.1071 6.30711C19.4976 5.91659 19.4976 5.28342 19.1071 4.8929C18.7166 4.50238 18.0834 4.50238 17.6929 4.8929L19.1071 6.30711ZM18 11C17.4477 11 17 11.4477 17 12C17 12.5523 17.4477 13 18 13V11ZM21 13C21.5523 13 22 12.5523 22 12C22 11.4477 21.5523 11 21 11V13ZM16.9571 15.5429C16.5666 15.1524 15.9334 15.1524 15.5429 15.5429C15.1524 15.9334 15.1524 16.5666 15.5429 16.9571L16.9571 15.5429ZM17.6929 19.1071C18.0834 19.4976 18.7166 19.4976 19.1071 19.1071C19.4976 18.7166 19.4976 18.0834 19.1071 17.6929L17.6929 19.1071ZM13 18C13 17.4477 12.5523 17 12 17C11.4477 17 11 17.4477 11 18H13ZM11 21C11 21.5523 11.4477 22 12 22C12.5523 22 13 21.5523 13 21H11ZM8.45711 16.9571C8.84764 16.5666 8.84764 15.9334 8.45711 15.5429C8.06659 15.1524 7.43342 15.1524 7.0429 15.5429L8.45711 16.9571ZM4.8929 17.6929C4.50238 18.0834 4.50238 18.7166 4.8929 19.1071C5.28342 19.4976 5.91659 19.4976 6.30711 19.1071L4.8929 17.6929ZM6 13C6.55228 13 7 12.5523 7 12C7 11.4477 6.55228 11 6 11V13ZM3 11C2.44772 11 2 11.4477 2 12C2 12.5523 2.44772 13 3 13V11ZM7.0429 8.45711C7.43342 8.84764 8.06659 8.84764 8.45711 8.45711C8.84764 8.06659 8.84764 7.43342 8.45711 7.0429L7.0429 8.45711ZM6.30711 4.8929C5.91659 4.50238 5.28342 4.50238 4.8929 4.8929C4.50238 5.28342 4.50238 5.91659 4.8929 6.30711L6.30711 4.8929ZM12 6H13V3H12H11V6H12ZM16.25 7.75001L16.9571 8.45711L19.1071 6.30711L18.4 5.60001L17.6929 4.8929L15.5429 7.0429L16.25 7.75001ZM18 12V13H21V12V11H18V12ZM16.25 16.25L15.5429 16.9571L17.6929 19.1071L18.4 18.4L19.1071 17.6929L16.9571 15.5429L16.25 16.25ZM12 18H11V21H12H13V18H12ZM7.75001 16.25L7.0429 15.5429L4.8929 17.6929L5.60001 18.4L6.30711 19.1071L8.45711 16.9571L7.75001 16.25ZM6 12V11H3V12V13H6V12ZM7.75001 7.75001L8.45711 7.0429L6.30711 4.8929L5.60001 5.60001L4.8929 6.30711L7.0429 8.45711L7.75001 7.75001Z"
            fill="#fff"
          />
        </mask>
      </defs>

      <foreignObject height="24" mask={`url(#${maskId})`} width="24" x="0" y="0">
        <div className={styles.spin} />
      </foreignObject>
    </svg>
  );
});
