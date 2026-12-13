import type { Preview } from '@storybook/react-vite';
import { IconSprite } from '../src/components/icon/iconSprite';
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
    (Story, context) => (
      <div data-study-theme={context.globals.theme} className="study-preview">
        <IconSprite />
        <Story />
      </div>
    ),
  ],
  parameters: { layout: 'padded', controls: { expanded: true } },
};
export default preview;
