import type { ComponentProps } from 'react';
import { cn } from './cn';

// Internal icons for the components, drawn inline so apps need no icon library. Same grid as Lucide (24 units) with
// hex-ui's stroke (1.75, round caps and joins), so they sit well next to lucide-react icons set to strokeWidth 1.75.
// No circles: where an icon would use one, it uses the hexagon.

export type IconProps = ComponentProps<'svg'>;

function Icon({ className, ...props }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      className={cn('hx:size-4 hx:shrink-0', className)}
      {...props}
    />
  );
}

export function LockIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <rect x="4" y="11" width="16" height="10" rx="2" />
      <path d="M8 11V7a4 4 0 0 1 8 0v4" />
    </Icon>
  );
}
