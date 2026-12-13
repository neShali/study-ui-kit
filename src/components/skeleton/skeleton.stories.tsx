import type { Meta, StoryObj } from '@storybook/react-vite';
import { Skeleton } from './skeleton';
export default {
  title: 'Components/Skeleton',
  component: Skeleton,
  tags: ['autodocs'],
} satisfies Meta<typeof Skeleton>;
export const Line: StoryObj<typeof Skeleton> = {
  args: { style: { width: '12rem', height: '1rem' } },
};
export const Circle: StoryObj<typeof Skeleton> = {
  args: { circle: true, style: { width: '3rem', height: '3rem' } },
};
