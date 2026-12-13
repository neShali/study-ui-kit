const getSegmenter = (): Intl.Segmenter | null => {
  if (typeof Intl === 'undefined' || typeof Intl.Segmenter !== 'function') {
    return null;
  }

  return new Intl.Segmenter(undefined, { granularity: 'grapheme' });
};

const segmenter = getSegmenter();

export const splitGraphemes = (value: string): string[] => {
  if (!segmenter) return Array.from(value);

  return Array.from(segmenter.segment(value), ({ segment }) => segment);
};

export const countGraphemes = (value: string): number => splitGraphemes(value).length;

export const truncateGraphemes = (value: string, max: number): string => {
  if (value.length <= max) return value;

  const graphemes = splitGraphemes(value);
  if (graphemes.length <= max) return value;

  return graphemes.slice(0, max).join('');
};
