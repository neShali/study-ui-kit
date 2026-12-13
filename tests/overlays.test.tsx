import { render, screen, waitFor, within, fireEvent } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Modal, Button, MiniMenu, MiniSelect, Tooltip, Tabs, Accordion } from '../src';

it('keeps a dialog in its nearest theme, traps focus and returns it on Escape', async () => {
  const user = userEvent.setup();
  render(
    <div data-study-theme="light">
      <section data-study-theme="dark">
        <Modal title="Настройки" description="Параметры" trigger={<Button>Открыть</Button>}>
          <input aria-label="Имя" />
        </Modal>
      </section>
    </div>
  );
  const trigger = screen.getByRole('button', { name: 'Открыть' });
  await user.click(trigger);
  const dialog = await screen.findByRole('dialog', { name: 'Настройки' });
  expect(dialog.closest('[data-study-theme]')).toHaveAttribute('data-study-theme', 'dark');
  expect(dialog).toHaveAccessibleDescription('Параметры');
  await user.tab();
  await user.tab();
  expect(dialog.contains(document.activeElement)).toBe(true);
  await user.keyboard('{Escape}');
  await waitFor(() => expect(dialog).not.toBeInTheDocument());
  expect(trigger).toHaveFocus();
});

it('navigates a menu with the keyboard and skips disabled actions', async () => {
  const user = userEvent.setup();
  const choose = vi.fn();
  render(
    <section data-study-theme="dark">
      <MiniMenu
        items={[
          { id: 'a', label: 'Первая' },
          { id: 'b', label: 'Недоступна', disabled: true },
          { id: 'c', label: 'Последняя', onClick: choose },
        ]}
      >
        <button>Действия</button>
      </MiniMenu>
    </section>
  );
  await user.tab();
  await user.keyboard('{ArrowDown}');
  const menu = await screen.findByRole('menu');
  expect(menu.closest('[data-study-theme]')).toHaveAttribute('data-study-theme', 'dark');
  await waitFor(() => expect(within(menu).getByText('Первая').closest('button')).toHaveFocus());
  await user.keyboard('{ArrowDown}{Enter}');
  expect(choose).toHaveBeenCalledOnce();
  await waitFor(() => expect(menu).not.toBeInTheDocument());
});

it('uses a supplied portal host and commits a select option', async () => {
  const user = userEvent.setup();
  const host = document.createElement('section');
  host.dataset.studyTheme = 'light';
  document.body.append(host);
  try {
    const change = vi.fn();
    render(
      <MiniSelect
        portalContainer={host}
        label="Приоритет"
        defaultValue="low"
        onChangeAction={change}
        items={[
          { id: 'low', label: 'Низкий' },
          { id: 'high', label: 'Высокий' },
        ]}
      />
    );
    const combo = screen.getByRole('combobox', { name: 'Приоритет' });
    combo.focus();
    await user.keyboard('{Enter}');
    const list = await within(host).findByRole('listbox');
    await user.click(within(list).getByRole('option', { name: 'Высокий' }));
    expect(change).toHaveBeenCalledWith({ id: 'high', label: 'Высокий' });
    expect(combo).toHaveTextContent('Высокий');
  } finally {
    host.remove();
  }
});

it('shows a tooltip on focus and dismisses it on Escape', async () => {
  const user = userEvent.setup();
  render(
    <div data-study-theme="dark">
      <Tooltip content="Сохранить настройки" delayDuration={0}>
        <button>Сохранить</button>
      </Tooltip>
    </div>
  );
  await user.tab();
  const tip = await screen.findByRole('tooltip');
  expect(tip.closest('[data-study-theme]')).toHaveAttribute('data-study-theme', 'dark');
  await user.keyboard('{Escape}');
  await waitFor(() => expect(tip).not.toBeInTheDocument());
});

it('links tab panels and advances past disabled triggers', async () => {
  const user = userEvent.setup();
  render(
    <Tabs
      items={[
        { value: 'a', label: 'Обзор', content: 'Сводка' },
        { value: 'b', label: 'Архив', disabled: true },
        { value: 'c', label: 'План', content: 'На неделю' },
      ]}
    />
  );
  const first = screen.getByRole('tab', { name: 'Обзор' });
  await user.tab();
  expect(first).toHaveFocus();
  await user.keyboard('{ArrowRight}');
  expect(screen.getByRole('tab', { name: 'План' })).toHaveAttribute('aria-selected', 'true');
  expect(screen.getByRole('tabpanel', { name: 'План' })).toHaveTextContent('На неделю');
});

it('opens and collapses an accordion item with the keyboard', async () => {
  const user = userEvent.setup();
  render(
    <Accordion
      type="single"
      collapsible
      items={[{ value: 'one', title: 'Вопрос', content: 'Ответ' }]}
    />
  );
  await user.tab();
  await user.keyboard('{Enter}');
  expect(screen.getByRole('region')).toHaveTextContent('Ответ');
  await user.keyboard(' ');
  expect(screen.queryByRole('region')).toBeNull();
});

it('opens a context menu at the pointer and closes it on Escape', async () => {
  const user = userEvent.setup();
  render(
    <MiniMenu triggerType="contextmenu" items={[{ id: 'one', label: 'Копировать' }]}>
      <button>Объект</button>
    </MiniMenu>
  );
  fireEvent.contextMenu(screen.getByRole('button'), { clientX: 40, clientY: 120 });
  expect(await screen.findByRole('menuitem', { name: 'Копировать' })).toBeInTheDocument();
  await user.keyboard('{Escape}');
  await waitFor(() => expect(screen.queryByRole('menu')).toBeNull());
});

it('does not open a menu with no actions', async () => {
  const user = userEvent.setup();
  render(
    <MiniMenu isOpen items={[]}>
      <button>Объект</button>
    </MiniMenu>
  );
  await user.click(screen.getByRole('button'));
  expect(screen.queryByRole('menu')).toBeNull();
});
