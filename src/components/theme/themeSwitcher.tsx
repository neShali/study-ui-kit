import clsx from 'clsx';
import { forwardRef } from 'react';
import { Icon } from '../icon';
import { Toggle, type IToggleProps } from '../toggle';
import { useTheme } from './themeProvider';
import styles from './theme.module.scss';

export type ThemeSwitcherProps = Omit<IToggleProps, 'checked' | 'defaultChecked' | 'onChange'>;

export const ThemeSwitcher = forwardRef<HTMLInputElement, ThemeSwitcherProps>(function ThemeSwitcher(
  { className, 'aria-label': label = 'Тёмная тема', ...props },
  ref
) {
  const { theme, setTheme } = useTheme();
  return (
    <span className={clsx(styles.switcher, className)}>
      <Icon name="sun_24" size={20} />
      <Toggle
        {...props}
        ref={ref}
        aria-label={label}
        checked={theme === 'dark'}
        onChange={(checked) => setTheme(checked ? 'dark' : 'light')}
      />
      <Icon name="moon_24" size={20} />
    </span>
  );
});
