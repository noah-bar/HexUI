// Shared by Select, Menu (and DropdownMenu), and later Combobox and ContextMenu.

/** Trigger button of a select: the same frame as a field (the `field` utility), with a chevron on the right. */
export const triggerClassName = [
  'hx:field hx:justify-between hx:gap-2 hx:ps-3 hx:pe-2.5 hx:min-w-40',
  'hx:cursor-pointer hx:select-none hx:text-start',
  'hx:[&>svg]:text-fg-muted hx:data-disabled:[&>svg]:text-fg-disabled',
].join(' ');

export const triggerSizeClassNames = {
  sm: 'hx:h-8 hx:text-13',
  md: 'hx:h-10',
  lg: 'hx:h-12',
} as const;

export type TriggerSize = keyof typeof triggerSizeClassNames;

/**
 * A floating container (6px, like every floating container) with elevation e2, the brief's menus. Portaled to
 * <body>: `hx-app` brings the font and icon stroke. The transparent border shows in forced colors.
 */
export const popupSurfaceClassName = [
  'hx-app hx:rounded-md hx:border hx:border-transparent hx:bg-surface hx:text-14 hx:text-fg hx:shadow-e2 hx:outline-none',
  'hx:transition-opacity hx:duration-100 hx:data-starting-style:opacity-0 hx:data-ending-style:opacity-0',
].join(' ');

export const itemClassName = [
  'hx:flex hx:min-h-9 hx:items-center hx:gap-2.5 hx:rounded-xs hx:py-1.5 hx:pe-2.5 hx:ps-2.5',
  'hx:cursor-default hx:outline-none hx:select-none',
  'hx:data-highlighted:bg-surface-hover',
  'hx:data-disabled:pointer-events-none hx:data-disabled:text-fg-disabled',
  'hx:[&_svg]:size-4 hx:[&_svg]:shrink-0',
].join(' ');

export const groupLabelClassName = 'hx:px-2.5 hx:pt-2.5 hx:pb-1 hx:type-label hx:text-fg-muted';

export const separatorClassName = 'hx:-mx-1 hx:my-1 hx:h-px hx:bg-border';
