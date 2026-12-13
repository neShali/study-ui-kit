import type { Meta, StoryFn } from '@storybook/react-vite';

import { iconNames } from '../icon';
import { Button, ButtonProps } from './button';

const meta: Meta<typeof Button> = {
  argTypes: {
    iconName: {
      control: { type: 'select' },
      options: iconNames,
    },
    borderRadius: {
      control: { type: 'radio' },
      options: ['round'],
      description: 'Border radius for icon buttons',
      defaultValue: 'round',
    },
  },
  component: Button,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  title: 'Components/Button/Button Icon',
};

export default meta;
type Story = StoryFn<typeof Button>;

export const IconButton_Outline: Story = (args: ButtonProps) => (
  <Button {...args}>
    <a aria-label="Открыть пример" href="#example" />
  </Button>
);

IconButton_Outline.args = {
  iconName: 'more_24',
  variant: 'outline',
  asChild: true,
};

export const IconButton_Glass: Story = (args: ButtonProps) => (
  <Button aria-label="Действие" {...args} />
);

IconButton_Glass.parameters = {
  backgrounds: {
    default: 'lightGray',
  },
};

IconButton_Glass.args = {
  iconName: 'notification_24',
  variant: 'glass',
};

export const IconButton_Primary: Story = (args: ButtonProps) => (
  <Button aria-label="Действие" {...args} />
);

IconButton_Primary.args = {
  iconName: 'add_24',
  variant: 'primary',
};

export const IconButtonWithBadge_Outline: Story = (args: ButtonProps) => (
  <Button aria-label="Действие" {...args} />
);

IconButtonWithBadge_Outline.args = {
  iconName: 'notification_24',
  variant: 'outline',
  badge: true,
};
