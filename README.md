# hex-ui

**The design system of Hex-Tech business applications.** React 19, [Base UI](https://base-ui.com) and Tailwind CSS
v4, shipped as precompiled CSS, with Swiss data formats built in.

- **Accessible**: keyboard behavior, focus management and ARIA from Base UI; contrast checked; every story is tested
  with axe.
- **No Tailwind required**: the stylesheet is precompiled. If the app does use Tailwind, nothing collides: every class
  is prefixed with `hx:`, every variable with `--hx-*`, and no global reset is shipped.
- **Light and dark themes**, with a `useTheme` hook and a no-flash script.
- **Fonts included**: Public Sans and IBM Plex Mono come with the package (the Hex-Tech site's fonts).
- **Typed**: TypeScript, ESM only, tree-shakeable, marked `'use client'`.

## Installation

```bash
npm install @hxtc/hex-ui
```

Import the styles once. In an app that uses Tailwind CSS v4, put hex-ui **before** Tailwind:

```css
/* app.css */
@import '@hxtc/hex-ui';
@import 'tailwindcss';
```

Without Tailwind, import the stylesheet from the entry point instead: `import '@hxtc/hex-ui/styles.css';`

Add `class="hx-app"` to `<body>`: Paper background, Ink text, Public Sans 15/24, and a 1.75px stroke for Lucide icons.

## Example

```tsx
import { Button, Input } from '@hxtc/hex-ui';

<label>
  Amount
  <Input required className="hx:type-data" />
</label>
<Button loading={saving}>{saving ? 'Saving…' : 'Create invoice'}</Button>
```

## Theme

`.dark` or `[data-theme="dark"]` on an ancestor turns on the dark theme. To avoid a flash on load, render
`themeScript` in `<head>`:

```tsx
import { themeScript } from '@hxtc/hex-ui';

<script dangerouslySetInnerHTML={{ __html: themeScript }} />;
```

## Icons

Components draw their own icons. For the app, use [lucide-react](https://lucide.dev): inside `.hx-app`, their stroke
becomes 1.75px automatically.

## Tokens

Every variable is available in CSS: the raw palette (`--hx-color-flame-500`, `--hx-color-neutral-200`…) and the
semantic tokens that follow the theme (`--hx-fg`, `--hx-surface`, `--hx-primary`, `--hx-border`…). In app code,
prefer the semantic tokens.

## Surfaces

The page is Paper (`--hx-bg`); cards, fields and popups are the surface (`--hx-surface`). Everything on the page is a
card on that background: the sidebar, the page header (breadcrumb, title, command bar, search) and the content: a
`DataTable` in a `Panel`, a record in a `DetailView`, a form's fields in a `Panel` or a `Card` (their strong border
keeps them distinct on the surface). Never nest cards: group inside one with sections (`DetailSection`, `FormSection`).

## Page layouts

There is one application layout. In a `SidebarProvider`: a `Sidebar`, a floating card 8px from the window's edges,
with the brand on top (`SidebarBrand` in `SidebarHeader`) and the app-wide commands (theme, account) in its
`SidebarFooter`; then the `SidebarInset`, with a `SidebarInsetHeader` first (the `SidebarTrigger` and the brand: the bar
that opens the drawer below 768px, hidden above). A page goes in the `SidebarInset`, as a `Page` with a `PageHeader`
first and a `PageContent` below. From 768px the `Page` keeps 8px from the window's edges, like the sidebar, so their
tops and bottoms line up; its cards are 16px apart, and 16px from the sidebar.

The `PageHeader` is a `Panel`: a `Breadcrumb`, a `PageHeaderHeading` and the `PageHeaderActions`.

- **List**: `<Page fill>` fills the window; the header holds the title, then the ghost search, a separator and the
  `ghost-primary` create button in the `PageHeaderActions` (see below); `<PageContent width="full">` a `Panel`
  (`hx:h-full hx:p-0`) with the `DataTable`, which scrolls inside.
- **Form**: `<PageHeader sticky>` with the title, then Save, a separator and Cancel; the fields in a `Panel`
  (`hx:p-6`) in a readable `PageContent`. Wrap the `Page` in the `form`.
- **Record**: `<PageHeader sticky>` with the commands, its heading in `hx:sr-only`: the title, the description and
  the image go in the `DetailViewHeader` of the `DetailView`, in a readable `PageContent`.

First in a `Page`, a sticky `PageHeader` also covers the page's padding above it and the gap below it, so content
scrolls out of sight around it.

### The command bar: everything ghost

`PageHeaderActions` is built like a desktop toolbar: no control in it has a fill or a frame at rest, so a list's bar
reads like a record's. Its controls all start on the left, groups split by a `PageHeaderActionSeparator`:

| In the command bar      | Use                                                                              |
| ----------------------- | -------------------------------------------------------------------------------- |
| Commands, filters, menu | `Button variant="ghost" size="sm"` (`iconOnly="mobile"`)                         |
| The main action         | `Button variant="ghost-primary" size="sm"`: Flame text, never a filled button    |
| A search                | `Input variant="ghost" size="sm" type="search"` with a `startIcon`, `hx:sm:w-60` |

On a list: the search, a separator, the create action, a separator, then the other commands (filters, export). A
ghost input shows no frame until it is hovered (the gray of a ghost button) or focused (the full field, border and
halo). These ghost variants belong to command bars only: in a form, a dialog or the content, fields keep their frame
and the main action is a `primary` button.

## Contents

Same API as HexUI_v1, with the hex-ui look. So far:

| Component                                  | Props                                                                                                                                                                                                                 |
| ------------------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `Button`                                   | `variant` (`primary`, `secondary`, `outline`, `ghost`, `ghost-primary`, `ghost-danger`, `danger`), `size` (sm 32 / md 40 / lg 48), `startIcon`, `endIcon`, `loading` (the spinner), `iconOnly` (`true` or `'mobile'`) |
| `Badge`                                    | `variant` (`neutral`, `brand`, `info`, `success`, `warning`, `danger`, `purple`), `dot` (a hexagon), `render`                                                                                                         |
| `Spinner`                                  | `size` (xs 12 → xl 40), `tone` (`accent`, `muted`, `current`), `label`; a Flame arc around a hexagon                                                                                                                  |
| `Skeleton`                                 | `div` props; a 16px bar with a slow shimmer (still under reduced motion), sized with `className`                                                                                                                      |
| `InputNumber`                              | v1 props (`decimalPlaces`, `required`, `showSteppers`, `align`, `min`, `max`, `step`, `locale`, `format`…), plus `size` and a `suffix` block (`CHF`, `%`)                                                             |
| `Input`                                    | `size`, `variant` (`ghost` in a command bar), `startIcon`, `endIcon`; a lock when read-only                                                                                                                           |
| `Table` and parts                          | `density`; rows `selected`, `current`; heads `align`, `sortDirection`, `onSort`; `TableEmpty`, `TableCaption`                                                                                                         |
| `Textarea`                                 | native `textarea` props; same frame and states as `Input`, 3 lines, resizable                                                                                                                                         |
| `Label`                                    | `required` (red asterisk); `htmlFor` or wrapping a control                                                                                                                                                            |
| `Panel`                                    | `render` (change the element); a white card, 6px corners, elevation e1, 8px padding by default                                                                                                                        |
| `Pagination`                               | `page`, `totalPages`, `onPageChange`, `maxVisible` (default 7), localizable labels; `getVisiblePages`                                                                                                                 |
| `DataTable` and parts                      | `ordering` (Django style) / `onOrderingChange`, `pagination` / `onSkipChange`, `rangeLabel`, `showCurrent`; sticky header, loading and empty rows                                                                     |
| `Dialog` and parts                         | Base UI props (`open`, `onOpenChange`, `defaultOpen`…); 6px corners, elevation e3, footer with Cancel left and the action right                                                                                       |
| `Sheet` and parts                          | `side` (`right` default, `left`, `top`, `bottom`), `size` (`sm`, `md`, `lg`, `full`); fixed header and footer around a scrolling `SheetBody`, `SheetCloseButton`                                                      |
| `Select` and parts                         | Base UI props (`items`, `value`, `onValueChange`…); trigger `size` (sm / md / lg, like `Input`); `mobile="sheet"`, `sheetTitle`                                                                                       |
| `Autocomplete` and parts                   | Base UI props (`items`, `filter`, `autoHighlight`…); input `size`, `clearable`; `AutocompleteStatus` with `loading` (the Spinner), `AutocompleteEmpty`                                                                |
| `Menu` and parts                           | items with `variant="danger"`, checkbox and radio items (a hexagon), submenus, `MenuShortcut`; `mobile="sheet"`                                                                                                       |
| `DropdownMenu` and parts                   | the same parts as `Menu`, with shadcn/ui names                                                                                                                                                                        |
| `Checkbox`                                 | Base UI props (`checked`, `indeterminate`, `onCheckedChange`…); Flame when checked, light check                                                                                                                       |
| `Radio`, `RadioGroup`                      | Base UI props (`value`, `defaultValue`, `onValueChange`…); a hexagon, never a circle                                                                                                                                  |
| `Field` and parts                          | `FieldLabel` (the `Label`, `required`), `FieldDescription`, `FieldError` (`match`), `FieldItem`; `FieldRow` (`columns`, `stackBelow`)                                                                                 |
| `FormSection`                              | `title`, `description`; a rule between sections                                                                                                                                                                       |
| `Switch`                                   | Base UI props (`checked`, `onCheckedChange`…); 40×20, the only pill, with a hexagonal thumb                                                                                                                           |
| `Slider`                                   | `label`, `showValue`, `thumbLabels`; a range with an array; hexagonal thumbs                                                                                                                                          |
| `Toggle`, `ToggleGroup`                    | `variant` (`outline`, `subtle`), `size` (32 / 40 / 48); `multiple` on the group                                                                                                                                       |
| `ButtonGroup`                              | `orientation`; attached buttons, a thin line between filled ones                                                                                                                                                      |
| `Combobox` and parts                       | Base UI props (`items`, `multiple`…); `ComboboxInput` (`size`, `clearable`), `ComboboxChips`, `ComboboxTrigger` + `ComboboxSearch`; `mobile="sheet"`                                                                  |
| `Calendar`                                 | `mode` (`single`, `range`), `value` as ISO dates, `min`, `max`, `isDateDisabled`, `numberOfMonths`, `locale`, `weekStartsOn`                                                                                          |
| `DatePicker`, `DateRangePicker`            | ISO `value`, typed as `dd.mm.yyyy`; `size`, `clearable`, `min`, `max`, `name`; range `presets`                                                                                                                        |
| `FileDropzone`, `FileList`, `FileListItem` | `accept`, `multiple`, `maxSize`, `maxFiles`, `onFilesSelected`, `compact`; items `status`, `progress`, `error`, `onRemove`                                                                                            |
| `MessageBar` and parts                     | `intent` (`info`, `success`, `warning`, `danger`), `icon`, `onDismiss`; `MessageBarBody`, `MessageBarTitle`, `MessageBarActions`                                                                                      |
| `ToastProvider`, `useToast`                | Base UI toast manager (`add`, `close`, `promise`…); `type` (`success`, `error`, `warning`, `info`, `loading`), `actionProps`                                                                                          |
| `Tooltip` and parts                        | Base UI props (`delay`, `open`…); `TooltipContent` `side`, `align`; an ink-blue label; `TooltipProvider` for toolbars                                                                                                 |
| `Progress`                                 | `value` (`null`: a sweeping bar), `label`, `showValue`, `size` (`md` 4px, `lg` 8px), `intent`                                                                                                                         |
| `EmptyState`                               | `icon` (in a hexagon), `title`, `description`, `action`                                                                                                                                                               |
| `AlertDialog` and parts                    | Base UI props; like `Dialog` but 448px wide and the veil does not close it; Cancel left, the action right                                                                                                             |
| `Popover` and parts                        | Base UI props; `PopoverContent` `side`, `align`; `PopoverTitle`, `PopoverDescription`, `PopoverClose`                                                                                                                 |
| `ContextMenu` and parts                    | the items of `Menu`, opened by a right click or a long press on `ContextMenuTrigger`                                                                                                                                  |
| `Menubar` and parts                        | `variant` (`default`: a framed bar, `ghost`); `MenubarMenu`, `MenubarTrigger`, `MenubarContent` and the items of `Menu`                                                                                               |
| `Command` and parts                        | Base UI autocomplete props (`items`, `itemToStringValue`…); `CommandInput`, `CommandItem` (`onClick`), `CommandShortcut`, `CommandDialog`                                                                             |
| `Sidebar` and parts                        | `SidebarProvider` (`defaultOpen`, `storageKey`), `collapsible` (`offcanvas`, `icon`, `none`); a floating card, a drawer on mobile; `SidebarBrand`, `SidebarInsetHeader` (the mobile bar)                              |
| `Page`, `PageContent`                      | `fill` (the height of the `SidebarInset`); content `width` (`readable` 768px, `full`)                                                                                                                                 |
| `PageHeader` and parts                     | a `Panel`; `sticky`; `PageHeaderTitle`, `PageHeaderDescription`, `PageHeaderActions` (a ghost toolbar)                                                                                                                |
| `Breadcrumb` and parts                     | `BreadcrumbLink` (`render` for a router link), `BreadcrumbPage`, `BreadcrumbEllipsis`; a Flame slash between levels                                                                                                   |
| `Tabs` and parts                           | Base UI props (`value`, `defaultValue`, `onValueChange`…); the active tab marked by a sliding Flame slash                                                                                                             |
| `Stepper`, `StepperItem`                   | `value`, `onValueChange` (clickable steps), `orientation`, `complete`; items `status`, `description`, `icon`; hexagons                                                                                                |
| `Accordion` and parts                      | Base UI props (`multiple`, `defaultValue`…); a chevron before each title                                                                                                                                              |
| `Collapsible` and parts                    | Base UI props (`open`, `defaultOpen`…); `CollapsibleChevron`, an animated height                                                                                                                                      |
| `Separator`                                | `orientation`; a 1px rule                                                                                                                                                                                             |
| `SafeArea`                                 | `topClassName`, `bottomClassName`; keeps content clear of the notch and the home indicator                                                                                                                            |
| `Card` and parts                           | a `Panel` with `CardHeader`, `CardTitle`, `CardDescription`, `CardAction`, `CardContent`, `CardFooter`                                                                                                                |
| `DetailView` and parts                     | header (`DetailViewImage`, title, description, meta, actions), content or tabs; `DetailSection` (`level`), `DetailList` (`columns`), `DetailItem` (`label`, `value`, `unit`, `span`)                                  |
| `Stat`                                     | `label`, `value` (IBM Plex Mono, h2 size), `description`, `icon`; on a `Panel`                                                                                                                                        |
| `Avatar` and parts                         | `size` (xs 24 → lg 56), `shape` (`hexagon`, `square`); `AvatarImage`, `AvatarFallback`, `AvatarGroup`                                                                                                                 |
| Formats                                    | `formatAmount`, `parseAmount`, `formatDate`, `parseDate`, `formatIban`, `isValidIban`, `formatPhone`, `isValidPostalCode`                                                                                             |
| Hooks                                      | `useTheme`, `themeScript`, `useMediaQuery`, `useDebouncedValue`, `cn`                                                                                                                                                 |

## Development

```bash
npm run dev        # Storybook on :6006
npm test           # unit tests + every story in Chromium with axe
npm run build      # dist/
```

Browsers: Safari 16.4+, Chrome / Edge 111+, Firefox 128+ (those of Tailwind CSS v4).
