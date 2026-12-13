import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { renderToString } from 'react-dom/server';
import { Icon, ThemeProvider, ThemeSwitcher, useTheme } from '../src';

it('switches the nearest theme with the keyboard and shares the sprite across providers', async () => {
  const user = userEvent.setup();
  const { unmount } = render(
    <ThemeProvider data-testid="outer">
      <ThemeProvider data-testid="inner">
        <ThemeSwitcher />
        <Icon name="calendar_20" aria-label="Календарь" />
      </ThemeProvider>
    </ThemeProvider>
  );
  const toggle = screen.getByRole('switch', { name: 'Тёмная тема' });
  expect(toggle).not.toBeChecked();
  await user.tab();
  expect(toggle).toHaveFocus();
  await user.keyboard('[Space]');
  expect(toggle).toBeChecked();
  expect(screen.getByTestId('inner')).toHaveAttribute('data-study-theme', 'dark');
  expect(screen.getByTestId('outer')).toHaveAttribute('data-study-theme', 'light');

  const href = screen.getByRole('img', { name: 'Календарь' }).querySelector('use')?.getAttribute('href');
  expect(href).toMatch(/^#.+-calendar_20$/);
  expect(document.getElementById(href!.slice(1))?.tagName).toBe('symbol');
  expect(document.querySelectorAll('[data-study-sprite]')).toHaveLength(1);
  unmount();
  expect(document.querySelector('[data-study-sprite]')).toBeNull();
});

it('lets the application control the selected theme', async () => {
  const user = userEvent.setup();
  const onThemeChange = vi.fn();
  const view = (theme: 'light' | 'dark') => (
    <ThemeProvider theme={theme} onThemeChange={onThemeChange}>
      <ThemeSwitcher />
    </ThemeProvider>
  );
  const { rerender } = render(view('light'));
  const toggle = screen.getByRole('switch');
  await user.click(toggle);
  expect(onThemeChange).toHaveBeenCalledExactlyOnceWith('dark');
  expect(toggle).not.toBeChecked();
  rerender(view('dark'));
  expect(toggle).toBeChecked();
});

it('lets a custom control read, set and toggle the theme', async () => {
  function CustomControls() {
    const { theme, setTheme, toggleTheme } = useTheme();
    return (
      <>
        <output>{theme}</output>
        <button onClick={() => setTheme('light')}>Светлая тема</button>
        <button onClick={toggleTheme}>Сменить тему</button>
      </>
    );
  }
  const tree = <ThemeProvider defaultTheme="dark"><CustomControls /></ThemeProvider>;
  expect(renderToString(tree)).toContain('data-study-theme="dark"');
  const user = userEvent.setup();
  render(tree);
  expect(screen.getByRole('status')).toHaveTextContent('dark');
  await user.click(screen.getByRole('button', { name: 'Светлая тема' }));
  expect(screen.getByRole('status')).toHaveTextContent('light');
  await user.click(screen.getByRole('button', { name: 'Сменить тему' }));
  expect(screen.getByRole('status')).toHaveTextContent('dark');
});
