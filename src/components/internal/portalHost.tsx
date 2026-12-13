import { useState, type ReactNode } from 'react';

interface PortalHostProps {
  container?: HTMLElement | null;
  children: (container: HTMLElement) => ReactNode;
}

/** Resolve the actual CSS ancestor, including nested themes and dialog portals. */
export function PortalHost({ container, children }: PortalHostProps) {
  const [marker, setMarker] = useState<HTMLSpanElement | null>(null);
  const scope = marker?.closest<HTMLElement>('[data-study-theme]');
  const target =
    container ??
    (scope && scope !== marker?.ownerDocument.documentElement
      ? scope
      : marker?.ownerDocument.body);
  return (
    <>
      <span hidden aria-hidden="true" ref={setMarker} />
      {target ? children(target) : null}
    </>
  );
}
