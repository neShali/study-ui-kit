import React, { useEffect, useState } from 'react';

import type { Meta, StoryObj } from '@storybook/react-vite';

import { Checkbox, ICheckboxProps, CheckboxVariant } from './checkbox';

const variantOptions: CheckboxVariant[] = ['default', 'intermediate'];

const meta: Meta<typeof Checkbox> = {
  title: 'Components/Checkbox',
  component: Checkbox,
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
  },
  argTypes: {
    variant: {
      control: { type: 'radio' },
      options: variantOptions,
      description: 'Вариант визуального оформления',
      defaultValue: 'default',
      table: { defaultValue: { summary: 'default' } },
    },
    disabled: {
      control: { type: 'boolean' },
    },
    isError: {
      control: { type: 'boolean' },
    },
    isNa: {
      control: { type: 'boolean' },
    },
    label: {
      control: { type: 'text' },
      description: 'Текст рядом с чекбоксом',
    },
  },
};

export default meta;
type Story = StoryObj<typeof Checkbox>;

const ControlledTemplate = (args: ICheckboxProps) => {
  const [checked, setChecked] = useState(!!args.checked);
  useEffect(() => {
    setChecked(!!args.checked);
  }, [args.checked]);
  return <Checkbox {...args} checked={checked} onChange={(next) => setChecked(next)} />;
};

export const Default: Story = {
  render: ControlledTemplate,
  args: {
    variant: 'default',
    checked: false,
    disabled: false,
    isError: false,
    isNa: false,
    label: 'Lorem ipsum dolor sit amet',
  },
};

export const Default_Checked: Story = {
  render: ControlledTemplate,
  args: {
    ...Default.args,
    checked: true,
  },
};

export const Default_Disabled: Story = {
  render: ControlledTemplate,
  args: {
    ...Default.args,
    disabled: true,
  },
};

export const IsError: Story = {
  render: ControlledTemplate,
  args: {
    isError: true,
    checked: false,
    label: 'Error state',
  },
};

export const Intermediate: Story = {
  render: ControlledTemplate,
  args: {
    variant: 'intermediate',
    checked: true,
    label: 'Intermediate state',
  },
};

export const NA: Story = {
  render: ControlledTemplate,
  args: {
    isNa: true,
    checked: false,
    label: 'N/A state',
  },
};
