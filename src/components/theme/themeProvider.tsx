import clsx from 'clsx';
import { createContext, useCallback, useContext, useMemo, useRef, useState, type HTMLAttributes } from 'react';
import { IconSprite } from '../icon/iconSprite';
import styles from './theme.module.scss';

export type Theme = 'light' | 'dark';

export interface ThemeProviderProps extends HTMLAttributes<HTMLDivElement> {
  defaultTheme?: Theme;
  theme?: Theme;
  onThemeChange?: (theme: Theme) => void;
}

interface ThemeContextValue {
  theme: Theme;
  setTheme: (theme: Theme) => void;
  toggleTheme: () => void;
}

const ThemeContext = createContext<ThemeContextValue | null>(null);

export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) throw new Error('useTheme must be used within a ThemeProvider');
  return context;
}

export function ThemeProvider({
  defaultTheme = 'light', theme: controlledTheme, onThemeChange, className, children, ...props
}: ThemeProviderProps) {
  const [localTheme, setLocalTheme] = useState(defaultTheme);
  const latestLocalTheme = useRef(defaultTheme);
  const theme = controlledTheme ?? localTheme;

  const setTheme = useCallback((next: Theme) => {
    if (next === (controlledTheme ?? latestLocalTheme.current)) return;
    if (controlledTheme === undefined) {
      latestLocalTheme.current = next;
      setLocalTheme(next);
    }
    onThemeChange?.(next);
  }, [controlledTheme, onThemeChange]);

  const toggleTheme = useCallback(() => {
    const current = controlledTheme ?? latestLocalTheme.current;
    setTheme(current === 'light' ? 'dark' : 'light');
  }, [controlledTheme, setTheme]);

  const value = useMemo(() => ({ theme, setTheme, toggleTheme }), [theme, setTheme, toggleTheme]);
  return (
    <ThemeContext.Provider value={value}>
      <div {...props} className={clsx(styles.root, className)} data-study-theme={theme}>
        <IconSprite />
        {children}
      </div>
    </ThemeContext.Provider>
  );
}
