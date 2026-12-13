import type { Meta, StoryObj } from '@storybook/react-vite';

import { Avatar } from './avatar';

const sampleImage =
  'data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 64 64%22%3E%3Crect width=%2264%22 height=%2264%22 fill=%22%236775bf%22/%3E%3Ccircle cx=%2232%22 cy=%2224%22 r=%2211%22 fill=%22white%22/%3E%3Cellipse cx=%2232%22 cy=%2260%22 rx=%2224%22 ry=%2219%22 fill=%22white%22/%3E%3C/svg%3E';

const meta: Meta<typeof Avatar> = {
  argTypes: {
    badge: {
      if: { arg: 'size', eq: 'md' },
    },
    href: {
      if: { arg: 'onClick', truthy: false },
    },
    onClick: {
      control: {
        type: 'object',
      },
      if: { arg: 'href', truthy: false },
    },
  },
  component: Avatar,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  title: 'Components/Avatar',
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    image: sampleImage,
    size: 'md',
    badge: true,
  },
};

export const XXS: Story = {
  args: {
    image: sampleImage,
    size: 'xxs',
  },
};

export const XS: Story = {
  args: {
    image: sampleImage,
    size: 'xs',
  },
};

export const S: Story = {
  args: {
    image: sampleImage,
    size: 's',
  },
};

export const SM: Story = {
  args: {
    image: sampleImage,
    size: 'sm',
  },
};

export const M: Story = {
  args: {
    image: sampleImage,
    size: 'm',
  },
};

export const MD: Story = {
  args: {
    image: sampleImage,
    size: 'md',
    badge: true,
  },
};

export const L: Story = {
  args: {
    image: sampleImage,
    size: 'l',
  },
};

export const LG: Story = {
  args: {
    image: sampleImage,
    size: 'lg',
  },
};

export const XL: Story = {
  args: {
    image: sampleImage,
    size: 'xl',
  },
};

export const XXL: Story = {
  args: {
    image: sampleImage,
    size: 'xxl',
  },
};

export const Link: Story = {
  args: {
    href: '#profile',
    image: sampleImage,
    size: 'md',
  },
};

export const Button: Story = {
  args: {
    onClick: () => console.log('Avatar clicked!'),
    image: sampleImage,
    size: 'md',
  },
};

export const NoImage: Story = {
  args: {
    size: 'md',
  },
};

export const Initials: Story = {
  args: {
    size: 'md',
    name: 'Кирилл Макаров',
  },
};

export const Selected: Story = {
  args: {
    image: sampleImage,
    size: 'm',
    borderVariant: 'selectedBorder',
  },
};

export const SelectedWithName: Story = {
  args: {
    name: 'John Doe',
    size: 'm',
    borderVariant: 'selectedBorder',
  },
};
