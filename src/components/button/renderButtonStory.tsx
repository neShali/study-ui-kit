import { Button, type ButtonProps } from './button';

export function renderButtonStory({ asChild, children, ...props }: ButtonProps) {
  const iconOnly = props.variant === 'icon-button';
  const label = iconOnly ? undefined : children;
  return (
    <Button
      {...props}
      asChild={asChild}
      iconName={props.iconName ?? (iconOnly ? 'heart_24' : undefined)}
      aria-label={props['aria-label'] ?? (iconOnly ? 'Действие' : undefined)}
    >
      {asChild ? <a href="#example">{label}</a> : label}
    </Button>
  );
}
