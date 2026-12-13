import type { Meta, StoryObj } from '@storybook/react-vite';

import { ProgressBar } from './progressBar';

const meta: Meta<typeof ProgressBar> = {
  component: ProgressBar,
  title: 'Components/ProgressBar',
  parameters: {
    layout: 'centered',
  },
};

export default meta;
type Story = StoryObj<typeof ProgressBar>;

const Wrapper: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <div style={{ width: '43.5rem', margin: '0 auto' }}>{children}</div>
);

export const Default: Story = {
  render: (args) => (
    <Wrapper>
      <ProgressBar {...args} />
    </Wrapper>
  ),
  args: {
    progress: 75,
  },
};

export const ZeroProgress: Story = {
  render: (args) => (
    <Wrapper>
      <ProgressBar {...args} />
    </Wrapper>
  ),
  args: {
    progress: 0,
  },
};

export const FullProgress: Story = {
  render: (args) => (
    <Wrapper>
      <ProgressBar {...args} />
    </Wrapper>
  ),
  args: {
    progress: 100,
  },
};
