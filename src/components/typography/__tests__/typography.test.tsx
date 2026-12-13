import { render, screen } from '@testing-library/react';

import { Typography, type TypographyProps, type TypographyVariant } from '../typography';
import { typographyConfig } from '../typography.config';

const allVariants = {
  ...typographyConfig.webHeaders,
  ...typographyConfig.headers,
  ...typographyConfig.body,
  ...typographyConfig.caption,
};

describe('Typography component', () => {
  let variant: TypographyVariant;

  beforeAll(() => {
    variant = Object.keys(typographyConfig.body)[0] as TypographyVariant;
  });

  it('renders children correctly', () => {
    render(<Typography variant={variant}>Some text</Typography>);
    expect(screen.getByText('Some text')).toBeInTheDocument();
  });

  it('renders the correct tag with appropriate styles', () => {
    const token = allVariants[variant] as {
      lineHeight: number;
      size: number;
      tag: string;
      weight?: number;
    };

    const { size, lineHeight, tag: Tag, weight = 400 } = token;

    render(<Typography variant={variant}>Test Text</Typography>);

    const element = screen.getByText('Test Text');
    expect(element.tagName.toLowerCase()).toBe(Tag);
    expect(element).toHaveClass(`fs-${size}`);
    expect(element).toHaveClass(`lh-${lineHeight}`);
    expect(element).toHaveClass(`fw-${weight}`);
  });

  it('applies custom className', () => {
    render(
      <Typography className="custom-class" variant={variant}>
        Test Class
      </Typography>
    );
    const element = screen.getByText('Test Class');
    expect(element).toHaveClass('custom-class');
  });

  it('renders null and logs error for unknown variant', () => {
    const invalidVariant = 'unknown';
    expectTypeOf<typeof invalidVariant>().not.toExtend<TypographyProps['variant']>();

    const consoleSpy = vi.spyOn(console, 'error').mockImplementation(vi.fn());
    const { container } = render(
      <Typography variant={invalidVariant as TypographyVariant}>Invalid</Typography>
    );
    expect(container.firstChild).toBeNull();
    expect(consoleSpy).toHaveBeenCalledWith(
      expect.stringContaining('There is no such variant like unknown')
    );
    consoleSpy.mockRestore();
  });
});
