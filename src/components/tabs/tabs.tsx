import * as R from '@radix-ui/react-tabs';
import { forwardRef, type ReactElement, type ReactNode, type Ref } from 'react';
import clsx from 'clsx';
import { Tab, type TabProps } from '../tab';
import styles from './tabs.module.scss';

export interface TabItem extends Pick<TabProps, 'label' | 'counter' | 'disabled'> {
  value: string;
  content?: ReactNode;
}
export interface TabsProps extends Omit<R.TabsProps, 'children'> {
  items: readonly TabItem[];
  activeTab?: string;
  onTabClick?: (value: string) => void;
  isScrollable?: boolean;
  itemClassName?: string;
  tabsWrapperRef?: Ref<HTMLDivElement>;
  renderTab?: (item: TabItem) => ReactElement;
}
export const Tabs = forwardRef<HTMLDivElement, TabsProps>(function Tabs(
  {
    items,
    activeTab,
    onTabClick,
    value,
    defaultValue,
    onValueChange,
    isScrollable,
    itemClassName,
    tabsWrapperRef,
    renderTab,
    'aria-label': label = 'Вкладки',
    ...props
  },
  ref
) {
  return (
    <R.Root
      {...props}
      ref={ref}
      value={value ?? activeTab}
      defaultValue={defaultValue ?? items.find((item) => !item.disabled)?.value}
      onValueChange={(next) => {
        onValueChange?.(next);
        onTabClick?.(next);
      }}
    >
      <R.List
        ref={tabsWrapperRef}
        aria-label={label}
        className={clsx(styles.tabsRoot, isScrollable && styles.scrollable)}
      >
        {items.map((item) => (
          <R.Trigger key={item.value} value={item.value} disabled={item.disabled} asChild>
            {renderTab?.(item) ?? (
              <Tab label={item.label} counter={item.counter} className={itemClassName} />
            )}
          </R.Trigger>
        ))}
      </R.List>
      {items.map((item) => (
        <R.Content key={item.value} value={item.value} className={styles.panel}>
          {item.content}
        </R.Content>
      ))}
    </R.Root>
  );
});
