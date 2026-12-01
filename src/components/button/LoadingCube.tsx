import { cn } from '../../lib/cn';

// The cube of the hex-ui symbol (100-unit grid), faces in the order they light up: top, bottom-right, left.
const FACES = ['M50 50L39 30.9H61L72 50Z', 'M50 50L72 50 61 69.1H39Z', 'M50 50L39 69.1 28 50 39 30.9Z'];

/**
 * Internal to Button, not exported: the hex-ui loading indicator. Its three faces light up in turn in Flame (240ms
 * each, see `.hx-cube` in the stylesheet); still with `prefers-reduced-motion`. Decorative: the button carries
 * `aria-busy`.
 */
export function LoadingCube({ size, className }: { size: number; className?: string }) {
  return (
    <svg
      viewBox="28 30.9 44 38.2"
      aria-hidden="true"
      focusable="false"
      // Inline size: wins over the `[&_svg]:size-*` rule of buttons, which would squash the cube into a square.
      style={{ height: size, width: (size * 44) / 38.2 }}
      className={cn('hx-cube hx:inline-block hx:shrink-0', className)}
    >
      {FACES.map((d) => (
        <path key={d} className="hx-cube-face" d={d} />
      ))}
    </svg>
  );
}
