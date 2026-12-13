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
  title: 'Components/Button/Button Secondary',
};

export default meta;
type Story = StoryFn<typeof Button>;

export const Secondary: Story = (args: ButtonProps) => <Button {...args}>Button Label</Button>;

Secondary.args = {
  iconName: 'heart_24',
  variant: 'secondary',
};

export const Secondary_Active: Story = (args: ButtonProps) => (
  <Button {...args}>Button Label</Button>
);

Secondary_Active.args = {
  iconName: 'heart_24',
  isActive: true,
  variant: 'secondary',
};

export const Secondary_Disabled: Story = (args: ButtonProps) => (
  <Button {...args}>Button Label</Button>
);

Secondary_Disabled.args = {
  disabled: true,
  iconName: 'heart_24',
  variant: 'secondary',
};
