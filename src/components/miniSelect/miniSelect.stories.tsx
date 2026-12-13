import type { Meta, StoryObj } from '@storybook/react-vite';
import { MiniSelect } from './miniSelect';
export default {
  title: 'Components/MiniSelect',
  component: MiniSelect,
  parameters: { previewStyle: { width: '30rem', minHeight: '24rem' } },
  tags: ['autodocs'],
} satisfies Meta<typeof MiniSelect>;
export const Default: StoryObj<typeof MiniSelect> = {
  args: {
    label: 'Приоритет',
    defaultValue: 'normal',
    items: [
      { id: 'low', label: 'Низкий' },
      { id: 'normal', label: 'Обычный' },
      { id: 'high', label: 'Высокий', iconName: 'alert_warning_24' },
      { id: 'archived', label: 'Архив', disabled: true },
    ],
  },
};
