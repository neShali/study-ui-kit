import type { Meta, StoryObj } from '@storybook/react-vite';
import React from 'react';

import type { IMiniMenuItem } from './types';

import { Button } from '../button';
import { MiniMenu } from './miniMenu';

const meta: Meta<typeof MiniMenu> = {
  component: MiniMenu,
  parameters: {
    layout: 'centered',
  },
  decorators: (Story) => (
    <div
      style={{
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        padding: '30px 20px',
      }}
    >
      <div
        style={{
          height: '6.25rem',
          width: '100%',
        }}
      >
        <Story />
      </div>
    </div>
  ),
  tags: ['autodocs'],
  title: 'Components/MiniMenu',
};

export default meta;
type Story = StoryObj<typeof MiniMenu>;

const sampleItems: IMiniMenuItem[] = [
  {
    id: 'later',
    label: 'Смотреть позже',
    iconName: 'bookmark_16',
    onClick: () => console.log('Смотреть позже'),
  },
  {
    id: 'not_interesting',
    label: 'Неинтересно',
    iconName: 'slash_24',
    disabled: true,
    onClick: () => console.log('Неинтересно'),
  },
  {
    id: 'report',
    label: 'Пожаловаться',
    iconName: 'alert_info_24',
    onClick: () => console.log('Пожаловаться'),
  },
];

const linkItems: IMiniMenuItem[] = [
  {
    id: 'profile',
    label: 'Профиль',
    iconName: 'profile_circle_24',
    href: '#profile',
  },
  {
    id: 'friends',
    label: 'Друзья',
    iconName: 'friends_24',
    href: '#team',
  },
  {
    id: 'notifications',
    label: 'Уведомления',
    iconName: 'notification_24',
    href: '#notifications',
  },
];

export const Default: Story = {
  render: () => (
    <MiniMenu items={sampleItems}>
      <Button variant="outline" iconName="more_24">
        Открыть меню
      </Button>
    </MiniMenu>
  ),
  args: {},
};

export const WithLinks: Story = {
  render: () => (
    <MiniMenu items={linkItems} paddingVariant="medium">
      <Button variant="outline" iconName="more_24">
        Открыть меню со ссылками
      </Button>
    </MiniMenu>
  ),
  args: {},
};

export const ContextActions: Story = {
  render: () => (
    <MiniMenu triggerType="contextmenu" items={sampleItems}>
      <Button variant="outline">Контекстное меню</Button>
    </MiniMenu>
  ),
};
