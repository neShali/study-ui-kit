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
  },
  component: Button,
  render: renderButtonStory,
  args: { 'aria-label': 'Действие' },
  parameters: {
    layout: 'centered',
    docs: { description: { component: 'Кнопки без подписи. Фон и рамку задаёт выбранный variant. Доступное имя задаётся через aria-label.' } },
  },
  tags: ['autodocs'],
  title: 'Components/Button/Icon Only Examples',
};

export default meta;
type Story = StoryObj<typeof Button>;

export const IconButton_Outline: Story = {
  args: { iconName: 'more_24', variant: 'outline', asChild: true, 'aria-label': 'Открыть пример' },
};

export const IconButton_Glass: Story = {
  parameters: { previewStyle: { backgroundColor: 'var(--sui-text-secondary)' } },
  args: { iconName: 'notification_24', variant: 'glass' },
};

export const IconButton_Primary: Story = {
  args: { iconName: 'add_24', variant: 'primary' },
};

export const IconButtonWithBadge_Outline: Story = {
  args: { iconName: 'notification_24', variant: 'outline', badge: true },
};
