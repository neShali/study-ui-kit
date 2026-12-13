import React from 'react';

import type { Meta, StoryObj } from '@storybook/react-vite';

import { Tooltip } from './tooltip';

const meta: Meta<typeof Tooltip> = {
  title: 'Components/Tooltip',
  component: Tooltip,
  parameters: { previewStyle: { minHeight: '10rem', width: '28rem' } },
  args: { content: 'Сохранить черновик' },
};
export default meta;
type Story = StoryObj<typeof Tooltip>;

export const Auto: Story = {
  args: {
    position: 'auto',
    children: <button>Hover me</button>,
  },
};

export const Top: Story = {
  args: { position: 'top', children: <button>Hover</button> },
};

export const Right: Story = {
  args: { position: 'right', children: <button>Hover</button> },
};

export const Bottom: Story = {
  args: { position: 'bottom', children: <button>Hover</button> },
};

export const Left: Story = {
  args: { position: 'left', children: <button>Hover</button> },
};

export const WithOffset: Story = {
  args: { position: 'top', offsetRem: 0.75, children: <button>Hover</button> },
};
