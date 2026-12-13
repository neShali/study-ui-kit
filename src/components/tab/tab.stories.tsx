import type { Meta, StoryObj } from '@storybook/react-vite';
import { Tab } from './tab';
import { Tabs } from '../tabs';
export default { title: 'Components/Tab', component: Tab, tags: ['autodocs'] } satisfies Meta<
  typeof Tab
>;
export const WithCounter: StoryObj<typeof Tab> = {
  args: { label: 'В работе', counter: 128 },
  render: (args) => (
    <Tabs
      items={[
        { value: 'active', label: args.label, content: 'Текущие задачи' },
        { value: 'done', label: 'Готово', content: 'Архив' },
      ]}
      renderTab={(item) => (
        <Tab
          {...args}
          label={item.label}
          counter={item.value === 'active' ? args.counter : undefined}
        />
      )}
    />
  ),
};
