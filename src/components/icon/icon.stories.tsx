import type { Meta, StoryObj } from '@storybook/react-vite';
import { Icon, iconNames } from './index';

export default {
  title: 'Components/Icon',
  component: Icon,
  tags: ['autodocs'],
  argTypes: {
    name: { control: 'select', options: iconNames },
    size: { control: { type: 'number', min: 8, max: 96 } },
  },
  args: { name: 'calendar_20', size: 24, 'aria-label': 'Календарь' },
} satisfies Meta<typeof Icon>;
export const Default: StoryObj<typeof Icon> = {};
