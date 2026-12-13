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
    previewStyle: { backgroundColor: 'var(--sui-text-secondary)' },
  },
  tags: ['autodocs'],
  title: 'Components/Button/Button Glass',
};

export default meta;
type Story = StoryObj<typeof Button>;

export const Glass: Story = {
  args: {
    iconName: 'heart_24',
    variant: 'glass',
  },
};

export const Glass_Active: Story = {
  args: {
    iconName: 'heart_24',
    isActive: true,
    variant: 'glass',
  },
};

export const Glass_Disabled: Story = {
  args: {
    disabled: true,
    iconName: 'heart_24',
    variant: 'glass',
  },
};
