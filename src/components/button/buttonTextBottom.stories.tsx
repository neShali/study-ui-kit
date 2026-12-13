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
  title: 'Components/Button/Button Text Bottom',
};

export default meta;
type Story = StoryObj<typeof Button>;

export const Text_Bottom: Story = {
  args: {
    variant: 'bottom-text',
  },
};

export const Text_Bottom_Active: Story = {
  args: {
    isActive: true,
    variant: 'bottom-text',
  },
};

export const Text_Bottom_Disabled: Story = {
  args: {
    disabled: true,
    variant: 'bottom-text',
  },
};
