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
      options: ['small', 'medium', 'round'],
      description: 'Border radius variant for transparent button',
      defaultValue: 'medium',
      table: {
        defaultValue: { summary: 'medium' },
      },
    },
  },
  component: Button,
  render: renderButtonStory,
  parameters: {
    layout: 'centered',
    previewStyle: { backgroundColor: '#414854' },
  },
  tags: ['autodocs'],
  title: 'Components/Button/Button Transparent',
};

export default meta;
type Story = StoryObj<typeof Button>;

const defaultArgs = {
  children: 'Button Label',
  iconName: 'heart_24' as const,
  variant: 'transparent' as const,
};

export const Transparent: Story = {
  args: defaultArgs,
};

export const Transparent_Hover: Story = {
  args: defaultArgs,
  parameters: {
    pseudo: { hover: true },
  },
};

export const Transparent_Active: Story = {
  args: defaultArgs,
  parameters: {
    pseudo: { active: true },
  },
};

export const Transparent_Disabled: Story = {
  args: {
    ...defaultArgs,
    disabled: true,
  },
};
