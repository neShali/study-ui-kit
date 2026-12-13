import type { Meta, StoryObj } from '@storybook/react-vite';

import { Button } from './button';
import { renderButtonStory } from './renderButtonStory';

const meta: Meta<typeof Button> = {
  component: Button,
  render: renderButtonStory,
  args: { variant: 'modal-button', children: 'Сохранить' },
  parameters: {
    layout: 'centered',
    previewStyle: { backgroundColor: '#414854' },
  },
  tags: ['autodocs'],
  title: 'Components/Button/Button Modal',
};

export default meta;
type Story = StoryObj<typeof Button>;

export const Default: Story = {};
export const Active: Story = { args: { isActive: true } };
export const Disabled: Story = { args: { disabled: true } };
