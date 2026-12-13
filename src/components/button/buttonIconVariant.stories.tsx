import type { Meta, StoryObj } from '@storybook/react-vite';

import { iconNames } from '../icon';
import { Button } from './button';
import { renderButtonStory } from './renderButtonStory';

const meta: Meta<typeof Button> = {
  argTypes: {
    iconName: {
      control: { type: 'select' },
      options: iconNames,
    },
    borderRadius: { control: false },
  },
  component: Button,
  render: renderButtonStory,
  args: { iconName: 'heart_24', variant: 'icon-button', 'aria-label': 'В избранное' },
  parameters: {
    layout: 'centered',
    docs: { description: { component: 'Вариант icon-button — прозрачная кнопка с иконкой. При наведении и выборе меняется цвет иконки.' } },
  },
  tags: ['autodocs'],
  title: 'Components/Button/Icon Button',
};

export default meta;
type Story = StoryObj<typeof Button>;

export const Default: Story = {};
export const Active: Story = { args: { isActive: true } };
export const Disabled: Story = { args: { disabled: true } };
