import path from 'node:path';
import { storybookTest } from '@storybook/addon-vitest/vitest-plugin';
import { playwright } from '@vitest/browser-playwright';
import { defineConfig } from 'vitest/config';

// Every story rendered in Chromium, where the a11y addon runs axe on each one and fails the test on a violation.
const stories = (theme: 'light' | 'dark') => ({
  // Loads Tailwind: without it the stories have no styles, and axe checks contrast and scrolling on bare elements.
  extends: './.storybook/vite.config.ts',
  plugins: [storybookTest({ configDir: path.join(import.meta.dirname, '.storybook') })],
  // Read by .storybook/preview.tsx.
  define: { __HX_THEME__: JSON.stringify(theme) },
  // One cache each: the two projects start at the same time.
  cacheDir: `node_modules/.vite/stories-${theme}`,
  test: {
    name: `stories-${theme}`,
    browser: {
      enabled: true,
      headless: true,
      provider: playwright(),
      instances: [{ browser: 'chromium' as const, name: `chromium-${theme}` }],
    },
  },
});

// Three projects: plain unit tests (formatters, helpers) in Node, and the stories in the light and the dark theme.
export default defineConfig({
  test: {
    projects: [
      {
        test: {
          name: 'unit',
          include: ['src/**/*.test.ts'],
          environment: 'node',
        },
      },
      stories('light'),
      stories('dark'),
    ],
  },
});
