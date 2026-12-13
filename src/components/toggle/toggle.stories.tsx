import type { Meta, StoryObj } from '@storybook/react-vite';
import React, { useState } from 'react';

import { Toggle, IToggleProps } from './toggle';

const meta: Meta<typeof Toggle> = {
  title: 'Components/Toggle',
  component: Toggle,
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
  },
  argTypes: {
    checked: { control: 'boolean' },
    disabled: { control: 'boolean' },
    onChange: { action: 'toggled' },
  },
};

export default meta;

type Story = StoryObj<typeof Toggle>;

const InteractiveToggle = (args: IToggleProps) => {
  const [checked, setChecked] = useState<boolean>(args.checked ?? false);
  return (
    <Toggle
      {...args}
      checked={checked}
      onChange={(val) => {
        setChecked(val);
        args.onChange?.(val);
      }}
    />
  );
};

export const Default: Story = {
  render: (args) => <InteractiveToggle {...args} />,
  args: {
    checked: false,
    disabled: false,
  },
};

export const Checked: Story = {
  render: (args) => <InteractiveToggle {...args} />,
  args: {
    checked: true,
  },
};

export const Disabled: Story = {
  render: (args) => <InteractiveToggle {...args} />,
  args: {
    disabled: true,
  },
};

export const Interactive: Story = {
  render: (args) => <InteractiveToggle {...args} />,
  args: {
    checked: false,
  },
};
