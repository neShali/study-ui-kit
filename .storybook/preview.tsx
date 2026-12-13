import type { Preview } from '@storybook/react-vite';
import { useGlobals } from 'storybook/preview-api';
import { ThemeProvider } from '../src/components/theme';
import '../src/styles/index.scss';
import './preview.scss';

const preview: Preview = {
  globalTypes: {
    theme: {
      description: 'Цветовая тема',
      toolbar: {
        title: 'Тема',
        icon: 'paintbrush',
        items: [
          { value: 'light', title: 'Светлая' },
          { value: 'dark', title: 'Тёмная' },
        ],
        dynamicTitle: true,
      },
    },
  },
  initialGlobals: { theme: 'light' },
  decorators: [
    function WithTheme(Story) {
      const [globals, updateGlobals] = useGlobals();
      return (
        <ThemeProvider
          className="study-preview"
          theme={globals.theme === 'dark' ? 'dark' : 'light'}
          onThemeChange={(theme) => updateGlobals({ theme })}
        >
          <Story />
        </ThemeProvider>
      );
    },
  ],
  parameters: { layout: 'padded', controls: { expanded: true } },
};
export default preview;
