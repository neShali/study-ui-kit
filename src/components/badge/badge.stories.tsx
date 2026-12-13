import type { Meta, StoryObj } from '@storybook/react-vite';
import { Badge } from './badge';
export default {
  title: 'Components/Badge',
  component: Badge,
  tags: ['autodocs'],
} satisfies Meta<typeof Badge>;
export const Status: StoryObj<typeof Badge> = {
  args: { tone: 'success', children: 'Готово', iconName: 'check_24' },
};
