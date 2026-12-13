import { render, screen, fireEvent } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { createRef } from 'react';
import { Input, TextArea, Checkbox, RadioButton, Toggle, ChipButtons, Button } from '../src';

it('preserves password value, accessible toggle and focus', async () => {
  const user = userEvent.setup();
  const ref = createRef<HTMLInputElement>();
  render(<Input variant="password" aria-label="Пароль" defaultValue="demo" ref={ref} />);
  await user.click(screen.getByRole('button', { name: 'Показать пароль' }));
  expect(ref.current).toHaveAttribute('type', 'text');
  expect(ref.current).toHaveValue('demo');
  expect(ref.current).toHaveFocus();
});
it('provides native date, time, phone and select inputs', () => {
  render(
    <>
      <Input variant="phone" aria-label="Телефон" countryCode="+7" />
      <Input variant="date" aria-label="Дата" />
      <Input variant="time" aria-label="Время" />
      <Input
        variant="select"
        aria-label="Вариант"
        options={[{ value: 'a', label: 'Первый' }]}
      />
    </>
  );
  expect(screen.getByLabelText('Телефон')).toHaveAttribute('type', 'tel');
  expect(screen.getByLabelText('Дата')).toHaveAttribute('type', 'date');
  expect(screen.getByLabelText('Время')).toHaveAttribute('type', 'time');
  expect(screen.getByRole('combobox')).toHaveValue('a');
});
it('updates an initially empty select when its options arrive', () => {
  const { rerender } = render(<Input variant="select" aria-label="Выбор" />);
  expect(screen.queryAllByRole('option')).toHaveLength(0);
  rerender(<Input variant="select" aria-label="Выбор" options={[{ value: 'ready', label: 'Готово' }]} />);
  expect(screen.getByRole('combobox')).toHaveValue('ready');
});
it('limits and resets an uncontrolled textarea, preserving whole graphemes', async () => {
  const user = userEvent.setup();
  render(
    <form>
      <TextArea aria-label="Заметка" defaultValue="А" maxLength={2} />
      <button type="reset">Сброс</button>
    </form>
  );
  const area = screen.getByRole('textbox');
  fireEvent.change(area, { target: { value: 'А👨‍👩‍👧‍👦Б' } });
  expect(area).toHaveValue('А👨‍👩‍👧‍👦');
  await user.click(screen.getByRole('button', { name: 'Сброс' }));
  expect(area).toHaveValue('А');
});
it('submits native checked controls and chip selection', async () => {
  const user = userEvent.setup();
  render(
    <form aria-label="Настройки">
      <Checkbox name="accept" label="Согласен" defaultChecked />
      <RadioButton name="plan" value="free" label="Базовый" defaultChecked />
      <RadioButton name="plan" value="plus" label="Плюс" />
      <Toggle name="dark" aria-label="Тема" />
      <ChipButtons
        name="period"
        aria-label="Период"
        defaultValue="month"
        items={[
          { value: 'month', label: 'Месяц' },
          { value: 'year', label: 'Год' },
        ]}
      />
    </form>
  );
  await user.click(screen.getByLabelText('Плюс'));
  await user.click(screen.getByRole('switch'));
  await user.click(screen.getByRole('radio', { name: 'Год' }));
  expect(Object.fromEntries(new FormData(screen.getByRole('form') as HTMLFormElement))).toEqual(
    { accept: 'on', plan: 'plus', dark: 'on', period: 'year' }
  );
});
it('uses the mixed checkbox state and lets an invalid field be corrected', async () => {
  const user = userEvent.setup();
  const change = vi.fn();
  render(
    <Checkbox label="Выбрать всё" variant="intermediate" checked isError onChange={change} />
  );
  expect(screen.getByRole('checkbox')).toBePartiallyChecked();
  await user.click(screen.getByRole('checkbox'));
  expect(change).toHaveBeenCalled();
});
it('blocks a slotted link while loading, including the child handler', async () => {
  const user = userEvent.setup();
  const click = vi.fn();
  render(
    <Button asChild loading>
      <a href="#details" onClick={click}>
        Открыть
      </a>
    </Button>
  );
  const link = screen.getByRole('link', { name: 'Открыть' });
  expect(link).toHaveAttribute('aria-disabled', 'true');
  expect(link).toHaveAttribute('aria-busy', 'true');
  await user.click(link);
  expect(click).not.toHaveBeenCalled();
});
