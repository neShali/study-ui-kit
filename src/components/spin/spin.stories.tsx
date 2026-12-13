import type { Meta, StoryObj } from '@storybook/react-vite';

import { Spin } from './spin';

const meta: Meta<typeof Spin> = {
  component: Spin,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  title: 'Components/Spin',
};

export default meta;
type Story = StoryObj<typeof Spin>;

export const Default: Story = {
  args: {
    size: 24,
  },
};

export const Small: Story = {
  args: {
    size: 16,
  },
};

export const Medium: Story = {
  args: {
    size: 32,
  },
};

export const Large: Story = {
  args: {
    size: 48,
  },
};

export const ExtraLarge: Story = {
  args: {
    size: 64,
  },
};
