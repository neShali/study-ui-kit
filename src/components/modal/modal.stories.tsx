import type { Meta, StoryObj } from '@storybook/react-vite';
import { useArgs } from 'storybook/preview-api';
import { Modal, type ModalProps } from './modal';
import { Button } from '../button';

export default {
  title: 'Components/Modal',
  component: Modal,
  parameters: {
    layout: 'padded',
    previewStyle: { minHeight: '24rem' },
  },
  tags: ['autodocs'],
} satisfies Meta<typeof Modal>;
function Confirmation(args: ModalProps) {
  const [, updateArgs] = useArgs<ModalProps>();
  const setOpen = (open: boolean) => {
    updateArgs({ open });
    args.onOpenChange?.(open);
  };
  return (
    <Modal
      {...args}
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
  args: { open: false, title: 'Сохранить изменения?', description: 'Настройки вступят в силу сразу.' },
  render: Confirmation,
};
export const OnlyContent: StoryObj<typeof Modal> = {
  args: {
    title: 'Подробности',
    children: 'Содержимое диалога',
    trigger: <Button>Подробности</Button>,
  },
};
