import type { Meta, StoryFn } from '@storybook/react-vite';

import { iconNames } from '../icon';
import { Button, ButtonProps } from './button';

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
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  title: 'Components/Button/Button Outline',
};

export default meta;
type Story = StoryFn<typeof Button>;

export const Outline: Story = (args: ButtonProps) => <Button {...args}>Button Label</Button>;

Outline.args = {
  iconName: 'heart_24',
  variant: 'outline',
};

export const Outline_Active: Story = (args: ButtonProps) => (
  <Button {...args}>Button Label</Button>
);

Outline_Active.args = {
  iconName: 'heart_24',
  isActive: true,
  variant: 'outline',
};

export const Outline_Disabled: Story = (args: ButtonProps) => (
  <Button {...args}>Button Label</Button>
);

Outline_Disabled.args = {
  disabled: true,
  iconName: 'heart_24',
  variant: 'outline',
};
