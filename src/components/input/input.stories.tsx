import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { userEvent, within } from 'storybook/test';

import { iconNames } from '../icon';
import { Input } from './input';

const selectOptions = [
  { value: 'option1', label: 'Опция номер один' },
  { value: 'option2', label: 'Вторая опция для выбора' },
  { value: 'option3', label: 'И ещё одна, третья' },
];

const meta: Meta<typeof Input> = {
  component: Input,
  title: 'Components/Input',
  tags: ['autodocs'],
  args: { options: selectOptions },
  render: (args) => {
    if (args.variant === 'phone') {
      return <Input {...args} countryCode={args.countryCode ?? '+7'} />;
    }
    return <Input {...args} />;
  },
  parameters: {
    layout: 'centered',
  },
  decorators: [
    (Story) => (
      <div style={{ width: '25rem' }}>
        <Story />
      </div>
    ),
  ],
  argTypes: {
    variant: {
      control: { type: 'radio' },
      options: ['text', 'password', 'phone', 'select', 'field', 'date', 'time', 'search'],
      description: 'Визуальный вариант и поведение поля',
      defaultValue: 'text',
      table: { defaultValue: { summary: 'text' } },
    },
    isErrorValidation: {
      control: { type: 'boolean' },
      description: 'Состояние ошибки валидации',
    },
    disabled: {
      control: { type: 'boolean' },
      description: 'Отключённое состояние',
    },
    isLoading: {
      control: { type: 'boolean' },
      description: 'Состояние загрузки (показывает спиннер там, где он поддержан)',
    },
    prefixSeparator: {
      control: { type: 'boolean' },
      description: 'Разделитель иконки-префикса и основного текста',
    },
    suffixIconName: {
      control: 'select',
      options: iconNames,
      description: 'Конечная иконка',
    },
    countryCode: {
      if: { arg: 'variant', eq: 'phone' },
      control: { type: 'text' },
      description: 'Для варианта phone: префикс к номеру',
      defaultValue: '+7',
      table: { defaultValue: { summary: '+7' } },
    },
    options: {
      if: { arg: 'variant', eq: 'select' },
      control: 'object',
    },
    heightVariant: {
      control: 'radio',
      options: ['default', 'small'],
    },
    prefixText: {
      control: { type: 'text' },
      description: 'Текстовый префикс',
    },
    prefixIconName: {
      control: 'select',
      options: iconNames,
      description: 'Начальная иконка',
    },
  },
};

export default meta;
type Story = StoryObj<typeof Input>;

export const Text: Story = {
  args: {
    variant: 'text',
    placeholder: 'Введите текст',
  },
};
export const TextWithPrefixSeparator: Story = {
  args: {
    variant: 'text',
    placeholder: 'Введите текст',
    prefixIconName: 'profile_circle_24',
    prefixSeparator: true,
  },
};

export const TextError: Story = {
  args: {
    ...Text.args,
    isErrorValidation: true,
  },
};

export const TextLoading: Story = {
  args: {
    ...Text.args,
    prefixText: '@',
    defaultValue: 'nickname',
    isLoading: true,
  },
};

export const TextLoadingSmall: Story = {
  args: {
    ...Text.args,
    prefixText: '@',
    defaultValue: 'nickname',
    heightVariant: 'small',
    isLoading: true,
  },
};

export const TextDisabled: Story = {
  args: {
    ...Text.args,
    disabled: true,
  },
};

export const Nickname: Story = {
  args: {
    placeholder: 'Придумайте никнейм',
    prefixText: '@',
  },
};

export const Password: Story = {
  args: {
    variant: 'password',
    placeholder: 'Введите пароль',
  },
};

export const PasswordVisible: Story = {
  ...Password,
  args: { ...Password.args, defaultValue: 'Учебный пароль' },
  play: async ({ canvasElement, args }) => {
    if (args.variant === 'password' && !args.disabled && !args.isLoading) {
      const reveal = within(canvasElement).queryByRole('button', { name: 'Показать пароль' });
      if (reveal) await userEvent.click(reveal);
    }
  },
};

export const PasswordError: Story = {
  args: {
    variant: 'password',
    placeholder: 'Введите пароль',
    isErrorValidation: true,
  },
};

export const Phone: Story = {
  args: {
    variant: 'phone',
    placeholder: 'Номер телефона',
    countryCode: '+7',
  },
};

export const PhoneLoading: Story = {
  args: {
    variant: 'phone',
    placeholder: 'Номер телефона',
    countryCode: '+7',
    defaultValue: '953 123-45-67',
    isLoading: true,
  },
};

export const Field: Story = {
  args: { variant: 'field', placeholder: 'Введите значение' },
};

export const DateInput: Story = {
  args: {
    variant: 'date',
  },
};

export const Time: Story = {
  args: {
    variant: 'time',
  },
};

export const WithIcons: Story = {
  args: {
    variant: 'text',
    placeholder: 'С префиксом и суффиксом',
    prefixText: '@',
    suffixIconName: 'close_24',
  },
};

export const Select: Story = {
  args: {
    variant: 'select',
    options: selectOptions,
  },
};

export const SelectError: Story = {
  args: {
    ...Select.args,
    isErrorValidation: true,
  },
};

export const SelectDisabled: Story = {
  args: {
    ...Select.args,
    disabled: true,
  },
};

export const Search: Story = {
  args: {
    variant: 'search',
  },
};

export const SearchLoading: Story = {
  args: {
    variant: 'search',
    defaultValue: 'query',
    isLoading: true,
  },
};

function AllVariantsStory() {
  const [textValue, setTextValue] = useState('');
  const [passwordValue, setPasswordValue] = useState('');
  const [phoneValue, setPhoneValue] = useState('');

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        gap: '1.25rem',
        width: '100%',
      }}
    >
      <Input
        value={textValue}
        variant="text"
        onChange={(e) => setTextValue((e.target as HTMLInputElement).value)}
        placeholder="Текст"
      />
      <Input
        value={textValue}
        variant="text"
        onChange={(e) => setTextValue((e.target as HTMLInputElement).value)}
        placeholder="Текст"
        prefixSeparator={true}
      />
      <Input variant="text" isErrorValidation placeholder="Текст (error)" />
      <Input disabled variant="text" placeholder="Текст (disabled)" />
      <Input
        value={passwordValue}
        variant="password"
        onChange={(e) => setPasswordValue((e.target as HTMLInputElement).value)}
        placeholder="Пароль"
      />
      <Input
        value={passwordValue}
        variant="password"
        isErrorValidation
        onChange={(e) => setPasswordValue((e.target as HTMLInputElement).value)}
        placeholder="Пароль (error)"
      />
      <Input
        value={phoneValue}
        variant="phone"
        countryCode="+7"
        onChange={(e) => setPhoneValue((e.target as HTMLInputElement).value)}
        placeholder="Телефон"
      />
      <Input
        variant="select"
        options={[
          { value: '1', label: 'Опция 1' },
          { value: '2', label: 'Опция 2' },
        ]}
      />
      <Input variant="text" prefixIconName={'close_16'} prefixSeparator={true} />

      <Input variant="date" />
      <Input variant="time" />

      <Input variant="search" />
    </div>
  );
}

export const AllVariants: Story = {
  render: AllVariantsStory,
  parameters: {
    controls: { disable: true },
  },
};
