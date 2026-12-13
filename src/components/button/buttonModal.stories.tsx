import type { Meta, StoryFn } from '@storybook/react-vite';

import { Button, ButtonProps } from './button';

const meta: Meta<typeof Button> = {
  argTypes: {},
  component: Button,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  title: 'Components/Button/ButtonModal',
};

export default meta;
type Story = StoryFn<typeof Button>;

export const Primary: Story = (args: ButtonProps) => (
  <div style={{ backgroundColor: 'grey' }}>
    <Button {...args}>Button Label</Button>
  </div>
);

Primary.args = {
  variant: 'modal-button',
};

export const Primary_Active: Story = (args: ButtonProps) => (
  <div style={{ backgroundColor: 'grey' }}>
    <Button {...args}>Button Label</Button>
  </div>
);

Primary_Active.args = {
  isActive: true,
  variant: 'modal-button',
};

export const Primary_Disabled: Story = (args: ButtonProps) => (
  <div style={{ backgroundColor: 'grey' }}>
    <Button {...args}>Button Label</Button>
  </div>
);

Primary_Disabled.args = {
  disabled: true,
  variant: 'modal-button',
};
