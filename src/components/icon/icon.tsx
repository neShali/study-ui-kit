import { forwardRef, useSyncExternalStore, type SVGProps } from 'react';
import { glyphs, spriteId, type IconName } from '../../icons/generated';
import { spriteAvailable, subscribeSprite } from '../../icons/sprite';

export interface IconProps extends Omit<
  SVGProps<SVGSVGElement>,
  'name' | 'children' | 'dangerouslySetInnerHTML'
> {
  name: IconName;
  size?: number | string;
}
const serverSnapshot = () => false;

export const Icon = forwardRef<SVGSVGElement, IconProps>(function Icon(
  { name, size, width, height, ...props },
  ref
) {
  const available = useSyncExternalStore(subscribeSprite, spriteAvailable, serverSnapshot);
  const glyph = glyphs[name];
  if (!glyph) return null;
  const dimension = size ?? Number(name.match(/_(\d+)$/)?.[1] ?? 24);
  const labelled = props['aria-label'] || props['aria-labelledby'];
  return (
    <svg
      ref={ref}
      data-icon={name}
      data-icon-root=""
      data-testid="icon"
      viewBox={glyph.viewBox}
      width={width ?? dimension}
      height={height ?? dimension}
      focusable="false"
      aria-hidden={labelled ? undefined : true}
      role={labelled ? 'img' : undefined}
      {...props}
    >
      {available ? (
        <use href={'#' + spriteId + '-' + name} />
      ) : (
        <g dangerouslySetInnerHTML={{ __html: glyph.body }} />
      )}
    </svg>
  );
});
