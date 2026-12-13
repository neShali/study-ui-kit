import { render, screen, fireEvent } from '@testing-library/react';
import React from 'react';

import { Button } from '../button';

import styles from '../button.module.scss';

describe('Button component', () => {
  it('renders with text', () => {
    render(<Button variant="primary">Click me</Button>);
    const buttonElement = screen.getByRole('button', { name: /click me/i });
    expect(buttonElement).toBeInTheDocument();
  });

  it('applies the passed className', () => {
    render(
      <Button className="custom-class" variant="primary">
        Click me
      </Button>
    );
    const buttonElement = screen.getByRole('button', { name: /click me/i });
    expect(buttonElement).toHaveClass('custom-class');
  });

  it('applies "primary" variant class', () => {
    render(<Button variant="primary">Primary</Button>);
    const buttonElement = screen.getByRole('button', { name: /primary/i });
    expect(buttonElement).toHaveClass('primary');
  });

  it('applies "transparent" variant class', () => {
    render(<Button variant="transparent">Transparent</Button>);
    const buttonElement = screen.getByRole('button', { name: /transparent/i });
    expect(buttonElement).toHaveClass('transparent');
  });

  it('calls onClick when clicked', () => {
    const onClick = vi.fn();
    render(
      <Button variant="primary" onClick={onClick}>
        Click me
      </Button>
    );
    const buttonElement = screen.getByRole('button', { name: /click me/i });
    fireEvent.click(buttonElement);
    expect(onClick).toHaveBeenCalledTimes(1);
  });

  it('does not call onClick when disabled', () => {
    const onClick = vi.fn();
    render(
      <Button disabled variant="primary" onClick={onClick}>
        Disabled Button
      </Button>
    );
    const buttonElement = screen.getByRole('button', {
      name: /disabled button/i,
    });
    fireEvent.click(buttonElement);
    expect(onClick).not.toHaveBeenCalled();
  });

  it('properly forwards ref', () => {
    const ref = React.createRef<HTMLButtonElement>();
    render(
      <Button ref={ref} variant="primary">
        Ref Button
      </Button>
    );
    const buttonElement = screen.getByRole('button', { name: /ref button/i });
    expect(ref.current).toBe(buttonElement);
  });

  it('renders an icon if iconName prop is provided', () => {
    render(
      <Button variant="primary" iconName="download_20">
        With Icon
      </Button>
    );
    const icon = screen.getByTestId('icon');
    expect(icon).toBeInTheDocument();
  });

  it('does not render an icon if iconName prop is not provided', () => {
    render(<Button variant="primary">Without Icon</Button>);
    const iconWrapper = screen.queryByTestId('iconInButton');
    expect(iconWrapper).not.toBeInTheDocument();
  });

  it('applies default borderRadius class based on variant', () => {
    render(<Button variant="primary">Test</Button>);
    const button = screen.getByRole('button', { name: /test/i });
    expect(button).toHaveClass(styles.radiusMedium);
  });

  it('applies custom borderRadius class when passed', () => {
    render(
      <Button variant="primary" borderRadius="small">
        Test
      </Button>
    );
    const button = screen.getByRole('button', { name: /test/i });
    expect(button).toHaveClass(styles.radiusSmall);
  });

  it('falls back to default borderRadius when invalid borderRadius is passed', () => {
    render(
      <Button variant="primary" borderRadius="round">
        Test
      </Button>
    );
    const button = screen.getByRole('button', { name: /test/i });
    expect(button).toHaveClass(styles.radiusMedium);
  });
  it('applies round borderRadius for icon-button variant', () => {
    render(<Button variant="icon-button" iconName="heart_24" />);
    const button = screen.getByRole('button');
    expect(button).toHaveClass(styles.radiusRound);
  });

  it('keeps the icon as the only flex item in a slotted link without a label', () => {
    render(
      <Button asChild iconName="heart_24">
        <a href="#favorites" aria-label="Избранное" />
      </Button>
    );
    const link = screen.getByRole('link', { name: 'Избранное' });
    expect(link.children).toHaveLength(1);
    expect(link).toContainElement(screen.getByTestId('icon'));
  });

  it('renders the badge only for icon-only buttons', () => {
    const { container, rerender } = render(
      <Button badge variant="ghost" iconName="friends_24" />
    );

    expect(container.querySelector(`.${styles.badge}`)).toBeInTheDocument();

    rerender(
      <Button badge variant="ghost" iconName="friends_24">
        Друзья
      </Button>
    );

    expect(container.querySelector(`.${styles.badge}`)).toBeNull();
  });
});
