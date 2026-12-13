import { StrictMode } from 'react';
import { act } from '@testing-library/react';
import { renderToString } from 'react-dom/server';
import { hydrateRoot } from 'react-dom/client';
import { render, screen } from '@testing-library/react';
import { Icon, IconSprite } from '../src';
import { spriteId } from '../src/icons/generated';

it('shares a single sprite between React roots and releases it after the last unmount', () => {
  const first = render(
    <StrictMode>
      <IconSprite />
    </StrictMode>
  );
  const second = render(
    <>
      <IconSprite />
      <Icon name="moon_24" size={32} aria-label="Тема" />
    </>
  );
  expect(document.querySelectorAll('[data-study-sprite]')).toHaveLength(1);
  const svg = screen.getByRole('img', { name: 'Тема' });
  expect(svg).toHaveAttribute('width', '32');
  expect(svg.querySelector('use')).toHaveAttribute('href', '#' + spriteId + '-moon_24');
  first.unmount();
  expect(document.getElementById(spriteId)).toBeInTheDocument();
  second.unmount();
  expect(document.getElementById(spriteId)).toBeNull();
});
it('renders geometry on the server and switches to symbols after hydration', async () => {
  const tree = (
    <>
      <IconSprite />
      <Icon name="sun_24" />
    </>
  );
  const host = document.createElement('div');
  host.innerHTML = renderToString(tree);
  document.body.append(host);
  expect(host.querySelector('path')).not.toBeNull();
  const recover = vi.fn();
  const root = hydrateRoot(host, tree, { onRecoverableError: recover });
  try {
    await act(async () => {});
    expect(recover).not.toHaveBeenCalled();
    expect(host.querySelector('use')).not.toBeNull();
  } finally {
    await act(async () => root.unmount());
    host.remove();
  }
});
