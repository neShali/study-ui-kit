import type { Meta, StoryObj } from '@storybook/react-vite';
import { useArgs } from 'storybook/preview-api';

import { Tabs, type TabsProps } from './tabs';

const TABS = [
  { label: 'Публикации', value: 'publications' },
  { label: 'Комментарии', value: 'comments', disabled: true },
  { label: 'Мне нравится', value: 'likes', counter: 102 },
];

const meta: Meta<typeof Tabs> = {
  component: Tabs,
  args: { items: TABS, activeTab: TABS[0].value },
  render: function Interactive(args) {
    const [, updateArgs] = useArgs<TabsProps>();
    return (
      <Tabs
        {...args}
        onTabClick={(activeTab) => {
          updateArgs({ activeTab });
          args.onTabClick?.(activeTab);
        }}
      />
    );
  },
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  title: 'Components/Tabs',
};

export default meta;
type Story = StoryObj<typeof Tabs>;

export const Default: Story = {};
export const DisabledItem: Story = {};
export const LikesActive: Story = { args: { activeTab: TABS[2].value } };
