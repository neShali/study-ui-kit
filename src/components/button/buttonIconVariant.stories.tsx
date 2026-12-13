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
  title: 'Components/Button/Button Icon Variant',
};

export default meta;
type Story = StoryFn<typeof Button>;

export const IconButtonVariant: Story = (args: ButtonProps) => (
  <Button aria-label="Действие" {...args} />
);

IconButtonVariant.args = {
  iconName: 'heart_24',
  variant: 'icon-button',
};

export const IconButtonVariant_Active: Story = (args: ButtonProps) => (
  <Button aria-label="Действие" {...args} />
);

IconButtonVariant_Active.args = {
  iconName: 'heart_24',
  isActive: true,
  variant: 'icon-button',
};

export const IconButtonVariant_Disabled: Story = (args: ButtonProps) => (
  <Button aria-label="Действие" {...args} />
);

IconButtonVariant_Disabled.args = {
  disabled: true,
  iconName: 'heart_24',
  variant: 'icon-button',
};
