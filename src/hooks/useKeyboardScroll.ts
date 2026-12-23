import { useCallback, type Ref } from 'react';

const focusable = [
  'a[href]',
  ':is(button, input, select, textarea):not(:disabled)',
  'summary',
  '[contenteditable="true"]',
  '[tabindex]:not([tabindex="-1"])',
].join(', ');

/** The focus ring of a scroll area, drawn inside: outside, its container would clip it. */
export const keyboardScrollClassName =
  'hx:outline-none hx:focus-visible:outline-2 hx:focus-visible:-outline-offset-2 hx:focus-visible:outline-(--hx-focus-color)';

/** Keeps `tabindex` up to date on a scroll area, until the returned function is called. */
function watch(node: HTMLElement) {
  // The app's own tabIndex wins.
  if (typeof ResizeObserver === 'undefined' || node.hasAttribute('tabindex')) return () => {};

  const update = () => {
    const overflows = node.scrollHeight > node.clientHeight + 1 || node.scrollWidth > node.clientWidth + 1;
    const needed = overflows && !node.querySelector(focusable);
    // Only on a change: the mutation observer below sees this attribute too.
    if (needed === node.hasAttribute('tabindex')) return;
    if (needed) node.setAttribute('tabindex', '0');
    else node.removeAttribute('tabindex');
  };
  // The content can outgrow the area without the area changing size: its children are observed too.
  const resize = new ResizeObserver(update);
  const observe = () => {
    resize.observe(node);
    for (const child of node.children) resize.observe(child);
  };
  const mutation = new MutationObserver(() => {
    observe();
    update();
  });

  update();
  observe();
  mutation.observe(node, { childList: true, subtree: true, attributeFilter: ['disabled', 'tabindex', 'href'] });
  return () => {
    resize.disconnect();
    mutation.disconnect();
  };
}

function assignRef<T>(ref: Ref<T> | undefined, value: T | null) {
  if (typeof ref === 'function') return ref(value);
  if (ref) ref.current = value;
}

/**
 * Lets the keyboard scroll an area: Tab reaches it, then the arrow keys scroll. Only while its content overflows and
 * holds nothing to focus; otherwise Tab already goes through the content, and one more stop would be in the way.
 * Chromium and Firefox do this by themselves, Safari does not. Returns the area's ref, which also sets the given one.
 */
export function useKeyboardScroll<T extends HTMLElement>(ref?: Ref<T>) {
  return useCallback(
    (node: T) => {
      const unwatch = watch(node);
      const cleanup = assignRef(ref, node);
      return () => {
        unwatch();
        if (typeof cleanup === 'function') cleanup();
        else assignRef(ref, null);
      };
    },
    [ref],
  );
}
