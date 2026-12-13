import type { Meta, StoryFn } from '@storybook/react-vite';

import { iconNames } from '../icon';
import { Button, ButtonProps } from './button';

const meta: Meta<typeof Button> = {
  argTypes: {
    iconName: {
      control: { type: 'select' },
      options: iconNames,
    },
    borderRadius: { control: false },
  },
  component: Button,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  title: 'Components/Button/Button Ghost',
};

export default meta;
type Story = StoryFn<typeof Button>;

export const Ghost: Story = (args: ButtonProps) => <Button {...args}>Button Label</Button>;

Ghost.args = {
  iconName: 'heart_24',
  variant: 'ghost',
};

export const Ghost_Active: Story = (args: ButtonProps) => (
  <Button {...args}>Button Label</Button>
);

Ghost_Active.args = {
  iconName: 'heart_24',
  isActive: true,
  variant: 'ghost',
};

export const Ghost_Disabled: Story = (args: ButtonProps) => (
  <Button {...args}>Button Label</Button>
);

Ghost_Disabled.args = {
  disabled: true,
  iconName: 'heart_24',
  variant: 'ghost',
};
