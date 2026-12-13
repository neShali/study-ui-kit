import { render, screen } from '@testing-library/react';

import userEvent from '@testing-library/user-event';
import { Tabs } from '../tabs';

const TABS = [
  { label: 'Публикации', value: 'publications' },
  { label: 'Комментарии', value: 'comments' },
  { label: 'Мне нравится', value: 'likes' },
];

const TABS_WITH_COUNTER = [
  { label: 'Публикации', value: 'publications', counter: 5 },
  { label: 'Комментарии', value: 'comments', counter: 0 },
  { label: 'Большой счетчик', value: 'big', counter: 123 },
  { label: 'Disabled', value: 'disabled', counter: 7, disabled: true },
];

describe('Tabs component', () => {
  it('renders all tab labels', () => {
    render(<Tabs activeTab="publications" items={TABS} onTabClick={vi.fn()} />);
    for (const tab of TABS) {
      expect(screen.getByText(tab.label)).toBeInTheDocument();
    }
  });

  it('highlights the active tab', () => {
    render(<Tabs activeTab="likes" items={TABS} onTabClick={vi.fn()} />);
    const activeTab = screen.getByText('Мне нравится').closest('button');
    expect(activeTab).toHaveAttribute('aria-selected', 'true');
  });

  it('calls onTabClick when a tab is clicked', async () => {
    const handleClick = vi.fn();
    render(<Tabs activeTab="comments" items={TABS} onTabClick={handleClick} />);
    const tabButton = screen.getByText('Публикации').closest('button');
    await userEvent.click(tabButton as HTMLButtonElement);
    expect(handleClick).toHaveBeenCalledWith('publications');
  });

  it('does not call onTabClick when a tab is disabled', async () => {
    const handleClick = vi.fn();
    render(<Tabs activeTab="comments" items={TABS_WITH_COUNTER} onTabClick={handleClick} />);
    const disabledTab = screen.getByText('Disabled').closest('button');
    expect(disabledTab).toBeDisabled();
    await userEvent.click(disabledTab as HTMLButtonElement);
    expect(handleClick).not.toHaveBeenCalledWith('disabled');
  });

  it('applies custom className to the root', () => {
    render(
      <Tabs
        activeTab="comments"
        className="my-custom-class"
        items={TABS}
        onTabClick={vi.fn()}
      />
    );
    const root = screen.getByRole('tablist');
    expect(root.parentElement).toHaveClass('my-custom-class');
  });

  it('renders counter when counter > 0', () => {
    render(<Tabs activeTab="publications" items={TABS_WITH_COUNTER} onTabClick={vi.fn()} />);
    expect(screen.getByText('5')).toBeInTheDocument();
    expect(screen.getByText('7')).toBeInTheDocument();
  });

  it('does not render counter when counter is 0', () => {
    render(<Tabs activeTab="comments" items={TABS_WITH_COUNTER} onTabClick={vi.fn()} />);
    expect(screen.queryByText('0')).not.toBeInTheDocument();
  });

  it('renders "99+" for large counter', () => {
    render(<Tabs activeTab="big" items={TABS_WITH_COUNTER} onTabClick={vi.fn()} />);
    expect(screen.getByText('99+')).toBeInTheDocument();
  });
});
