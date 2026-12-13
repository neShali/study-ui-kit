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
  title: 'Components/Button/Button Tertiary',
};

export default meta;
type Story = StoryObj<typeof Button>;

export const Tertiary: Story = {
  args: {
    iconName: 'heart_24',
    variant: 'tertiary',
  },
};

export const Tertiary_Active: Story = {
  args: {
    iconName: 'heart_24',
    isActive: true,
    variant: 'tertiary',
  },
};

export const Tertiary_Disabled: Story = {
  args: {
    disabled: true,
    iconName: 'heart_24',
    variant: 'tertiary',
  },
};
