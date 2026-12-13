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
  title: 'Components/Button/Button Text',
};

export default meta;
type Story = StoryFn<typeof Button>;

export const Text: Story = (args: ButtonProps) => <Button {...args}>Button Label</Button>;

Text.args = {
  iconName: 'heart_24',
  variant: 'text',
};

export const Text_Active: Story = (args: ButtonProps) => (
  <Button {...args}>Button Label</Button>
);

Text_Active.args = {
  iconName: 'heart_24',
  isActive: true,
  variant: 'text',
};

export const Text_Disabled: Story = (args: ButtonProps) => (
  <Button {...args}>Button Label</Button>
);

Text_Disabled.args = {
  disabled: true,
  iconName: 'heart_24',
  variant: 'text',
};
