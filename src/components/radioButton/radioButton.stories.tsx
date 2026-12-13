import React, { useEffect, useState } from 'react';

import type { Meta, StoryObj } from '@storybook/react-vite';

import { IRadioButtonProps, RadioButton } from './radioButton';

const variantOptions = ['default', 'glass', 'outlined'];

const meta: Meta<typeof RadioButton> = {
  title: 'Components/RadioButton',
  component: RadioButton,
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
  },
  argTypes: {
    variant: {
      control: { type: 'radio' },
      options: variantOptions,
      description: 'Вариант визуального оформления',
      table: { defaultValue: { summary: 'default' } },
    },
    disabled: {
      control: { type: 'boolean' },
    },
    isError: {
      control: { type: 'boolean' },
    },
    label: {
      control: { type: 'text' },
      description: 'Текст рядом с радиобаттоном',
    },
    name: {
      control: { type: 'text' },
      description: 'Группа радиокнопок (name)',
    },
    value: {
      control: { type: 'text' },
      description: 'Значение радиокнопки (value)',
    },
  },
};

export default meta;
type Story = StoryObj<typeof RadioButton>;

const ControlledTemplate = (args: IRadioButtonProps) => {
  const [checked, setChecked] = useState(!!args.checked);
  useEffect(() => {
    setChecked(!!args.checked);
  }, [args.checked]);
  return (
    <RadioButton
      {...args}
      checked={checked}
      onChange={(nextChecked) => setChecked(nextChecked)}
    />
  );
};

export const Default: Story = {
  render: ControlledTemplate,
  args: {
    variant: 'default',
    checked: false,
    disabled: false,
    isError: false,
    label: 'Выберите вариант',
    name: 'example-radio-group',
    value: 'option1',
  },
};

export const Default_Checked: Story = {
  render: ControlledTemplate,
  args: {
    ...Default.args,
    checked: true,
  },
};

export const Glass: Story = {
  render: ControlledTemplate,
  parameters: { previewStyle: { backgroundColor: 'var(--sui-text-secondary)' } },
  args: {
    ...Default.args,
    variant: 'glass',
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
    label: 'Ошибка выбора',
  },
};

export const Outlined: Story = {
  render: ControlledTemplate,
  args: {
    ...Default.args,
    variant: 'outlined',
    label: 'Мужской',
  },
};

export const Outlined_Checked: Story = {
  render: ControlledTemplate,
  args: {
    ...Outlined.args,
    checked: true,
  },
};

export const Outlined_Disabled: Story = {
  render: ControlledTemplate,
  args: {
    ...Outlined.args,
    disabled: true,
  },
};
