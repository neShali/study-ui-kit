import { useEffect } from 'react';
import { acquireSprite } from '../../icons/sprite';

export function IconSprite() {
  useEffect(() => acquireSprite(document), []);
  return null;
}
