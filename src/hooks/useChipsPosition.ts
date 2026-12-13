import { useRef, useState } from 'react';
import { useBrowserLayoutEffect } from './useBrowserLayoutEffect';

export const useChipsPosition = (
  chips: readonly { id: string }[],
  textareaRef: React.RefObject<HTMLTextAreaElement | null>
) => {
  const chipContainerRef = useRef<HTMLDivElement>(null);
  const [textIndent, setTextIndent] = useState(0);

  // Reserve the first text line for the entire row of inline tags.
  useBrowserLayoutEffect(() => {
    if (chips.length === 0) {
      setTextIndent(0);
      return;
    }

    const container = chipContainerRef.current;
    const lastChip = container?.lastElementChild;
    if (!container || !lastChip) return;

    const updateIndent = () => {
      const end = lastChip.getBoundingClientRect().right;
      setTextIndent(Math.max(0, end - container.getBoundingClientRect().left) + 5);
    };

    updateIndent();

    if (typeof ResizeObserver === 'undefined') return;
    const observer = new ResizeObserver(updateIndent);
    observer.observe(container);
    for (const chip of container.children) observer.observe(chip);
    return () => observer.disconnect();
  }, [chips]);

  // Синхронизация скролла для тега
  useBrowserLayoutEffect(() => {
    if (chipContainerRef.current && textareaRef.current) {
      const scrollTop = textareaRef.current.scrollTop;
      chipContainerRef.current.style.transform = `translate3d(0, -${scrollTop}px, 0)`;
    }
  }, [chips, textareaRef]);

  const handleScroll = (e: React.UIEvent<HTMLTextAreaElement>) => {
    if (chipContainerRef.current) {
      chipContainerRef.current.style.transform = `translate3d(0, -${e.currentTarget.scrollTop}px, 0)`;
    }
  };

  return { chipContainerRef, textIndent, handleScroll };
};
