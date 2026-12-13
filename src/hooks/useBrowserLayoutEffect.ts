import { useEffect, useLayoutEffect } from 'react';

export const useBrowserLayoutEffect = typeof HTMLElement === 'undefined' ? useEffect : useLayoutEffect;
