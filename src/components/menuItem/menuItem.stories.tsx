import type { Meta, StoryObj } from '@storybook/react-vite';
import { MenuItem } from './menuItem';
import { MiniMenu } from '../miniMenu';
import { Button } from '../button';

export default {
  title: 'Components/MenuItem',
  component: MenuItem,
  parameters: { previewStyle: { width: '24rem', minHeight: '12rem' } },
  tags: ['autodocs'],
} satisfies Meta<typeof MenuItem>;
export const Default: StoryObj<typeof MenuItem> = {
  args: { label: 'Скопировать', iconName: 'copy_24' },
  render: (args) => (
    <MiniMenu
      align="center"
      items={[{ id: 'copy', label: 'Скопировать' }]}
      renderItem={() => <MenuItem {...args} />}
    >
      <Button variant="outline">Действия</Button>
    </MiniMenu>
  ),
};
export const LinkItem: StoryObj<typeof MenuItem> = {
  ...Default,
  args: { label: 'Перейти к разделу', href: '#section', iconName: 'export_20' },
};
