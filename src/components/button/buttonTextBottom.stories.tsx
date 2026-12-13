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
  title: 'Components/Button/Button Text Bottom',
};

export default meta;
type Story = StoryFn<typeof Button>;

export const Text_Bottom: Story = (args: ButtonProps) => (
  <Button {...args}>Button Label</Button>
);

Text_Bottom.args = {
  variant: 'bottom-text',
};

export const Text_Bottom_Active: Story = (args: ButtonProps) => (
  <Button {...args}>Button Label</Button>
);

Text_Bottom_Active.args = {
  isActive: true,
  variant: 'bottom-text',
};

export const Text_Bottom_Disabled: Story = (args: ButtonProps) => (
  <Button {...args}>Button Label</Button>
);

Text_Bottom_Disabled.args = {
  disabled: true,
  variant: 'bottom-text',
};
