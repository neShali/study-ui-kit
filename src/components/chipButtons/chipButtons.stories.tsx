import type { Meta, StoryObj } from '@storybook/react-vite';
import { ChipButtons } from './chipButtons';
export default {
  title: 'Components/ChipButtons',
  component: ChipButtons,
  tags: ['autodocs'],
} satisfies Meta<typeof ChipButtons>;
export const Filter: StoryObj<typeof ChipButtons> = {
  args: {
    'aria-label': 'Фильтр задач',
    defaultValue: 'all',
    items: [
      { label: 'Все', value: 'all' },
      { label: 'Мои', value: 'mine' },
      { label: 'Архив', value: 'archive', disabled: true },
    ],
  },
};
