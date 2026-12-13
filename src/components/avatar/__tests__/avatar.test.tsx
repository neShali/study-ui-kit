import { fireEvent, render, screen } from '@testing-library/react';

import { Avatar } from '../avatar';

describe('Avatar component', () => {
  it('renders badge when badge prop is true and size is md', () => {
    const { container } = render(<Avatar badge size="md" />);
    const badgeEl = container.querySelector('[class*="badge"]');
    expect(badgeEl).toBeInTheDocument();
  });

  it('renders selected badge when selected prop is true', () => {
    const { container } = render(<Avatar size="m" borderVariant={'selectedBorder'} />);
    const selectedBadgeEl = container.querySelector('[class*="selectedBadge"]');
    expect(selectedBadgeEl).toBeInTheDocument();
  });

  it('applies selected border when selected prop is true', () => {
    render(<Avatar image="/example-avatar.png" size="m" borderVariant={'selectedBorder'} />);
    const avatar = screen.getByRole('img');
    expect(avatar.className).toMatch(/selectedBorder/);
  });

  it('calls onClick when clicked', () => {
    const handleClick = vi.fn();
    render(<Avatar onClick={handleClick} />);
    fireEvent.click(screen.getByRole('button'));
    expect(handleClick).toHaveBeenCalledTimes(1);
  });

  it('renders with link when href is provided', () => {
    render(<Avatar href="/profile" />);
    const link = screen.getByRole('link');
    expect(link).toHaveAttribute('href', '/profile');
  });

  it('applies the initials background color when no image is provided', () => {
    render(<Avatar name="John Smith" />);
    const fallback = screen.getByText('JS');
    expect(fallback).toHaveClass('initialsBackground8');
  });

  it('applies fallback color class without an image or name', () => {
    render(<Avatar />);
    const fallbackIcon = screen.getByTestId('icon');
    expect(fallbackIcon.getAttribute('data-icon')).toBe('profile_circle_24');
  });
});
