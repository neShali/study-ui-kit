import { composeStories } from '@storybook/react-vite';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import * as stories from '../input.stories';

const { Text } = composeStories(stories);

it('can switch the Docs example to every variant and select an option', async () => {
  const user = userEvent.setup();
  const { rerender } = render(<Text aria-label="Поле" />);
  const variants = {
    password: 'password', phone: 'tel', select: 'select', field: 'text',
    date: 'date', time: 'time', search: 'search', text: 'text',
  } as const;
  for (const variant of Object.keys(variants) as (keyof typeof variants)[]) {
    rerender(<Text aria-label="Поле" variant={variant} />);
    const control = screen.getByLabelText('Поле');
    if (variant === 'select') {
      await user.selectOptions(control, 'option2');
      expect(control).toHaveValue('option2');
    } else {
      expect(control).toHaveAttribute('type', variants[variant]);
    }
  }
});
