# hex-ui

Design system of Hex-Tech business apps. React 19 + Base UI + Tailwind CSS v4, precompiled (`hx:` prefix, `--hx-*`
variables). Tooling and conventions follow the sister libraries `../HexGlass` and `../HexUI_v1`.

When building an app with Hex UI, follow the [application composition guide](README.md#building-a-hex-tech-app).
Use `SidebarInset → Page → PageHeader + PageContent`, with the optional `aside` on `PageContent`.
Follow [Page patterns](README.md#page-patterns) for listings (breadcrumb as title, every command and filter in
the header) and forms (one panel per section, what goes in the aside), and [Form composition](README.md#form-composition)
for form spacing and row placement (no gaps in rows, no steppers on numbers). The
[Form stories](src/components/form-content/Form.stories.tsx) are the reference for composition.
Individual control stories cover their states and interactions.

- **The visual direction is validated: translate it, never reinterpret it.** Source of truth: the brief (colors,
  type, radii, component specs). When a value is not specified, ask rather than invent.
- No circles anywhere: use the hexagon (`hx:shape-hex hx:aspect-hex`). Pill radius is for switches only.
- The theme is the Hex-Tech site's (`../hex-tech`, the user's choice): cool grays, ink blue, Flame `#d4440b`, Public Sans
  and IBM Plex Mono. Text on Flame is light (`#fafafa`), as on the site. Links are Flame 700 (`hx:text-link`), never
  Flame 500 on light.
- Data (amounts, references, dates, IBAN, codes) uses `hx:type-data` (IBM Plex Mono, tabular figures). Swiss formats
  come from `src/lib/swiss.ts`.
- Components only use semantic tokens (`hx:bg-surface`, `hx:text-fg-muted`…), never raw palette values, so dark
  mode follows. New tokens go in `src/styles/index.css`, in both the light and the dark block.
- Contrast for office screens (the user's choice): the apps run on cheap, washed-out monitors where faint tints
  vanish. Keep tints against their background at least: stripes 1.1:1, the page against a panel 1.15:1, borders and
  rules 1.5:1 (1.7:1 on white), field borders 3:1 (WCAG non-text), text 4.5:1. The row hover stays one quiet step
  (about 1.1:1), a veil over the row's color so it is the same on a white row and on a stripe: stronger felt
  intrusive. Check a new or changed token with a contrast calculation, not by eye on a Retina screen.
- Native elements only (`button`, `a`, `input`, `label`, `fieldset/legend`). Hexagonal controls draw their focus ring
  around the shape: `outline` and `box-shadow` follow the box, not the hexagon.
- **Components mirror HexUI_v1**: same component list, same names and props (`startIcon`, `endIcon`, `loading`,
  `iconOnly`…), one folder + one `.stories.tsx` each. Only the look comes from the brief. Build them one at a time,
  when the user asks: so far `Autocomplete`, `Badge`, `Button`, `ButtonGroup`, `Calendar`, `Checkbox`, `Combobox`, `DataTable`,
  `DatePicker` (with `DateRangePicker`), `Dialog`, `DropdownMenu`, `Field`, `FileUpload`, `FormContent`, `FormSection`, `Input`, `InputNumber`, `Label`, `Menu`,
  `Pagination`, `Panel`, `Radio`, `Select`, `Sheet`, `Skeleton`, `Slider`, `Spinner`, `Switch`, `Table`, `Textarea`,
  `Toggle`, `MessageBar`, `Toast`, `Tooltip`, `Progress`, `EmptyState`, `AlertDialog`, `Popover`, `ContextMenu`,
  `Menubar`, `Command`,
  `Sidebar`, `PageHeader`, `Breadcrumb`, `Tabs`, `Stepper`, `Accordion`, `Collapsible`, `Separator`, `SafeArea`, `Card`,
  `DetailView`, `Stat` and `Avatar`.
- Beyond HexUI_v1 (the user's choice, taken from the Bismuth app): `Page` and `PageContent` (page layouts),
  `SidebarBrand`, `SidebarInsetHeader` (the mobile bar), `DetailSection` `level`. Taken from hex-desk, which hex-ui
  is to replace: `FilterMenu`, with a fixed width (the user's choice: a filter that grows pushes its neighbors), and
  `ActionBar`, only for lists whose rows can be checked. `OverflowActions` folds toolbar commands into a `…` menu on
  phones, the user's request: each `OverflowAction` draws itself as a button or a menu item from a context, so the
  commands are written once.
- Taken from hex-desk too: hovers and presses on what has no background of its own use the translucent
  `--hx-fill-hover` / `--hx-fill-pressed` (ghost buttons, menu items, the sidebar, calendar days…), never the opaque
  `--hx-surface-hover`, kept for backgrounds that stay (a neutral badge, a thumbnail). Menus (e2) and dialogs (e3)
  have a 1px hairline in light as in dark, so their edge holds on a white page. Panels, the detail view, the sidebar
  and the menubar (e1) have only that hairline, no shadow.
- Cursor (the user's choice, as on the desktop): the arrow everywhere, buttons, filters, menu items and clickable
  rows included; their hover says they can be clicked. Only links that look like links keep the hand (a rule on
  `a[href]` in the base layer): a link dressed as a button, a menu item or a sidebar entry takes the arrow with
  `hx:cursor-default`. Never add `hx:cursor-pointer`.
- One application layout only (the user's choice): no `AppHeader`, no attached or inset sidebar. The sidebar is a
  floating card 8px from the window's edges, holding the brand and the app-wide commands; the `Page` keeps 8px from the
  edges too, 16px between its cards and from the sidebar. Below 768px it keeps 8px from the edges and 12px between its
  cards, below the white bar (the user's choice: cards edge to edge, square and flat, were tried, and blended into the
  page). The `PageHeader` is a `Panel`: breadcrumb,
  title (hidden on a record, whose `DetailView` shows it), command bar. Don't bring the other variants back.
- Sidebar menu icons are 16px and all Flame (`--hx-primary-soft-fg`), as in hex-desk; gray only when the item is disabled.
  The collapsible chevron stays gray.
- The command bar is all ghost (the user's choice): `ghost` buttons, the main action in `ghost-primary` (never a filled
  `primary` there), a search in `Input variant="ghost"`, groups split by separators, all on the left. These ghost
  variants keep the toolbar compact. Form fields keep their frames. Save and Cancel can use `ghost` in
  `PageHeaderActions`. Use filled `primary` for actions such as dialog confirmations.
- Hexagon and Slash are not public components (the user's choice): each component that needs one draws it itself.
- Button variants (the user's choice): `primary`, `secondary`, `outline`, `ghost`, `ghost-primary` (Flame text, no fill),
  `ghost-danger` (red text, no fill), `danger` (filled). No outlined Flame or red buttons (v1's `primary-soft`,
  `primary-outline`, the outlined `danger` are gone).
- Buttons use `hx:rounded-button` (3px), fields `hx:rounded-sm` (4px): the user's choice, it overrides the brief.
- Tables follow hex-desk (the user's choice): no lines between rows but alternating colors (`--hx-table-stripe`),
  rows with rounded ends inset 8px in their panel. A row that opens on click takes a quiet veil under the pointer
  (`--hx-table-row-hover`; a pale Flame hover was tried, and dropped). The row opened last stays pale Flame
  (`--hx-primary-soft`), the same under the pointer (the user's choice: a Flame bar on its left, then a flash that
  faded out, were tried). A selected
  (checked) row is all Flame (`--hx-table-row-selected`) with white text, icons and status dots, as in hex-desk;
  badges keep their colors. The header has no band, in light and dark: 13px medium titles in `--hx-fg-secondary` (the sorted one in `--hx-fg`,
  semibold), a short line between them, over a `--hx-border` rule; larger than hex-desk's (40px, 36px compact). Sort
  arrows always show, both gray until the column sorts. No `--hx-fg-muted` text in a table or its footer:
  `--hx-fg-secondary` at the lightest. A table of fields in a form has `striped={false}`: no alternating colors
  behind fields. The rules live in `.hx-table` in index.css.
- Pagination: the current page is a `primary` (Flame) button (the user's choice).
- Danger and error are red (`#b91c1c`, the user's choice): it overrides the brief's bordeaux.
- No cube loader (the user's choice): loading is the `Spinner` (Flame arc around a hexagon), also used by `Button`.
- Dialog footers: Cancel is a `ghost` button on the left, the action on the right; `danger` (filled) only there.
- Radii (the user's choice, it overrides the brief's 8px for modals and drawers): anything attached to a screen edge
  (Sheet) is square; every floating container (Panel, Dialog, menus, popovers) is 6px
  (`hx:rounded-md`); controls stay at 2px (badge), 3px (button), 4px (field).
- A card is the `Panel` component (stories included), never an ad hoc `rounded-md bg-surface shadow-e1` div.
- Surfaces (the user's choice, see the README's Surfaces section): every block is a card on the page background: the
  sidebar, the page header, the content (forms included); cards never nest, sections group inside one.
- Fields keep the text size of the rest of the interface on phones too (the user's choice): never 16px to avoid the
  iOS zoom on focus; apps call `preventInputZoom()` instead (see the README's Installation).
- Every visible label is the `Label` component (stories included), linked with `htmlFor`; never a bare `<span>` or
  `<label>`.
- Every component has a `.stories.tsx`. `npm test` runs unit tests and every story in Chromium with axe, in light and
  in dark (a violation fails). `vitest.config.ts` must keep extending `.storybook/vite.config.ts`: without Tailwind, axe checks unstyled
  components. The contrast exemptions (light text on Flame, disabled text) are in `.storybook/preview.tsx`. Everything
  is written in English: code, comments, stories, docs and UI text.
- Before handing work back: `npm run typecheck && npm run lint && npm test && npm run build`.
