import * as R from '@radix-ui/react-tooltip';
import { forwardRef, type ReactElement, type ReactNode } from 'react';
import clsx from 'clsx';
import { PortalHost } from '../internal/portalHost';
import styles from '../../styles/popup.module.scss';

export interface TooltipProps extends Omit<
  R.TooltipContentProps,
  'children' | 'content' | 'position'
> {
  children: ReactElement;
  content: ReactNode;
  position?: 'top' | 'bottom' | 'left' | 'right' | 'auto';
  offsetRem?: number;
  disabled?: boolean;
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  delayDuration?: number;
  portalContainer?: HTMLElement;
}
export const Tooltip = forwardRef<HTMLDivElement, TooltipProps>(function Tooltip(
  {
    children,
    content,
    position = 'auto',
    offsetRem,
    disabled,
    open,
    defaultOpen,
    onOpenChange,
    delayDuration = 350,
    portalContainer,
    className,
    ...props
  },
  ref
) {
  if (disabled) return children;
  return (
    <R.Provider delayDuration={delayDuration}>
      <R.Root open={open} defaultOpen={defaultOpen} onOpenChange={onOpenChange}>
        <R.Trigger asChild>{children}</R.Trigger>
        <PortalHost container={portalContainer}>
          {(target) => (
            <R.Portal container={target}>
              <R.Content
                side={position === 'auto' ? 'top' : position}
                sideOffset={
                  offsetRem === undefined
                    ? 6
                    : offsetRem *
                      parseFloat(
                        target.ownerDocument.defaultView!.getComputedStyle(
                          target.ownerDocument.documentElement
                        ).fontSize
                      )
                }
                collisionPadding={8}
                {...props}
                ref={ref}
                className={clsx(styles.tooltip, className)}
              >
                {content}
                <R.Arrow className={styles.arrow} />
              </R.Content>
            </R.Portal>
          )}
        </PortalHost>
      </R.Root>
    </R.Provider>
  );
});
