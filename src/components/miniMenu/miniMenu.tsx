import { Fragment, forwardRef, useState, type ReactElement, type ReactNode } from 'react';
import * as Menu from '@radix-ui/react-dropdown-menu';
import * as ContextMenu from '@radix-ui/react-context-menu';
import clsx from 'clsx';
import { MenuItem, type MenuItemProps } from '../menuItem';
import { PortalHost } from '../internal/portalHost';
import type { IMiniMenuItem } from './types';
import styles from '../../styles/popup.module.scss';
export type { IMiniMenuItem } from './types';

export interface MiniMenuProps extends Omit<
  Menu.DropdownMenuContentProps,
  'children' | 'align'
> {
  children: ReactElement;
  items: readonly IMiniMenuItem[];
  headerContent?: ReactNode;
  withDivider?: boolean;
  isOpen?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  closeOnSelect?: boolean;
  triggerType?: 'click' | 'contextmenu';
  align?: 'left' | 'right' | 'center';
  paddingVariant?: MenuItemProps['paddingVariant'];
  portalContainer?: HTMLElement;
  renderItem?: (item: IMiniMenuItem) => ReactElement;
}
export const MiniMenu = forwardRef<HTMLDivElement, MiniMenuProps>(function MiniMenu(
  {
    children,
    items,
    headerContent,
    withDivider,
    isOpen,
    defaultOpen,
    onOpenChange,
    closeOnSelect = true,
    triggerType = 'click',
    align = 'right',
    paddingVariant,
    portalContainer,
    renderItem,
    className,
    ...content
  },
  ref
) {
  const [uncontrolledOpen, setOpen] = useState(defaultOpen ?? false);
  if (!items.length && !headerContent) return children;
  const isContext = triggerType === 'contextmenu';
  const Parts = isContext ? ContextMenu : Menu;
  const rows = (
    <>
      {headerContent && <Parts.Label className={styles.label}>{headerContent}</Parts.Label>}
      {items.map((item, index) => (
        <Fragment key={item.id}>
          {withDivider && index > 0 && <Parts.Separator className={styles.divider} />}
          <Parts.Item
            asChild
            disabled={item.disabled}
            onSelect={(event) => {
              if (!closeOnSelect) event.preventDefault();
              item.onClick?.();
            }}
          >
            {renderItem?.(item) ?? (
              <MenuItem
                label={item.label}
                href={item.href}
                iconName={item.iconName}
                disabled={item.disabled}
                className={item.className}
                active={item.active}
                paddingVariant={paddingVariant}
              />
            )}
          </Parts.Item>
        </Fragment>
      ))}
    </>
  );
  const surface = {
    ...content,
    collisionPadding: content.collisionPadding ?? 8,
    className: clsx(styles.surface, className),
  };
  const root = {
    open: isOpen ?? uncontrolledOpen,
    onOpenChange: (next: boolean) => {
      if (isOpen === undefined) setOpen(next);
      onOpenChange?.(next);
    },
  };
  if (isContext)
    return (
      <ContextMenu.Root {...root}>
        <ContextMenu.Trigger asChild>{children}</ContextMenu.Trigger>
        <PortalHost container={portalContainer}>
          {(target) => (
            <ContextMenu.Portal container={target}>
              <ContextMenu.Content {...surface} ref={ref}>
                {rows}
              </ContextMenu.Content>
            </ContextMenu.Portal>
          )}
        </PortalHost>
      </ContextMenu.Root>
    );
  return (
    <Menu.Root {...root}>
      <Menu.Trigger asChild>{children}</Menu.Trigger>
      <PortalHost container={portalContainer}>
        {(target) => (
          <Menu.Portal container={target}>
            <Menu.Content
              sideOffset={6}
              {...surface}
              ref={ref}
              align={align === 'right' ? 'end' : align === 'left' ? 'start' : 'center'}
            >
              {rows}
            </Menu.Content>
          </Menu.Portal>
        )}
      </PortalHost>
    </Menu.Root>
  );
});
