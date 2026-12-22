import { useRender } from '@base-ui/react/use-render';
import { mergeClassName } from '../../lib/cn';

const panelClassName = [
  // Card: 6px corners, elevation e1 (its 1px ring draws the frame), white surface.
  'hx:rounded-md hx:bg-surface hx:p-2 hx:text-fg hx:shadow-e1',
  // Shadows vanish in Windows high contrast mode: the transparent border then shows as the frame.
  'hx:border hx:border-transparent',
  // Keeps content inside the corners (tables, lists, images).
  'hx:overflow-clip',
].join(' ');

export type PanelProps = useRender.ComponentProps<'div'>;

/**
 * A white card with no imposed layout. Padding utilities override the default 8px (`hx:p-0` for a table edge to
 * edge, `hx:p-6` for a form). `render` changes the element and keeps the styles: `render={<aside />}`. In a `Page` on
 * mobile, it spans the screen, square and flat, a line above and below it (`data-hx-panel` marks it, see index.css).
 */
export function Panel({ className, render, ...props }: PanelProps) {
  return useRender({
    defaultTagName: 'div',
    render,
    props: { 'data-hx-panel': '', ...props, className: mergeClassName(panelClassName, className) },
  });
}
