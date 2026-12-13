import { render, screen, fireEvent, cleanup } from '@testing-library/react';
import React from 'react';

import { RadioButton } from '../radioButton';

describe('RadioButton component', () => {
  afterEach(() => cleanup());

  it('renders unchecked radio button without label', () => {
    render(<RadioButton />);
    const input = screen.getByRole('radio');
    expect(input).not.toBeChecked();
    expect(input).toBeEnabled();
    expect(screen.queryByText('Test Label')).toBeNull();
  });

  it('renders checked radio button', () => {
    render(<RadioButton checked />);
    const input = screen.getByRole('radio');
    expect(input).toBeChecked();
  });

  it('renders label when provided', () => {
    render(<RadioButton label="Test Label" />);
    expect(screen.getByText('Test Label')).toBeInTheDocument();
  });

  it('applies "disabled" class and disables input when disabled', () => {
    render(<RadioButton disabled />);
    const input = screen.getByRole('radio');
    expect(input).toBeDisabled();
    expect(input.parentElement).toHaveClass('disabled');
  });

  it('applies "error" class when isError', () => {
    render(<RadioButton isError />);
    const input = screen.getByRole('radio');
    expect(input.parentElement).toHaveClass('error');
  });

  it('applies custom className if provided', () => {
    render(<RadioButton className="custom-class" />);
    expect(screen.getByRole('radio').parentElement).toHaveClass('custom-class');
  });

  it('applies correct variant class', () => {
    render(<RadioButton variant="default" />);
    expect(screen.getByRole('radio').parentElement).toHaveClass('default');
  });

  it('applies "outlined" variant class', () => {
    render(<RadioButton variant="outlined" />);
    expect(screen.getByRole('radio').parentElement).toHaveClass('outlined');
  });

  it('calls onChange when clicked and not disabled/error', () => {
    const handleChange = vi.fn();
    render(<RadioButton onChange={handleChange} />);
    const input = screen.getByRole('radio');
    fireEvent.click(input);
    expect(handleChange).toHaveBeenCalledWith(true, expect.any(Object));
  });

  it('does not call onChange when disabled', () => {
    const handleChange = vi.fn();
    render(<RadioButton disabled onChange={handleChange} />);
    const input = screen.getByRole('radio');
    fireEvent.click(input);
    expect(handleChange).not.toHaveBeenCalled();
  });

  it('allows correcting a validation error', () => {
    const handleChange = vi.fn();
    render(<RadioButton isError onChange={handleChange} />);
    const input = screen.getByRole('radio');
    fireEvent.click(input);
    expect(handleChange).toHaveBeenCalled();
  });

  it('passes name and value props to input', () => {
    render(<RadioButton name="testName" value="testValue" />);
    const input = screen.getByRole('radio');
    expect(input).toHaveAttribute('name', 'testName');
    expect(input).toHaveAttribute('value', 'testValue');
  });

  it('passes id prop to input', () => {
    render(<RadioButton id="gender-male" />);
    const input = screen.getByRole('radio');
    expect(input).toHaveAttribute('id', 'gender-male');
  });

  it('applies custom label className when provided', () => {
    render(<RadioButton label="Test Label" labelClassName="label-custom" />);
    expect(screen.getByText('Test Label')).toHaveClass('label-custom');
  });
});
