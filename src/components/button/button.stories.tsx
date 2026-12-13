import type { Meta, StoryObj } from '@storybook/react-vite';
import { Button, type TButtonVariants } from './button';

const meta = {
  title: 'Components/Button/All Buttons',
  component: Button,
  parameters: { controls: { disable: true } },
} satisfies Meta<typeof Button>;

export default meta;

const variants = {
  primary: 'Primary',
  secondary: 'Secondary',
  tertiary: 'Tertiary',
  outline: 'Outline',
  ghost: 'Ghost',
  glass: 'Glass',
  'frost-glass': 'Frost Glass',
  transparent: 'Transparent',
  text: 'Text',
  'bottom-text': 'Bottom Text',
  'modal-button': 'Modal',
  'icon-button': 'Icon Button',
} satisfies Record<TButtonVariants, string>;

export const AllVariants: StoryObj<typeof meta> = {
  render: () => (
    <div className="button-gallery">
      {Object.entries(variants).map(([key, name]) => {
        const variant = key as TButtonVariants;
        return (
          <div className="button-example" key={variant}>
            <span>{name}</span>
            <div className="button-example-surface" data-variant={variant}>
              {variant === 'icon-button' ? (
                <Button variant={variant} iconName="heart_24" aria-label="В избранное" />
              ) : (
                <Button variant={variant}>Сохранить</Button>
              )}
            </div>
          </div>
        );
      })}
    </div>
  ),
};
