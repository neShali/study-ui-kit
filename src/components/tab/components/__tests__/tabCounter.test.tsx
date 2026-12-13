import { render, screen } from '@testing-library/react';

import { TabCounter } from '../tabCounter';

describe('TabCounter', () => {
  it('renders count if > 0', () => {
    render(<TabCounter count={5} />);
    expect(screen.getByText('5')).toBeInTheDocument();
  });

  it('renders "99+" if count > 99', () => {
    render(<TabCounter count={120} />);
    expect(screen.getByText('99+')).toBeInTheDocument();
  });

  it('does not render if count is 0', () => {
    render(<TabCounter count={0} />);
    expect(screen.queryByText('0')).not.toBeInTheDocument();
  });

  it('does not render if count is negative', () => {
    render(<TabCounter count={-3} />);
    expect(screen.queryByText('-3')).not.toBeInTheDocument();
  });
});
