import type { Meta, StoryObj } from '@storybook/react-vite';
import { Card } from './card';
import { Button } from '../button';
import { Badge } from '../badge';
export default { title: 'Components/Card', component: Card, tags: ['autodocs'] } satisfies Meta<
  typeof Card
>;
export const WithActions: StoryObj<typeof Card> = {
  args: {
    title: 'Командная доска',
    description: 'Общее пространство для задач и решений.',
    children: <Badge tone="accent">Команда</Badge>,
    actions: (
      <Button variant="outline" asChild>
        <a href="#details">Подробнее</a>
      </Button>
    ),
  },
};
