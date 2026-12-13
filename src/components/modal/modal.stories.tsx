import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { Modal, type ModalProps } from './modal';
import { Button } from '../button';

export default {
  title: 'Components/Modal',
  component: Modal,
  parameters: { docs: { story: { height: '24rem' } } },
  tags: ['autodocs'],
} satisfies Meta<typeof Modal>;
function Confirmation(args: ModalProps) {
  const [open, setOpen] = useState(false);
  return (
    <Modal
      {...args}
      open={open}
      onOpenChange={setOpen}
      trigger={<Button>Открыть диалог</Button>}
      actions={
        <>
          <Button variant="outline" onClick={() => setOpen(false)}>
            Отмена
          </Button>
          <Button onClick={() => setOpen(false)}>Подтвердить</Button>
        </>
      }
    />
  );
}
export const Primary: StoryObj<typeof Modal> = {
  args: { title: 'Сохранить изменения?', description: 'Настройки вступят в силу сразу.' },
  render: Confirmation,
};
export const OnlyContent: StoryObj<typeof Modal> = {
  args: {
    title: 'Подробности',
    children: 'Содержимое диалога',
    trigger: <Button>Подробности</Button>,
  },
};
