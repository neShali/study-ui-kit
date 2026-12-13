import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';

const manifest = createRequire(import.meta.url)('./package.json');
const external = Object.keys({ ...manifest.dependencies, ...manifest.peerDependencies });

export default defineConfig({
  plugins: [
    react(),
    {
      name: 'study-library-artifacts',
      generateBundle(_, bundle) {
        this.emitFile({
          type: 'asset',
          fileName: 'sprite.svg',
          source: readFileSync(new URL('./src/icons/sprite.svg', import.meta.url)),
        });
        for (const chunk of Object.values(bundle)) {
          if (
            chunk.type === 'chunk' &&
            Object.keys(chunk.modules).some((id) => /[/\\]node_modules[/\\]/.test(id))
          ) {
            this.error(
              'A third-party runtime module was bundled. Check the external dependencies.'
            );
          }
        }
      },
    },
  ],
  build: {
    lib: {
      entry: 'src/entry.ts',
      formats: ['es'],
      fileName: () => 'index.js',
      cssFileName: 'styles',
    },
    rollupOptions: {
      external: (id) => external.some((name) => id === name || id.startsWith(name + '/')),
      output: { banner: '"use client";' },
      onwarn(warning, warn) {
        if (warning.code === 'MODULE_LEVEL_DIRECTIVE' && warning.message.includes('use client'))
          return;
        warn(warning);
      },
    },
  },
});
