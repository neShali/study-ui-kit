import type { Preview } from '@storybook/react-vite';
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
    function WithTheme(Story, { globals, parameters }) {
      const theme = globals.theme === 'dark' ? 'dark' : 'light';
      return (
        <ThemeProvider
          className="study-preview"
          style={parameters.previewStyle}
          key={parameters.localTheme ? theme : undefined}
          theme={parameters.localTheme ? undefined : theme}
          defaultTheme={theme}
        >
          <Story />
        </ThemeProvider>
      );
    },
  ],
  parameters: { layout: 'centered', controls: { expanded: true } },
};
export default preview;
