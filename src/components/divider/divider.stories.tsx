import type { Meta, StoryObj } from '@storybook/react-vite';

import { Divider } from './divider';

const meta: Meta<typeof Divider> = {
  component: Divider,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  title: 'Components/Divider',
};

export default meta;
type Story = StoryObj<typeof Divider>;

const Wrapper: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <div style={{ width: '12.5rem' }}>{children}</div>
);

export const Default: Story = {
  render: (args) => (
    <Wrapper>
      <Divider {...args} />
    </Wrapper>
  ),
  args: {
    children: 'На правах рекламы',
  },
};

export const WithoutText: Story = {
  render: () => (
    <Wrapper>
      <Divider />
    </Wrapper>
  ),
};

export const Centered: Story = {
  ...Default,
  args: { children: 'На правах рекламы', centered: true },
};
