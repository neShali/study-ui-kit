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
    borderRadius: {
      control: {
        type: 'radio',
      },
      options: ['small', 'medium'],
      description: 'Border radius variant for glass button',
      defaultValue: 'medium',
      table: {
        defaultValue: { summary: 'medium' },
      },
    },
  },
  component: Button,
  render: renderButtonStory,
  args: { children: 'Button Label' },
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  title: 'Components/Button/Button Secondary',
};

export default meta;
type Story = StoryObj<typeof Button>;

export const Secondary: Story = {
  args: {
    iconName: 'heart_24',
    variant: 'secondary',
  },
};

export const Secondary_Active: Story = {
  args: {
    iconName: 'heart_24',
    isActive: true,
    variant: 'secondary',
  },
};

export const Secondary_Disabled: Story = {
  args: {
    disabled: true,
    iconName: 'heart_24',
    variant: 'secondary',
  },
};
