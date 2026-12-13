import { readdir, readFile, writeFile } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import { SaxesParser } from 'saxes';

const directory = new URL('../src/icons/', import.meta.url);
const source = new URL('svg/', directory);
const glyphs = {};
const elements = new Set([
  'svg',
  'g',
  'path',
  'circle',
  'rect',
  'ellipse',
  'line',
  'polygon',
  'polyline',
]);
const attributes = new Set(
  'xmlns width height viewBox fill stroke d x y x1 y1 x2 y2 cx cy r rx ry points transform opacity fill-rule clip-rule fill-opacity stroke-opacity stroke-width stroke-linecap stroke-linejoin stroke-miterlimit stroke-dasharray'.split(
    ' '
  )
);

for (const filename of (await readdir(source)).filter((f) => f.endsWith('.svg')).sort()) {
  const name = filename.slice(0, -4);
  if (!/^[a-zA-Z][a-zA-Z0-9_-]*$/.test(name)) throw new Error('Invalid icon name: ' + name);
  const parser = new SaxesParser();
  let viewBox;
  let body = '';
  parser.on('doctype', () => {
    throw new Error('Unexpected doctype in ' + filename);
  });
  parser.on('opentag', (tag) => {
    if (!elements.has(tag.name)) throw new Error('Unexpected SVG element in ' + filename);
    const attrs = { ...tag.attributes };
    if (tag.name === 'svg') {
      viewBox = attrs.viewBox;
      if (!viewBox || !/^[\d. -]+$/.test(viewBox))
        throw new Error('Invalid viewBox: ' + filename);
      delete attrs.xmlns;
      delete attrs.viewBox;
      delete attrs.width;
      delete attrs.height;
      attrs.fill ??= 'currentColor';
    }
    for (const [key, value] of Object.entries(attrs)) {
      if (!attributes.has(key) || /[<>&"]|url\(/i.test(value))
        throw new Error('Unsupported attribute ' + key + ' in ' + filename);
      if ((key === 'stroke' || key === 'fill') && value !== 'none') attrs[key] = 'currentColor';
    }
    const pairs = Object.entries(attrs)
      .map(([k, v]) => ' ' + k + '="' + v + '"')
      .join('');
    body += '<' + (tag.name === 'svg' ? 'g' : tag.name) + pairs + '>';
  });
  parser.on('closetag', (tag) => {
    body += '</' + (tag.name === 'svg' ? 'g' : tag.name) + '>';
  });
  parser.write(await readFile(new URL(filename, source), 'utf8')).close();
  glyphs[name] = { viewBox, body };
}
const names = Object.keys(glyphs);
if (!names.length) throw new Error('Empty sprite');
const prefix =
  'study-ui-' + createHash('sha256').update(JSON.stringify(glyphs)).digest('hex').slice(0, 12);
const symbols = names
  .map(
    (name) =>
      '<symbol id="' +
      prefix +
      '-' +
      name +
      '" viewBox="' +
      glyphs[name].viewBox +
      '">' +
      glyphs[name].body +
      '</symbol>'
  )
  .join('\n');
const generated = [
  'export const iconNames = ' + JSON.stringify(names, null, 2) + ' as const;',
  'export type IconName = (typeof iconNames)[number];',
  'export const spriteId = ' + JSON.stringify(prefix) + ';',
  'export const glyphs: Record<IconName, { viewBox: string; body: string }> = ' +
    JSON.stringify(glyphs, null, 2) +
    ';',
].join('\n\n');
await writeFile(new URL('generated.ts', directory), generated + '\n');
await writeFile(
  new URL('sprite.svg', directory),
  '<svg xmlns="http://www.w3.org/2000/svg"><defs>\n' + symbols + '\n</defs></svg>\n'
);
console.log(names.length + ' icons, ' + prefix);
