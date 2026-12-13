import { render, screen } from '@testing-library/react';
import React from 'react';

import { Divider } from '../divider';

describe('Divider component', () => {
  it('renders children text', () => {
    render(<Divider>Popular</Divider>);
    expect(screen.getByText('Popular')).toBeInTheDocument();
  });

  it('renders divider root with data-testid', () => {
    render(<Divider>Test</Divider>);
    expect(screen.getByTestId('divider-root')).toBeInTheDocument();
  });

  it('renders lines with typography', () => {
    render(<Divider>Test</Divider>);
    expect(screen.getByTestId('divider-root').querySelectorAll('span').length).toBe(3);
  });

  it('applies custom className if provided', () => {
    render(<Divider className="custom-divider">Text</Divider>);
    const element = screen.getByTestId('divider-root');
    expect(element).toHaveClass('custom-divider');
  });
});
