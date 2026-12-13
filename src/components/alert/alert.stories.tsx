import type { Meta, StoryObj } from '@storybook/react-vite';
import { fn } from 'storybook/test';
import { Alert } from './alert';
export default {
  title: 'Components/Alert',
  component: Alert,
  tags: ['autodocs'],
} satisfies Meta<typeof Alert>;
export const Success: StoryObj<typeof Alert> = {
  args: { message: 'Изменения сохранены', variant: 'success', onClose: fn() },
};
export const Error: StoryObj<typeof Alert> = {
  args: {
    message: 'Проверьте адрес',
    description: 'В адресе должен быть символ @.',
    variant: 'error',
  },
};
