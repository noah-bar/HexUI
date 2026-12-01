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

/** Frame around an input and its buttons: the `field` utility follows the input inside (focus, error, disabled). */
export const inputGroupClassName = 'hx:field hx:min-w-40 hx:gap-1 hx:pe-1.5';

export const inputGroupInputClassName = [
  'hx:h-full hx:min-w-0 hx:flex-1 hx:bg-transparent hx:ps-3 hx:text-inherit hx:outline-none',
  'hx:placeholder:text-fg-placeholder hx:disabled:cursor-not-allowed hx:disabled:placeholder:text-fg-disabled',
].join(' ');

/** A small icon button inside a field (clear, open). Its focus ring sits inside the field's frame. */
export const inputGroupButtonClassName = [
  'hx:flex hx:size-7 hx:shrink-0 hx:items-center hx:justify-center hx:rounded-xs hx:cursor-pointer hx:text-fg-muted',
  'hx:transition-colors hx:duration-100 hx:hover:bg-surface-hover hx:hover:text-fg hx:active:bg-surface-pressed',
  'hx:outline-none hx:focus-visible:outline-2 hx:focus-visible:outline-offset-0 hx:focus-visible:outline-(--hx-focus-color)',
  'hx:data-disabled:pointer-events-none hx:data-disabled:text-fg-disabled hx:[&_svg]:size-4',
].join(' ');

// The popup does not scroll; the list inside does (listClassName), so a search field or status stays in place.
export const popupClassName = [
  popupSurfaceClassName,
  'hx:flex hx:w-(--anchor-width) hx:min-w-56 hx:max-w-(--available-width) hx:flex-col',
  'hx:max-h-[min(var(--available-height),24rem)]',
].join(' ');

export const listClassName =
  'hx:min-h-0 hx:overflow-y-auto hx:overscroll-contain hx:p-1 hx:scroll-py-1 hx:outline-none hx:data-empty:p-0';

// Empty and Status stay mounted (live regions): they only take room once they have content.
export const messageClassName =
  'hx:flex hx:items-center hx:justify-center hx:gap-2 hx:text-center hx:text-13 hx:text-fg-muted hx:not-empty:px-3 hx:not-empty:py-5';
