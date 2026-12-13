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
    backgrounds: {
      default: 'lightGray',
    },
  },
  tags: ['autodocs'],
  title: 'Components/Button/Button Glass',
};

export default meta;
type Story = StoryFn<typeof Button>;

export const Glass: Story = (args: ButtonProps) => <Button {...args}>Button Label</Button>;

Glass.args = {
  iconName: 'heart_24',
  variant: 'glass',
};

export const Glass_Active: Story = (args: ButtonProps) => (
  <Button {...args}>Button Label</Button>
);

Glass_Active.args = {
  iconName: 'heart_24',
  isActive: true,
  variant: 'glass',
};

export const Glass_Disabled: Story = (args: ButtonProps) => (
  <Button {...args}>Button Label</Button>
);

Glass_Disabled.args = {
  disabled: true,
  iconName: 'heart_24',
  variant: 'glass',
};
