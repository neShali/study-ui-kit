import * as R from '@radix-ui/react-dialog';
import { forwardRef, useRef, type ReactElement, type ReactNode } from 'react';
import clsx from 'clsx';
import { PortalHost } from '../internal/portalHost';
import { Icon } from '../icon';
import styles from './modal.module.scss';

export interface ModalProps extends Omit<R.DialogContentProps, 'title'> {
  title: ReactNode;
  description?: ReactNode;
  trigger?: ReactElement;
  actions?: ReactNode;
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  variant?: 'plain' | 'glass' | 'fullscreen';
  closeLabel?: string;
  portalContainer?: HTMLElement;
}
export const Modal = forwardRef<HTMLDivElement, ModalProps>(function Modal(
  {
    title,
    description,
    trigger,
    actions,
    open,
    defaultOpen,
    onOpenChange,
    variant = 'plain',
    closeLabel = 'Закрыть',
    children,
    className,
    portalContainer,
    onOpenAutoFocus,
    onCloseAutoFocus,
    ...content
  },
  ref
) {
  const previous = useRef<HTMLElement | null>(null);
  return (
    <R.Root open={open} defaultOpen={defaultOpen} onOpenChange={onOpenChange}>
      {trigger && <R.Trigger asChild>{trigger}</R.Trigger>}
      <PortalHost container={portalContainer}>
        {(target) => (
          <R.Portal container={target}>
            <R.Overlay className={styles.overlay}>
              <R.Content
                {...(!description ? { 'aria-describedby': undefined } : {})}
                {...content}
                ref={ref}
                className={clsx(styles.dialog, styles[variant], className)}
                onOpenAutoFocus={(event) => {
                  previous.current = target.ownerDocument.activeElement as HTMLElement;
                  onOpenAutoFocus?.(event);
                }}
                onCloseAutoFocus={(event) => {
                  onCloseAutoFocus?.(event);
                  if (!trigger && !event.defaultPrevented && previous.current?.isConnected) {
                    event.preventDefault();
                    previous.current.focus();
                  }
                }}
              >
                <div className={styles.header}>
                  <R.Title className={styles.title}>{title}</R.Title>
                  <R.Close className={styles.close} aria-label={closeLabel}>
                    <Icon name="close_24" size={20} />
                  </R.Close>
                </div>
                {description && (
                  <R.Description className={styles.description}>{description}</R.Description>
                )}
                {children}
                {actions && <div className={styles.actions}>{actions}</div>}
              </R.Content>
            </R.Overlay>
          </R.Portal>
        )}
      </PortalHost>
    </R.Root>
  );
});
