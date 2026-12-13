import { useArgs } from 'storybook/preview-api';

import type { Meta, StoryObj } from '@storybook/react-vite';

import { Button } from '../button';
import { TextArea, ITextArea } from './textArea';

const meta: Meta<typeof TextArea> = {
  component: TextArea,
  title: 'Components/TextArea',
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
  decorators: [
    (Story) => (
      <div style={{ width: '25rem' }}>
        <Story />
      </div>
    ),
  ],
};

export default meta;

type Story = StoryObj<typeof TextArea>;

const Template = (args: ITextArea) => {
  const [, updateArgs] = useArgs<ITextArea>();
  return (
    <TextArea
      {...args}
      value={args.value ?? args.defaultValue ?? ''}
      onChange={(value) => {
        updateArgs({ value });
        args.onChange?.(value);
      }}
    />
  );
};

const TagsTemplate = (args: ITextArea) => {
  const [, updateArgs] = useArgs<ITextArea>();
  const { value = '', chips = [] } = args;

  const contentText = value.trim();
  const isErrorValidation = contentText.length === 0;

  const handleRemoveChip = (id: string) => {
    updateArgs({ chips: chips.filter((chip) => chip.id !== id) });
    args.onRemoveChip?.(id);
  };

  const emojiButton = (
    <Button
      aria-label="insert emoji"
      style={{ color: 'var(--sui-text-secondary)' }}
      type="button"
      variant="text"
      iconName="add_24"
      onMouseDown={(event) => event.preventDefault()}
    />
  );

  const sendButton = (
    <Button
      style={{
        color: isErrorValidation
          ? 'var(--sui-text-disabled)'
          : 'var(--sui-brand-primary-default)',
        cursor: isErrorValidation ? 'default' : 'pointer',
      }}
      disabled={isErrorValidation}
      aria-label="Подтвердить"
      type="submit"
      variant="text"
      iconName="check_24"
    />
  );

  return (
    <TextArea
      {...args}
      chips={chips}
      value={value}
      leftAction={emojiButton}
      onChange={(next) => {
        updateArgs({ value: next });
        args.onChange?.(next);
      }}
      onRemoveChip={handleRemoveChip}
      rightAction={sendButton}
    />
  );
};

export const Default: Story = {
  render: Template,
  args: {
    placeholder: 'Введите текст...',
  },
};

export const WithInitialText: Story = {
  render: Template,
  args: {
    value: 'Пример текста',
    placeholder: 'Введите текст...',
  },
};

export const TagsWithChips: Story = {
  render: TagsTemplate,
  args: {
    variant: 'tags',
    placeholder: 'Ваш ответ',
    chips: [{ id: '1', label: 'Дизайн', removable: true }],
  },
};

export const TagsWithoutChips: Story = {
  render: TagsTemplate,
  args: {
    variant: 'tags',
    placeholder: 'Комментировать',
  },
};

export const ErrorState: Story = {
  render: Template,
  args: {
    value: 'Ошибка!',
    error: true,
  },
};

export const Disabled: Story = {
  render: Template,
  args: {
    value: 'Нельзя редактировать',
    disabled: true,
  },
};

export const Resizable: Story = {
  render: Template,
  args: {
    resizable: true,
    placeholder: 'Текст с возможностью ресайза',
    maxHeight: 240,
  },
};

export const WithMinMaxHeight: Story = {
  render: Template,
  args: {
    placeholder: 'minHeight/maxHeight через пропы',
    minHeight: 120,
    maxHeight: 240,
  },
};

export const WithCustomClassAndStyle: Story = {
  render: Template,
  args: {
    placeholder: 'Wrapper style + props height',
    className: 'custom-class',
    style: { borderStyle: 'dashed' },
    minHeight: 120,
    maxHeight: 240,
  },
};
