import type { Meta, StoryObj } from '@storybook/react-vite';
import { Icon } from './icon';
import { IconSprite } from './iconSprite';

export default {
  title: 'Infrastructure/IconSprite',
  component: IconSprite,
  tags: ['autodocs'],
} satisfies Meta<typeof IconSprite>;
export const SharedSymbols: StoryObj<typeof IconSprite> = {
  render: () => (
    <>
      <IconSprite />
      <Icon name="sun_24" aria-label="Светлая тема" />
      <Icon name="moon_24" aria-label="Тёмная тема" />
    </>
  ),
};
