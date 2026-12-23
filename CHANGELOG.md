# Changelog

All notable changes to this project are documented in this file. The format follows
[Keep a Changelog](https://keepachangelog.com/en/1.1.0/) and the project uses [Semantic Versioning](https://semver.org).

## [Unreleased]

### Fixed

- `Table`, `DataTable`, `SheetBody` and `DetailViewContent` can be scrolled with the keyboard in every browser: Tab
  reaches the area when it overflows and holds nothing to focus.
- `SidebarBrand` keeps its accessible name when the sidebar folds to icons.
- `MenuLinkItem` has the color of the other items, without an underline, also in an app without Tailwind's base styles.
- `OverflowActions`: a group whose only action is `pinned` no longer leaves a stray line in the `…` menu.

## [1.2.1] - 2026-12-22

### Changed

- Panels, the detail view, the sidebar and the menubar lose their shadow and keep only their hairline border.
- `Page` on mobile: 12px between cards instead of 8px, the edges still 8px.

### Fixed

- A sticky `PageHeader` no longer hides the top border of the card below it.

## [1.2.0] - 2026-12-22

### Added

- `FilterMenu`: a filter of a list in its toolbar, with a fixed width; pale Flame with its value while it filters, and
  a × that removes it. From 9 options, a search field at the top of its list (`searchable`, `searchPlaceholder`,
  `emptyLabel`).
- `ActionBar` and `ActionBarAction`: the commands for the checked rows of a list, floating at the bottom of the
  screen.
- `OverflowActions`, `OverflowAction` and `OverflowSeparator`: toolbar commands written once, ghost buttons on a wide
  screen and a `…` menu on a phone, opened as a sheet from the bottom. `pinned` keeps a command as a button on a
  phone, `triggerText` writes a word beside the dots.
- `MenuLinkItem`: a menu item that is a link.
- `DataTable` `resizable`: the user resizes a column from the right edge of its title, by dragging or with the arrow
  keys, and fits it to its content with a double-click or Enter. `resizeLabel` names the handles. `storageKey` keeps
  the widths across visits, dropped when the columns change; `resetDataTableColumnWidths` restores the defaults.
- `DataTable` `columnBorders`: vertical lines between the columns. Off by default.
- `Table` and `DataTable` `striped`: `false` turns off the alternating row colors, for a table of fields in a form.
- `Sidebar` `resizable`: the user resizes the sidebar from its edge, by dragging or with the arrow keys, and returns to
  the default width with a double-click or Enter. `SidebarProvider` `storageKey` also saves the width. `resizeLabel`
  names the handle. Off by default.
- `preventInputZoom()`: on iOS only, stops the zoom into a focused field whose text is under 16px, while still letting
  the user pinch to zoom.
- Fill tokens for hovers on transparent backgrounds: `--hx-fill-hover` and `--hx-fill-pressed`.

### Changed

- **Breaking.** `DataTable` sorts by column and direction: `sorting={{ sort, direction }}` and `onSortingChange`
  (`DataTableSorting`, generic over the field names) replace the Django-style `ordering` string and
  `onOrderingChange`, and `nextSorting` replaces `nextOrdering`.
- Tables follow hex-desk: alternating row colors instead of lines between rows, rows with rounded ends, a quiet veil
  under the pointer, a header without a band. A row with an `onClick` opens with Tab and Enter too.
- Table rows: a checked row (`selected`) is all Flame with white text, icons and status dots; badges keep their
  colors. The row opened last (`current`, `showCurrent`) is pale Flame, and the table scrolls to it on the way back.
- `DataTable`: a line under the last row, and `emptyText` centered in the whole visible area below the header.
- `Pagination`, and so `DataTable`: on mobile, `page / totalPages` between the arrows replaces the page numbers.
- `Page` on mobile: 8px from the edges and 8px between cards.
- Text fields keep the interface's text size on phones; call `preventInputZoom()` instead of enlarging them.
- Pointer: the arrow on buttons, rows, tabs and menu items, as on macOS; the hand only on text links.
- `Sidebar`: menu icons in Flame at 16px, group titles in sentence case as small semibold text, and its edge drawn
  like a `Panel`'s.
- Menus, popovers and dialogs get a hairline outline in the light theme.
- Theme: stronger subtle tints and borders for low-quality screens, lighter muted text in dark, secondary text as the
  lightest color in tables, a lighter stripe in light.

### Fixed

- `DataTable`: the line under the header shows in Safari and other WebKit browsers.
- `Combobox` and `Autocomplete` stories wait for their list to close before the accessibility check, which failed now
  and then under load.

## [1.1.0] - 2026-12-11

### Added

- `DetailList` `fit`: the columns follow the width of the details, up to `columns`, and a detail wider than half the
  list takes a whole row. Off by default.
- `DetailList` and `DetailItem` `inline`: the value follows its label on one line; a text wraps under the label, other
  content keeps its own column. Off by default.
- `DetailList` `pack`: gives a long detail the columns it needs, moves a later short one up into the row it would
  leave half empty, and takes the number of columns, up to `columns`, with the fewest rows. The details are reordered
  in the page, so screen readers follow the order shown. Off by default.

### Changed

- `DetailItem`: the value stands out from its label: 14 / 500 under a 12 / 400 muted label, instead of 14 / 400
  under a 13 / 500 label. The unit takes the value's color.

## [1.0.0] - 2026-12-10

hex-ui replaces HexUI_v1, archived under the `archive/v1` tag; versions 0.x belong to that library.

### Added

- Design tokens: warm neutrals, Flame, statuses, Geist / Geist Mono type scale, radii, elevation, light and dark themes.
- Swiss formatters: `formatAmount`, `parseAmount`, `formatDate`, `parseDate`, `formatIban`, `isValidIban`,
  `formatPhone`, `isValidPostalCode`.
- `Button` and `Input`, with the same API as HexUI_v1 (`startIcon`, `endIcon`, `loading`, `iconOnly`) and the hex-ui
  look: 7 variants, sizes 32 / 40 / 48, a spinner while loading, a lock on read-only inputs.
- `Spinner`, with the same API as HexUI_v1 (`size`, `tone`, `label`): a Flame arc running around a hexagon.
- `InputNumber`, with the same API as HexUI_v1 (`decimalPlaces`, `required`, `showSteppers`, `align`) plus `size` and
  a `suffix` block: values in Geist Mono, Swiss grouping with `locale="de-CH"`.
- `Label`, with the same API as HexUI_v1 (`required`): 13 / 500 Graphite, linked with `htmlFor` or wrapping a control.
- `Textarea`, with the same API as HexUI_v1: the `Input` frame and states, 3 lines high, resizable vertically.
- `Button` corners are 3px (`hx:rounded-button`, a new radius token), one pixel tighter than fields.
- `Button` pressed state: a slight scale-down (97%) instead of a 1px push and an inset bar at the top.
- `Button` `primary-soft` renamed `primary-outline`, and built like `danger`, on the surface with a light Flame border that darkens on hover.
- `Checkbox`, with the same API as HexUI_v1: 16px, 2px corners, Flame when checked with an Ink check, indeterminate state.
- `Radio` and `RadioGroup`, with the same API as HexUI_v1: a hexagon instead of a circle, with a hexagonal dot and a
  focus ring that follows the shape.
- `Panel`, with the same API as HexUI_v1 (`render`): a white card with 6px corners and elevation e1. Stories use it
  in place of their ad hoc cards.
- `Table` (`TableHeader`, `TableBody`, `TableFooter`, `TableRow`, `TableHead`, `TableCell`, `TableCaption`,
  `TableEmpty`), with the same API as HexUI_v1: an Ink header band in light (Paper titles and rule over no
  background in dark), sortable columns, selected rows in pale Flame, a Flame bar on the current row, compact density.
- `Pagination`, with the same API as HexUI_v1: 32px buttons, the current page in Ink, numbers in Geist Mono.
  `getVisiblePages` now never exceeds `maxVisible` (ellipses included) and shows a page rather than an ellipsis that
  would hide only one; `maxVisible` defaults to 7.
- `DataTable`, with the same API as HexUI_v1: sticky header, Django-style `ordering`, skip/limit pagination with a
  `1–10 of 87` range (`rangeLabel`), loading and empty rows, `showCurrent`. In dark, the table header now uses the
  surface color so a sticky header hides the rows below it.
- `Skeleton`, with the same API as HexUI_v1: a shimmering placeholder on the new `--hx-skeleton` tokens, still under
  reduced motion. `DataTable` loading rows now use it.
- `Badge`, with the same API as HexUI_v1: 2px corners, the brief's status colors, a hexagonal `dot`. The `purple`
  variant uses new `--hx-purple-*` tokens, outside the brief.
- `Dialog`, with the same API as HexUI_v1: 8px corners and elevation e3 (the brief's modal), title in h3, and the
  `hx-app` base on the popup so a portaled dialog keeps Geist and the icon stroke.
- `Sheet`, with the same API as HexUI_v1: square corners and elevation e3, header
  and footer separated by a rule around a scrolling body, and the `hx-app` base on the panel.
- `Dialog` corners go from 8px to 6px, like `Panel`: every floating container is 6px, edge-attached ones are square.
- `Select`, `Menu` and `DropdownMenu`, with the same API as HexUI_v1. Popups are floating containers (6px, elevation
  e2) and open as a square bottom sheet on mobile with `mobile="sheet"`. The select trigger is a field (40px, with
  `size`); checks are Flame, the radio item is a hexagon. Adds the internal `CheckIcon` and `ChevronDownIcon`.
- `Autocomplete`, with the same API as HexUI_v1: the input is a field (40px, with `size`) with a clear button, the
  popup a floating container (6px, e2), and `AutocompleteStatus` shows the `Spinner` while loading.
- Theme of the Hex-Tech site: cool gray neutrals, an ink blue (`--hx-color-ink-blue`), Flame `#d4440b` with light text
  on it, Public Sans and IBM Plex Mono in place of Geist. Field focus: an Ink border and a 3px Flame 200 halo. The primary
  button darkens to Flame 700 on hover. Token names are unchanged.
- Form components, with the same API as HexUI_v1: `Field` (and `FieldLabel`, `FieldDescription`, `FieldError`,
  `FieldItem`, `FieldRow`), `FormSection`, `Switch` (a pill with a hexagonal thumb), `Slider` (hexagonal thumbs),
  `Toggle` and `ToggleGroup`, `ButtonGroup`, `Combobox` (input, chips, or trigger with a search in the popup),
  `Calendar`, `DatePicker` and `DateRangePicker` (typed as `dd.mm.yyyy`, ISO values), `FileDropzone`, `FileList` and
  `FileListItem`. Adds the internal `CalendarIcon`, `SearchIcon` (a hexagonal lens), `UploadIcon` and `FileIcon`, and
  ISO date helpers (`src/lib/date.ts`).
- Feedback components, with the same API as HexUI_v1: `MessageBar` (status colors, never the orange), `ToastProvider`
  and `useToast` (a stack at the bottom right, 6px corners, e2), `Tooltip` (an ink-blue label), `Progress` (2px
  corners, a sweeping bar for an unknown duration) and `EmptyState` (the icon in a hexagon). Status icons are drawn
  in a hexagon instead of a circle. `FileListItem` now uses `Progress`.
- Overlay components, with the same API as HexUI_v1: `AlertDialog` (built on the `Dialog` look, 448px, the veil does
  not close it), `Popover` (a floating container, 6px, e2), `ContextMenu` and `Menubar` (the items of `Menu`; menubar
  triggers are ghost buttons) and `Command` with `CommandDialog` (a palette near the top of the screen, shortcuts in
  IBM Plex Mono).
- Navigation and structure components, with the same API as HexUI_v1: `AppHeader` (the surface with a rule, as on the
  Hex-Tech site), `Sidebar` (a Flame bar on the active item, section titles in the label style, a drawer on mobile),
  `PageHeader` (the title in the h2 size), `Breadcrumb` and `Tabs` (the Flame slash at 60°, as a separator and as the
  active tab's underline), `Stepper` (hexagons instead of circles), `Accordion`, `Collapsible`, `Separator` and
  `SafeArea`. Adds the `--hx-header-height` and `--hx-header-offset` layout variables. The stepper list no longer
  carries `aria-orientation`, which a list does not allow.
- `AppHeader` becomes an Ink band (`#18181b`, light text, a rule in dark), on new `--hx-header*` tokens. `Button` gets the
  `header` variant of HexUI_v1 for its buttons (light text, translucent white on hover, a light focus outline); a
  `SidebarTrigger` inside an `AppHeader` takes it on its own.
- The table header band goes from ink blue to Ink (`#18181b`) in light, like the `AppHeader`; dark is unchanged.
- Danger and error go from bordeaux to red (`#b91c1c`, hover `#991b1b`; light tints of red), in light and dark:
  danger buttons, menu items, field errors, the required asterisk, error badges and messages.
- Field focus halo in dark: Flame at 70% instead of 40%, which barely showed on the dark surface.
- Data display components, with the same API as HexUI_v1: `Card` (a `Panel` with a header, content and footer),
  `DetailView` (a record with sections or tabs; labels in the `Label` style, an empty value shows a dash), `Stat` (the
  value in IBM Plex Mono at the h2 size) and `Avatar` (initials in pale Flame; `shape` is `hexagon` or `square`, in
  place of v1's `circle`; `AvatarGroup` outlines each avatar with a surface-colored hexagon). Adds the internal
  `ExpandIcon` and the `--hx-overlay-fg` token. hex-ui now has every component of HexUI_v1.
- `DataTable`: the scrolling area is positioned, so the rows' `sr-only` labels no longer make the page scroll past a
  full-height table.
- Table header in dark: a band one step above the surface (`#212c3a`) over a `--hx-border` rule, in place of no
  background over a near-white rule.
- Page layouts, beyond HexUI_v1: `Page` (the page's padding; `fill` for a full-height list) and `PageContent` (a
  readable 768px column, or `full`). A sticky `PageHeader` first in a `Page` covers its padding.
- `SidebarBrand`: the logo and name at the top of a sidebar, the name hidden when it folds to icons.
- `SidebarInsetHeader` `mobileOnly`: a bar below 768px for the `SidebarTrigger` in an app without an `AppHeader`, on
  the page background; it sets `--hx-header-offset` so page headers stick below it.
- `DetailSection` `level`: an h2 title in a `DetailView` without a header, below the page's h1.
- `DetailViewContent` draws its top rule only below a header, not first in the `DetailView`.
- Table header in light: the surface with muted titles (`--hx-fg-muted`) over a `--hx-border` rule, in place of the
  Ink band.
- `Pagination`: the current page in Flame (`primary`) instead of Ink.
- `label` type: letter spacing from 0.06em to 0.04em.
- Table: the sort icon of the sorted column in Flame.
- Muted and placeholder text in dark: `#9ba5b2` instead of `#8a95a3` (6.3:1 on a card instead of 5.2:1).
- One application layout (breaking): the sidebar is always a floating card (`Sidebar` loses `variant`; the `sidebar`
  and `inset` variants are gone), 8px from the window's edges; `--hx-sidebar-width` is now the card's width.
  `AppHeader`, its parts, `Button variant="header"` and the `--hx-header*` color tokens are removed; the brand heads the
  sidebar. `SidebarInsetHeader` is the mobile bar only (it loses `variant` and `mobileOnly`).
- `PageHeader` is a `Panel` (breadcrumb, heading, command bar); `PageHeaderActions` loses its rule and `sticky`, and
  its first ghost button's icon lines up with the breadcrumb. A sticky `PageHeader` also covers the gap below it.
- `Page`: 8px from the window's edges from 768px (16px below), 16px between cards (`gap-4`, `PageContent` too).
- Ghost controls for the command bar: `Button variant="ghost-primary"` (Flame text, no fill) for its main action, and
  `Input variant="ghost"` (no frame at rest, the gray of a ghost button on hover, the full field on focus) for its
  search. `PageHeaderActions` lines a first ghost input up with the breadcrumb, like a ghost button.
- `Button` variants (breaking): `primary-outline` and the outlined `danger` are removed, `danger-solid` is renamed
  `danger`, and `ghost-danger` (red text, no fill) joins `ghost-primary` for destructive commands.
- Safe areas: the `SidebarProvider` is a `SafeArea`, whose sticky top band in the page color hides what scrolls under
  the status bar. The `SidebarInsetHeader`, the sidebar, sticky page headers (`--hx-header-offset`), side sheets, the
  mobile sidebar and toasts follow the insets. The `SafeArea` content is now a flex column.
- Internal icons redrawn on Phosphor's regular weight (1.5 stroke on the 24 grid), to match `@phosphor-icons/react`;
  hexagons still replace circles.
- Text fields are 16px on touch screens inside `.hx-app`, so iOS no longer zooms into a field when it gets focus.
- Date and time fields on iOS lose their native look inside `.hx-app`, so they keep the field's size and left-aligned value.

[Unreleased]: https://github.com/noah-bar/HexUI/compare/v1.2.1...develop
[1.2.1]: https://github.com/noah-bar/HexUI/compare/v1.2.0...v1.2.1
[1.2.0]: https://github.com/noah-bar/HexUI/compare/v1.1.0...v1.2.0
[1.1.0]: https://github.com/noah-bar/HexUI/compare/v1.0.0...v1.1.0
[1.0.0]: https://github.com/noah-bar/HexUI/releases/tag/v1.0.0
