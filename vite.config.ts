import { readFileSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import { defineConfig, type Plugin } from 'vite';
import pkg from './package.json' with { type: 'json' };

const externals = [...Object.keys(pkg.peerDependencies), ...Object.keys(pkg.dependencies), 'react/jsx-runtime'];

/**
 * Public Sans and IBM Plex Mono ship with hex-ui as dependencies. Their @font-face rules are added to the built stylesheet as
 * bare `@import`s, resolved by the consumer's bundler: the font files stay separate (and cached) instead of being
 * inlined as base64 in hex-ui.css.
 */
function fontImports(): Plugin {
  const imports = [
    "@import '@fontsource-variable/public-sans';",
    "@import '@fontsource/ibm-plex-mono/latin-400.css';",
    "@import '@fontsource/ibm-plex-mono/latin-500.css';",
    "@import '@fontsource/ibm-plex-mono/latin-600.css';",
  ].join('\n');
  return {
    name: 'hex-ui:font-imports',
    apply: 'build',
    // The stylesheet is emitted late in the bundle phase: patch the written file instead.
    writeBundle(options, bundle) {
      for (const file of Object.values(bundle)) {
        if (file.type === 'asset' && file.fileName.endsWith('.css')) {
          const path = resolve(options.dir ?? 'dist', file.fileName);
          writeFileSync(path, `${imports}\n${readFileSync(path, 'utf8')}`);
        }
      }
    },
  };
}

export default defineConfig({
  plugins: [react(), tailwindcss(), fontImports()],
  publicDir: false,
  build: {
    lib: {
      entry: resolve(import.meta.dirname, 'src/index.ts'),
      formats: ['es'],
      cssFileName: 'hex-ui',
    },
    rolldownOptions: {
      // Every dependency (and its subpaths, e.g. @base-ui/react/dialog) stays external.
      external: (id) => externals.some((dep) => id === dep || id.startsWith(`${dep}/`)),
      output: {
        preserveModules: true,
        preserveModulesRoot: 'src',
        entryFileNames: '[name].js',
        banner: "'use client';",
      },
    },
    sourcemap: true,
  },
});
