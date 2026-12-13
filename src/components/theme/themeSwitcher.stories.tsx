import type { Meta, StoryObj } from '@storybook/react-vite';
import { ThemeSwitcher } from './themeSwitcher';

const meta = {
  title: 'Components/ThemeSwitcher',
  component: ThemeSwitcher,
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
} satisfies Meta<typeof ThemeSwitcher>;

export default meta;
export const Default: StoryObj<typeof meta> = {};
