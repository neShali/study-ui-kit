import type { Meta, StoryFn } from '@storybook/react-vite';
import React, { useState } from 'react';

import { Tabs, TabsProps } from './tabs';

const TABS = [
  { label: 'Публикации', value: 'publications' },
  { label: 'Комментарии', value: 'comments', disabled: true },
  { label: 'Мне нравится', value: 'likes', counter: 102 },
];

const meta: Meta<typeof Tabs> = {
  component: Tabs,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  title: 'Components/Tabs',
};

export default meta;
type Story = StoryFn<typeof Tabs>;

export const Default: Story = (args: TabsProps) => {
  const [activeTab, setActiveTab] = useState(args.activeTab ?? TABS[0].value);
  return <Tabs {...args} activeTab={activeTab} items={TABS} onTabClick={setActiveTab} />;
};
Default.args = {
  items: TABS,
  activeTab: TABS[0].value,
};

Default.parameters = {
  backgrounds: {
    default: 'white',
  },
};

export const DisabledItem: Story = (args: TabsProps) => {
  const [activeTab, setActiveTab] = useState(TABS[0].value);
  return <Tabs {...args} activeTab={activeTab} items={TABS} onTabClick={setActiveTab} />;
};
DisabledItem.args = {
  items: TABS,
  activeTab: TABS[0].value,
};

DisabledItem.parameters = {
  backgrounds: {
    default: 'white',
  },
};

export const LikesActive: Story = (args: TabsProps) => {
  const [activeTab, setActiveTab] = useState(TABS[2].value);
  return <Tabs {...args} activeTab={activeTab} items={TABS} onTabClick={setActiveTab} />;
};
LikesActive.args = {
  items: TABS,
  activeTab: TABS[2].value,
};

LikesActive.parameters = {
  backgrounds: {
    default: 'white',
  },
};
