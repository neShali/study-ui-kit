import assert from 'node:assert/strict';
import { readFile, readdir, writeFile } from 'node:fs/promises';
import { dirname, join, relative, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
import { existsSync } from 'node:fs';

const dist = fileURLToPath(new URL('../dist/', import.meta.url));
// NodeNext resolves declarations with the same extension rules as native ESM.
async function normalizeDeclarations(dir) {
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const file = join(dir, entry.name);
    if (entry.isDirectory()) {
      await normalizeDeclarations(file);
      continue;
    }
    if (!entry.name.endsWith('.d.ts')) continue;
    const source = await readFile(file, 'utf8');
    const normalized = source.replace(
      /(from\s+|import\()(['"])(\.[^'"]+)\2/g,
      (match, lead, quote, spec) => {
        if (spec.endsWith('.js')) return match;
        const base = join(dirname(file), spec);
        const mod = existsSync(base + '.d.ts') ? base : join(base, 'index');
        assert.ok(existsSync(mod + '.d.ts'), 'Missing declaration for ' + spec);
        let path = relative(dirname(file), mod).split(sep).join('/');
        if (!path.startsWith('.')) path = './' + path;
        return lead + quote + path + '.js' + quote;
      }
    );
    if (source !== normalized) await writeFile(file, normalized);
  }
}
await normalizeDeclarations(dist);
const bundle = await readFile(join(dist, 'index.js'), 'utf8');
assert.match(bundle, /^["']use client["'];/);
assert.match(bundle, /from ["']react["']/);
assert.match(bundle, /from ["']react\/jsx-runtime["']/);
for (const name of ['styles.css', 'sprite.svg', 'index.d.ts'])
  assert.ok((await readFile(join(dist, name))).length);
console.log('Verified client boundary, external React, CSS, sprite and declarations.');
