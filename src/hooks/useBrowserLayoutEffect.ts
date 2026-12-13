import { useEffect, useLayoutEffect } from 'react';

// Measurements must precede painting in the browser. Effects never run during SSR.
export const useBrowserLayoutEffect = typeof HTMLElement === 'undefined' ? useEffect : useLayoutEffect;
