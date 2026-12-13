import { cleanup, fireEvent, render, screen } from '@testing-library/react';

import { Checkbox } from '../checkbox';

vi.mock('../../icon', () => ({
  Icon: ({ name, className }: { name: string; className?: string }) => (
    <svg className={className} data-testid={`icon-${name}`} />
  ),
}));

describe('Checkbox component', () => {
  afterEach(() => cleanup());

  it('renders unchecked default checkbox without icon or label', () => {
    render(<Checkbox />);
    const input = screen.getByRole('checkbox');
    expect(input).not.toBeChecked();
    expect(input).toBeEnabled();
    expect(screen.queryByTestId('icon-check_24')).toBeNull();
    expect(screen.queryByText('N/A')).toBeNull();
    expect(screen.queryByRole('textbox')).toBeNull();
  });

  it('renders label when provided', () => {
    render(<Checkbox label="Test Label" />);
    expect(screen.getByText('Test Label')).toBeInTheDocument();
  });

  it('applies labelClassName to label', () => {
    render(<Checkbox label="Test Label" labelClassName="customLabel" />);
    expect(screen.getByText('Test Label')).toHaveClass('customLabel');
  });

  it('renders check icon when checked and variant default', () => {
    render(<Checkbox checked variant="default" />);
    expect(screen.getByTestId('icon-check_bold_24')).toBeInTheDocument();
  });

  it('renders check block when checked and variant intermediate', () => {
    const { container } = render(<Checkbox checked variant="intermediate" />);
    expect(container.querySelector('.checkBlock')).toBeInTheDocument();
  });

  it('renders N/A label when isNa is true', () => {
    render(<Checkbox isNa />);
    expect(screen.getByText('N/A')).toBeInTheDocument();
  });

  it('calls onChange when clicked if enabled', () => {
    const handleChange = vi.fn();
    render(<Checkbox onChange={handleChange} />);
    const input = screen.getByRole('checkbox');
    fireEvent.click(input);
    expect(handleChange).toHaveBeenCalledWith(true, expect.any(Object));
  });

  it('does not call onChange when unavailable', () => {
    const handleChange = vi.fn();

    // disabled
    const { unmount: unmountDisabled } = render(<Checkbox disabled onChange={handleChange} />);
    fireEvent.click(screen.getByRole('checkbox'));
    unmountDisabled();

    // N/A
    const { unmount: unmountNa } = render(<Checkbox isNa onChange={handleChange} />);
    fireEvent.click(screen.getByRole('checkbox'));
    unmountNa();

    expect(handleChange).not.toHaveBeenCalled();
  });
});
