import { glyphs, iconNames, spriteId } from './generated';

const eventName = spriteId + '-changed';

export function subscribeSprite(listener: () => void) {
  document.addEventListener(eventName, listener);
  return () => document.removeEventListener(eventName, listener);
}
export function spriteAvailable() {
  return document.getElementById(spriteId)?.hasAttribute('data-study-sprite') ?? false;
}
export function acquireSprite(doc: Document) {
  let sprite = doc.getElementById(spriteId);
  if (!sprite) {
    const svg = doc.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.id = spriteId;
    svg.setAttribute('aria-hidden', 'true');
    svg.setAttribute('focusable', 'false');
    svg.setAttribute('width', '0');
    svg.setAttribute('height', '0');
    svg.style.position = 'absolute';
    svg.dataset.studySprite = '0';
    // Geometry is restricted and serialized by the build-time SVG parser.
    svg.innerHTML = iconNames
      .map((name) => {
        const { viewBox, body } = glyphs[name];
        return (
          '<symbol id="' +
          spriteId +
          '-' +
          name +
          '" viewBox="' +
          viewBox +
          '">' +
          body +
          '</symbol>'
        );
      })
      .join('');
    doc.body.prepend(svg);
    sprite = doc.getElementById(spriteId)!;
  }
  sprite.dataset.studySprite = String(Number(sprite.dataset.studySprite) + 1);
  doc.dispatchEvent(new Event(eventName));
  return () => {
    const count = Number(sprite.dataset.studySprite) - 1;
    if (count > 0) sprite.dataset.studySprite = String(count);
    else {
      sprite.remove();
      doc.dispatchEvent(new Event(eventName));
    }
  };
}
