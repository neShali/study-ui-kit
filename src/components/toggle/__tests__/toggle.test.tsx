import { render, screen, fireEvent, cleanup } from '@testing-library/react';

import { Toggle } from '../toggle';

describe('Toggle component', () => {
  afterEach(() => cleanup());

  it('renders with default props (unchecked and enabled)', () => {
    render(<Toggle />);
    const toggle = screen.getByRole('switch');
    const toggleLabel = screen.getByRole('switch').closest('label');

    expect(toggle).toBeInTheDocument();
    expect(toggleLabel).not.toHaveClass('on');
    expect(toggleLabel).not.toHaveClass('disabled');
  });

  it('renders as checked when "checked" prop is true', () => {
    render(<Toggle checked />);
    const toggleLabel = screen.getByRole('switch').closest('label');
    expect(toggleLabel).toHaveClass('on');
  });

  it('renders as disabled when "disabled" prop is true', () => {
    render(<Toggle disabled />);
    const toggleLabel = screen.getByRole('switch').closest('label');
    expect(toggleLabel).toHaveClass('disabled');
  });

  it('calls onChange with correct value when clicked (enabled)', () => {
    const handleChange = vi.fn();
    render(<Toggle checked={false} onChange={handleChange} />);
    const toggle = screen.getByRole('switch');
    fireEvent.click(toggle);
    expect(handleChange).toHaveBeenCalledWith(true);
  });

  it('does not call onChange when disabled', () => {
    const handleChange = vi.fn();
    render(<Toggle disabled checked={false} onChange={handleChange} />);
    const toggle = screen.getByRole('switch');
    fireEvent.click(toggle);
    expect(handleChange).not.toHaveBeenCalled();
  });
});
