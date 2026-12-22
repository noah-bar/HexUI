import type { ComponentProps } from 'react';
import { cn } from './cn';

// Internal icons for the components, drawn inline so apps need no icon library. Phosphor's regular weight scaled to a
// 24-unit grid (its 256 grid × 0.09375, stroke 16 → 1.5, round caps and joins), so they sit well next to
// @phosphor-icons/react icons. No circles: where an icon would use one, it uses the hexagon.

export type IconProps = ComponentProps<'svg'>;

function Icon({ className, ...props }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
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
      <rect x="3.75" y="8.25" width="16.5" height="12" rx="0.75" />
      <path d="M8.25 8.25v-3a3.75 3.75 0 0 1 7.5 0v3M12 14.25h.01" />
    </Icon>
  );
}

export function MinusIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M3.75 12h16.5" />
    </Icon>
  );
}

export function PlusIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M12 3.75v16.5M3.75 12h16.5" />
    </Icon>
  );
}

/** Three dots: more commands. */
export function EllipsisIcon(props: IconProps) {
  return (
    <Icon strokeWidth="2.5" {...props}>
      <path d="M5.25 12h.01M12 12h.01M18.75 12h.01" />
    </Icon>
  );
}

/** Two carets; the one that does not apply to the current sort direction fades. */
export function SortIcon({ direction, ...props }: IconProps & { direction: 'ascending' | 'descending' | 'none' }) {
  return (
    <Icon {...props}>
      <path d="M7.5 7.5 12 3l4.5 4.5" className={direction === 'descending' ? 'hx:opacity-30' : undefined} />
      <path d="M7.5 16.5 12 21l4.5-4.5" className={direction === 'ascending' ? 'hx:opacity-30' : undefined} />
    </Icon>
  );
}

export function ChevronLeftIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M15 19.5 7.5 12 15 4.5" />
    </Icon>
  );
}

export function ChevronRightIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M9 4.5 16.5 12 9 19.5" />
    </Icon>
  );
}

export function XIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M18.75 5.25 5.25 18.75M18.75 18.75 5.25 5.25" />
    </Icon>
  );
}

export function CheckIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M3.75 13.5 9 18.75 21 6.75" />
    </Icon>
  );
}

export function ChevronDownIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M19.5 9 12 16.5 4.5 9" />
    </Icon>
  );
}

export function CalendarIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <rect x="3.75" y="3.75" width="16.5" height="16.5" rx="0.75" />
      <path d="M16.5 2.25v3M7.5 2.25v3M3.75 8.25h16.5" />
    </Icon>
  );
}

/** The lens is a hexagon, never a circle. */
export function SearchIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M18 10.5 14.25 17h-7.5L3 10.5 6.75 4h7.5Z" />
      <path d="M15.25 15.25 21 21" />
    </Icon>
  );
}

export function UploadIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M12 13.5V3.75M8.25 7.5 12 3.75l3.75 3.75M20.25 13.5v6a.75.75 0 0 1-.75.75h-15a.75.75 0 0 1-.75-.75v-6" />
    </Icon>
  );
}

export function FileIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M18.75 21H5.25a.75.75 0 0 1-.75-.75V3.75A.75.75 0 0 1 5.25 3h9l5.25 5.25v12a.75.75 0 0 1-.75.75Z" />
      <path d="M14.25 3v5.25h5.25" />
    </Icon>
  );
}

// Status icons: a hexagon (flat top, like the logo) where Phosphor draws a circle.
const STATUS_HEXAGON = 'M21 12l-4.5 7.79h-9L3 12l4.5-7.79h9Z';

export function SuccessIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <path d={STATUS_HEXAGON} />
      <path d="m8.25 12.75 2.25 2.25 5.25-5.25" />
    </Icon>
  );
}

export function ErrorIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <path d={STATUS_HEXAGON} />
      <path d="m15 9-6 6M9 9l6 6" />
    </Icon>
  );
}

export function WarningIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M13.35 3.77 21.55 18c.58 1 .17 2.25-1.35 2.25H3.8c-1.52 0-1.93-1.25-1.35-2.25l8.2-14.23c.59-1.03 2.11-1.03 2.7 0Z" />
      <path d="M12 9.75v3.75M12 16.88h.01" />
    </Icon>
  );
}

export function InfoIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <path d={STATUS_HEXAGON} />
      <path d="M11.25 11.25a.75.75 0 0 1 .75.75v3.75a.75.75 0 0 0 .75.75M11.63 7.88h.01" />
    </Icon>
  );
}

export function ExpandIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M15 4.5h4.5V9M14.25 9.75l5.25-5.25M9 19.5H4.5V15M9.75 14.25 4.5 19.5" />
    </Icon>
  );
}
