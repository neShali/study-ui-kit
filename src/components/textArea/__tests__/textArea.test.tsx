import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import React from 'react';

import { TextArea } from '../textArea';

vi.mock('../../button', () => ({
  Button: ({ onClick, iconName }: { onClick?: (event: unknown) => void; iconName: string }) => (
    <button data-testid={`button-${iconName}`} type="button" onClick={onClick}>
      Button
    </button>
  ),
}));

vi.mock('../../icon', () => ({
  Icon: ({ name }: { name: string }) => <svg data-testid={`icon-${name}`} />,
}));

vi.mock('../../typography', () => ({
  Typography: ({ children, className }: { children: React.ReactNode; className?: string }) => (
    <div className={className} data-testid="typography">
      {children}
    </div>
  ),
}));

Element.prototype.getBoundingClientRect = vi.fn(() => {
  return {
    width: 100,
    height: 20,
    top: 0,
    left: 0,
    bottom: 0,
    right: 0,
    x: 0,
    y: 0,
  } as DOMRect;
});

describe('TextArea component', () => {
  afterEach(() => cleanup());

  it('renders with placeholder', () => {
    const setValue = vi.fn();
    render(<TextArea value="" onChange={setValue} placeholder="Type here" />);
    expect(screen.getByPlaceholderText('Type here')).toBeInTheDocument();
  });

  it('counts emoji as a single character', () => {
    const setValue = vi.fn();
    render(<TextArea maxLength={10} value="a😀" onChange={setValue} />);
    expect(screen.getByText('2/10')).toBeInTheDocument();
  });

  it('truncates input to maxLength graphemes', () => {
    const setValue = vi.fn();
    render(<TextArea maxLength={2} value="" onChange={setValue} placeholder="Type here" />);
    fireEvent.change(screen.getByPlaceholderText('Type here'), {
      target: { value: '😀😀😀' },
    });
    expect(setValue).toHaveBeenCalledWith('😀😀');
  });

  it('counts code points when requested by a post field', () => {
    render(<TextArea lengthUnit="codePoint" maxLength={140} value="a👨‍⚖️" />);
    expect(screen.getByText('5/140')).toBeInTheDocument();
  });

  it.each([
    [136, '👨‍⚖️'],
    [137, ''],
  ] as const)(
    'preserves complete emoji at the title limit after %s letters',
    (letters, expectedEmoji) => {
      const onChange = vi.fn();
      const prefix = 'a'.repeat(letters);
      render(
        <TextArea lengthUnit="codePoint" maxLength={140} value={prefix} onChange={onChange} />
      );
      fireEvent.change(screen.getByRole('textbox'), {
        target: { value: prefix + '👨‍⚖️' },
      });
      expect(onChange).toHaveBeenCalledWith(prefix + expectedEmoji);
    }
  );

  it('renders value and counter correctly in default variant', () => {
    const setValue = vi.fn();
    render(<TextArea maxLength={100} value="Hello" onChange={setValue} />);
    expect(screen.getByText('5/100')).toBeInTheDocument();
  });

  it('does not render counter in tags variant', () => {
    const setValue = vi.fn();
    render(<TextArea value="Hello" variant="tags" onChange={setValue} />);
    expect(screen.queryByText('5/500')).not.toBeInTheDocument();
  });

  it('calls onChange on typing', () => {
    const setValue = vi.fn();
    render(<TextArea value="" onChange={setValue} />);
    const textarea = screen.getByRole('textbox');
    fireEvent.change(textarea, { target: { value: 'New value' } });
    expect(setValue).toHaveBeenCalledWith('New value');
  });

  it('renders disabled state', () => {
    const setValue = vi.fn();
    render(<TextArea disabled value="Test" onChange={setValue} />);
    const textarea = screen.getByRole('textbox');
    expect(textarea).toBeDisabled();
  });

  it('applies error class to wrapper', () => {
    const setValue = vi.fn();
    const { container } = render(<TextArea value="" error onChange={setValue} />);
    expect(container.firstChild).toHaveClass('error');
  });

  it('applies custom className and style to wrapper', () => {
    const setValue = vi.fn();
    const { container } = render(
      <TextArea
        className="custom-class"
        style={{ minHeight: '30rem' }}
        value=""
        onChange={setValue}
      />
    );
    expect(container.firstChild).toHaveClass('custom-class');
    expect(container.firstChild).toHaveStyle('min-height: 30rem');
  });

  it('renders resize handle if resizable', () => {
    const setValue = vi.fn();
    render(<TextArea resizable value="resize" onChange={setValue} />);
    expect(screen.getByTestId('icon-chevronsDownRight_12')).toBeInTheDocument();
  });

  it('does not start resize if disabled', () => {
    const setValue = vi.fn();
    render(<TextArea disabled resizable value="resize" onChange={setValue} />);
    const resizeHandle = screen.getByTestId('icon-chevronsDownRight_12').parentElement;
    fireEvent.mouseDown(screen.getByRole('button', { name: /Высота поля/ }));
    expect(resizeHandle).toHaveClass('disabled');
  });

  it('renders chips only in tags variant', () => {
    const setValue = vi.fn();
    const chips = [
      { id: '1', label: 'Chip1' },
      { id: '2', label: 'Chip2' },
    ];

    render(<TextArea chips={chips} value="" variant="tags" onChange={setValue} />);

    expect(screen.getByText('Chip1')).toBeInTheDocument();
    expect(screen.getByText('Chip2')).toBeInTheDocument();
  });

  it('calls onRemoveChip when remove button is clicked in tags variant', () => {
    const setValue = vi.fn();
    const handleRemove = vi.fn();
    const chips = [{ id: '1', label: 'Chip1', removable: true }];

    render(
      <TextArea
        chips={chips}
        value=""
        variant="tags"
        onChange={setValue}
        onRemoveChip={handleRemove}
      />
    );

    const removeButton = screen.getByTestId('button-close_tag_20');
    fireEvent.click(removeButton);

    expect(handleRemove).toHaveBeenCalledWith('1');
  });

  it('renders left and right actions only in tags variant', () => {
    const setValue = vi.fn();
    render(
      <TextArea
        value=""
        variant="tags"
        leftAction={<div data-testid="left-action">L</div>}
        onChange={setValue}
        rightAction={<div data-testid="right-action">R</div>}
      />
    );

    expect(screen.getByTestId('left-action')).toBeInTheDocument();
    expect(screen.getByTestId('right-action')).toBeInTheDocument();
  });

  it('applies tagsVariant class when variant is comments', () => {
    const setValue = vi.fn();
    const { container } = render(
      <TextArea value="" variant="tags" onChange={setValue} rightAction={<div>R</div>} />
    );
    expect(container.firstChild).toHaveClass('tagsVariant');
  });
});
