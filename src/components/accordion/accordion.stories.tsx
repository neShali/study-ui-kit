import type { Meta, StoryObj } from '@storybook/react-vite';
import { Accordion } from './accordion';
export default {
  title: 'Components/Accordion',
  component: Accordion,
  parameters: {
    previewStyle: { width: '32rem', minHeight: '19rem', alignItems: 'flex-start' },
  },
  tags: ['autodocs'],
} satisfies Meta<typeof Accordion>;
const items = [
  {
    value: 'team',
    title: 'Как пригласить коллегу?',
    content: 'Откройте настройки команды и скопируйте ссылку.',
  },
  {
    value: 'pause',
    title: 'Можно ли поставить работу на паузу?',
    content: 'Да, вы можете вернуться к работе в удобное время.',
  },
];
export const Single: StoryObj<typeof Accordion> = {
  args: { items, type: 'single', collapsible: true },
};
export const Multiple: StoryObj<typeof Accordion> = {
  args: { items, type: 'multiple', defaultValue: ['team'] },
};
