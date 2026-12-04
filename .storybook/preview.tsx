import { withThemeByClassName } from '@storybook/addon-themes';
import type { Preview } from '@storybook/react-vite';
import './preview.css';

/**
 * Docs render some stories in their own iframe (`docs.story.inline: false`: popups, full layouts). That iframe never
 * gets the toolbar's theme, so it reads the globals of the docs iframe around it, and follows their changes.
 */
type DocsPreviewWindow = Window & {
  __STORYBOOK_PREVIEW__?: { storyStoreValue?: { userGlobals?: { get(): Record<string, unknown> } } };
  __STORYBOOK_ADDONS_CHANNEL__?: {
    on(event: string, listener: (payload: { globals: Record<string, unknown> }) => void): void;
  };
};

function followDocsTheme() {
  // Only an iframe inside the docs iframe: the canvas iframe's parent is the manager, which has the toolbar itself.
  if (typeof window === 'undefined' || window.parent === window || window.parent === window.top) return;
  let docs: DocsPreviewWindow;
  try {
    docs = window.parent as DocsPreviewWindow;
    void docs.document;
  } catch {
    return;
  }
  let theme = String(docs.__STORYBOOK_PREVIEW__?.storyStoreValue?.userGlobals?.get().theme ?? 'light');
  const root = document.documentElement;
  const apply = () => {
    for (const name of ['light', 'dark']) root.classList.toggle(name, name === theme);
  };
  apply();
  docs.__STORYBOOK_ADDONS_CHANNEL__?.on('globalsUpdated', ({ globals }) => {
    // The docs channel also relays the globals of these story iframes, which have no theme: keep the last real one.
    if (globals.theme !== 'light' && globals.theme !== 'dark') return;
    theme = globals.theme;
    apply();
  });
  // This iframe's own theme decorator sets its default (light) when the story renders: put the docs theme back.
  new MutationObserver(apply).observe(root, { attributes: true, attributeFilter: ['class'] });
}

followDocsTheme();

const preview: Preview = {
  parameters: {
    layout: 'fullscreen',
    controls: {
      matchers: { color: /(background|color)$/i, date: /Date$/i },
    },
    // Accessibility is not negotiable: an axe violation fails the story's test.
    a11y: { test: 'error' },
    options: {
      storySort: {
        order: ['Introduction', 'Foundations', 'Components'],
      },
    },
  },
  decorators: [
    (Story, { parameters, viewMode }) => (
      <div className="hx-app sb-stage" data-view={viewMode} data-stage={parameters.stage}>
        <Story />
      </div>
    ),
    withThemeByClassName({
      themes: { light: 'light', dark: 'dark' },
      defaultTheme: 'light',
    }),
  ],
};

export default preview;
