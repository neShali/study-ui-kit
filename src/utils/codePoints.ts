import { splitGraphemes } from './graphemes';

export const countCodePoints = (value: string): number => Array.from(value).length;

export const truncateCodePoints = (value: string, max: number): string => {
  if (value.length <= max || countCodePoints(value) <= max) return value;

  let length = 0;
  let offset = 0;
  for (const grapheme of splitGraphemes(value)) {
    const nextLength = length + countCodePoints(grapheme);
    if (nextLength > max) break;
    length = nextLength;
    offset += grapheme.length;
  }
  return value.slice(0, offset);
};
