import * as R from '@radix-ui/react-accordion';
import { forwardRef, type ReactNode } from 'react';
import clsx from 'clsx';
import { Icon } from '../icon';
import styles from './accordion.module.scss';

export interface AccordionItem {
  value: string;
  title: ReactNode;
  content: ReactNode;
  disabled?: boolean;
}
export type AccordionProps = (
  Omit<R.AccordionSingleProps, 'children'> | Omit<R.AccordionMultipleProps, 'children'>
) & {
  items: readonly AccordionItem[];
};
export const Accordion = forwardRef<HTMLDivElement, AccordionProps>(function Accordion(
  { items, className, ...root },
  ref
) {
  return (
    <R.Root {...root} ref={ref} className={clsx(styles.root, className)}>
      {items.map((item) => (
        <R.Item
          key={item.value}
          value={item.value}
          disabled={item.disabled}
          className={styles.item}
        >
          <R.Header className={styles.header}>
            <R.Trigger className={styles.trigger}>
              {item.title}
              <Icon name="chevronDown_24" size={18} />
            </R.Trigger>
          </R.Header>
          <R.Content className={styles.content}>{item.content}</R.Content>
        </R.Item>
      ))}
    </R.Root>
  );
});
