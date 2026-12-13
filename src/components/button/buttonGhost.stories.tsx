import type { Meta, StoryObj } from '@storybook/react-vite';

import { iconNames } from '../icon';
import { Button } from './button';
import { renderButtonStory } from './renderButtonStory';

const meta: Meta<typeof Button> = {
  argTypes: {
    iconName: {
      control: { type: 'select' },
      options: iconNames,
    },
    borderRadius: { control: false },
  },
  component: Button,
  render: renderButtonStory,
  args: { children: 'Button Label' },
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  title: 'Components/Button/Button Ghost',
};

export default meta;
type Story = StoryObj<typeof Button>;

export const Ghost: Story = {
  args: {
    iconName: 'heart_24',
    variant: 'ghost',
  },
};

export const Ghost_Active: Story = {
  args: {
    iconName: 'heart_24',
    isActive: true,
    variant: 'ghost',
  },
};

export const Ghost_Disabled: Story = {
  args: {
    disabled: true,
    iconName: 'heart_24',
    variant: 'ghost',
  },
};
