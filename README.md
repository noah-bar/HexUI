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

Call `preventInputZoom()` once in the entry point, before rendering. iOS zooms into a field whose text is under 16px
when it takes focus; hex-ui's fields keep the sizes of the rest of the interface, so on iOS only it adds
`maximum-scale=1` to the viewport, which stops that zoom while still letting the user pinch to zoom. Don't enlarge
fields to 16px on phones instead.

```ts
// main.tsx
import { preventInputZoom } from '@hxtc/hex-ui';

preventInputZoom();
createRoot(document.getElementById('root')!).render(<App />);
```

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

Components draw their own icons, on the geometry of [Phosphor](https://phosphoricons.com)'s regular weight. For the
app, use [@phosphor-icons/react](https://github.com/phosphor-icons/react) at its default weight. Apps still on
lucide-react keep working: inside `.hx-app`, their stroke becomes 1.75px automatically.

## Tokens

Every variable is available in CSS: the raw palette (`--hx-color-flame-500`, `--hx-color-neutral-200`…) and the
semantic tokens that follow the theme (`--hx-fg`, `--hx-surface`, `--hx-primary`, `--hx-border`…). In app code,
prefer the semantic tokens. For the hover and press of something with no background of its own (a ghost button, a
menu item, a custom list row), use the translucent `--hx-fill-hover` and `--hx-fill-pressed`: they show the same on
white, on a table stripe or on the gray page. `--hx-surface-hover` is opaque, for backgrounds that stay.

## Surfaces

The page is Paper (`--hx-bg`); cards, fields and popups are the surface (`--hx-surface`). Everything on the page is a
card on that background: the sidebar, the page header (breadcrumb, title, command bar, search) and the content: a
`DataTable` in a `Panel`, a record in a `DetailView`, a form's fields in a `Panel` or a `Card` (their strong border
keeps them distinct on the surface). Never nest cards: group inside one with sections (`DetailSection`, `FormSection`).

## Building a Hex-Tech app

### Application shell

Compose the shell with `SidebarProvider`, `Sidebar` and `SidebarInset`. Use the floating sidebar for application
navigation. Put the brand in `SidebarHeader`, scrollable navigation groups in `SidebarContent` and app-wide
commands such as theme and account in `SidebarFooter`. A shared resource such as a standards library can also
live in the sidebar. Render `SidebarInsetHeader` first inside `SidebarInset`, with the brand and `SidebarTrigger`
for the mobile drawer below 768px.

Inside the inset, use the same `Page` composition for listings, records and forms. Put `PageHeader` first and
`PageContent` below it. From 768px, `Page` keeps 8px from the window's edges and 16px between its cards.
Below 768px, a small margin still sets the cards apart from the page: 8px from the edges and 12px between them, below
the white bar on top. Use sibling `Panel` components for independent blocks and `FormSection` or `DetailSection`
to group related information within a panel.

### Size and scroll behavior

| Need                                                                     | Composition                                  |
| ------------------------------------------------------------------------ | -------------------------------------------- |
| Content that grows and scrolls with the page                             | `<Page>`                                     |
| Content that fills the available viewport height below the mobile header | `<Page fill>` inside `SidebarInset`          |
| Main column aligned left and capped at 768px                             | `<PageContent>` (default `width="readable"`) |
| Main column that uses all available width                                | `<PageContent width="full">`                 |

`fill` controls height and `width` controls the main column. Use them together for a full-height listing. Give the
table panel the remaining height with `hx:h-full hx:p-0` so the `DataTable` can scroll inside it.

```tsx
<Page fill>
  <PageHeader>{/* Breadcrumb and PageHeaderActions */}</PageHeader>
  <PageContent width="full">
    <Panel className="hx:h-full hx:p-0">
      <DataTable>{/* Table header and body */}</DataTable>
    </Panel>
  </PageContent>
</Page>
```

### Supplementary panel

Pass one or more main panels as `PageContent` children and supplementary content as `aside`. Use it for content
that helps with the current task, such as an inspection summary, a form section index or related records.
With `width="readable"`, the main column keeps its 768px cap with or without the aside. At 69rem of available
**content width** (1,104px at standard sizing), the aside sits to the right in a 20rem column with a 1rem gap.
With `width="full"`, it does so from 56rem (896px), which leaves the main column at least 35rem.
Below that threshold it stacks underneath, as wide as the main column. The threshold follows the content container,
so changing the sidebar width can change the arrangement at the same viewport size. Set `hideAsideOnMobile` to hide the aside below
768px of **viewport width**. Keep required fields, actions and essential information in the main column.

In a `fill` page, set `scrollAside` to keep the aside beside the main column while its card scrolls inside, instead
of growing past the bottom of the page. Pass a single card, such as a `DetailView` or a `Panel`, as the aside.
When the aside stacks underneath, the main column and the aside scroll together below the page header.

Set `asideAfter` to place the aside among the main column's children once stacked: `asideAfter={0}` puts it
first, above a long document preview, and `asideAfter={1}` puts it after the first card, such as a form's billing
section between its details and its lines. Reading order follows. Beside the main column, the aside stays on the
right, alongside every card. Each child of the main column then takes its own row: in a `fill` page, give it a
single child.

### Page patterns

- **Listing.** The breadcrumb is the title: put it on the first row, starting with a home icon link, and keep the
  `PageHeaderHeading` visually hidden with `hx:sr-only`. Do not show a visible title on a listing. Put every command
  on the second row, in `PageHeaderActions`, on the left: search, filters, reset, creation, then other commands such
  as export, with `PageHeaderActionSeparator` between groups. Do not add a filter bar, tabs or another toolbar
  between the header and the table: everything the user acts on is in the header. Use `DataTable` for server data,
  with application-controlled sorting and pagination, in a full-height `Panel`. Choose compact density for
  data-heavy screens, right-align amounts, show status labels with their colors. The whole row opens the record: give
  `DataTableRow` an `onClick` that navigates to it (Tab and Enter open it too), with `value` and the table's
  `showCurrent`, so the row stays pale Flame on the way back and the user finds their place. Don't make the name a link. A `resizable` table gets a
  `storageKey` (“devices”), so the widths the user set come back on the next visit.
- **Listing filters.** Make each filter with one choice a `FilterMenu`: `label` names what it filters on
  (“Company”), `value` is `null` while it does not filter. Unfiltered, it looks like a ghost `Select`; filtering, it
  turns pale Flame with “Company: Bachem AG” and a × that removes it. Its width is fixed (176px, or a `className`
  such as `hx:w-56` for longer values) so the filters never move as they change; a longer value is cut and shown
  whole on hover. When several filters can be active, add a `ghost` Reset button after
  them, shown only while something is filtered. A filter with many grouped choices (statuses of several kinds)
  opens a `Popover` with the groups in columns, rather than a long `Select`. Keep the filters in the URL so a link
  or the back button restores them.
- **Listing filters on narrow screens.** When the toolbar is too narrow for the fixed-width filters and the commands
  on one row (about 1110px for four filters), measured on the toolbar itself with a `ResizeObserver` rather than on
  the window, since the sidebar beside it can be resized, replace the inline filters and their Reset button with a
  `ghost` `size="sm"` Filters button with a funnel icon and its text. It is tinted like an active filter while any
  filter applies, and shows how many. Put it on the first row, right after the search and a
  `PageHeaderActionSeparator`; break the row after it with a full-width element (`hx:basis-full`) so creation and
  export go on a second row, with their text, since there is room. The button opens a `Sheet side="right" size="sm"`:
  a header with the title and `SheetCloseButton`, a `SheetBody` with each filter as a framed `Select` in a `FormField`
  with its label (`SelectContent mobile="sheet"`, the field name as `sheetTitle`), and a footer with Reset on the left
  and a primary button that closes the sheet on the result (“Show 324 devices”). Filters apply as soon as they change,
  as inline. In the sheet, grouped choices become one `Select` with `SelectGroup`s instead of the `Popover` columns.
- **Bulk actions.** When rows can be checked (a `Checkbox` per row, the row `selected`), render an `ActionBar` right
  after the table, only while something is checked: “3 selected”, a `detail` such as the sum of their amounts, then
  an `ActionBarAction` per command on them all (Plan the inspection, Export, Archive, Delete last with
  `variant="danger"`). It floats at the bottom of the screen while the list scrolls. Show the label of the one or
  two commands used the most (`showLabel`); the others have it in a tooltip. Its × unchecks everything. A command
  for one row stays in that row; a command for the whole list stays in the `PageHeader`. Without checkboxes, there
  is no `ActionBar`.
- **Commands on a phone.** Wrap the commands of a `PageHeaderActions` that can wait in `OverflowActions`, as an
  `OverflowAction` each (`icon`, `label`, `showLabel` for the main one, `variant` `primary` or `danger`, a link in
  `render`), with an `OverflowSeparator` between groups: buttons on a wide screen, a `…` menu below 768px. Keep
  outside it the search and the filters; a command used on a phone all the time, such as a scan, is `pinned`: it
  stays a button, before the `…`. On a phone, the menu opens as a sheet from the bottom
  (`sheetTitle` heads it).
- **Record.** Use `PageHeader sticky` when commands should remain available during scrolling. If `DetailView`
  carries the visible title and description, keep the page heading visually hidden in the header. Use
  `DetailSection` and `DetailList` for related fields, and sibling panels or an `aside` when related information
  should be visible alongside the record.
- **Form.** Wrap `Page` in the actual form so Save in `PageHeaderActions` can submit it. Use
  `PageHeader sticky` on long forms and a readable `PageContent`. Give each `FormSection` its own `FormContent`,
  so each section is a panel; this applies in the main column and in the aside alike. `FormContent` sets 24px of
  padding and 24px between its direct rows or sections. Put fields and groups of controls in `FormRow`, and use
  `FormField` for a label and an application validation error. Save and Cancel can use `ghost` in the command bar.
- **Form aside.** Use the `aside` of `PageContent` for short, supplementary sections, such as a photo, a cycle or
  settings, with `asideAfter={1}` so they follow the first section once stacked. Keep required fields and fields
  meant for writing, such as a remark or a description, in the main column, where they have room. Put several
  aside panels in a column with the gap of the main column (`hx:flex hx:flex-col hx:gap-3 hx:md:gap-4`).

### Form composition

Use this structure inside the actual form. For a page, place `FormContent` inside the readable `PageContent`
and wrap `Page` in the form so the toolbar's submit button can reach it.

```tsx
<FormContent>
  <FormSection title="Address">
    <FormRow>
      <FormField label="Street">
        <Input name="street" />
      </FormField>
    </FormRow>
    <FormRow>
      <FormField label="Postal code" span={1}>
        <Input name="postalCode" />
      </FormField>
      <FormField label="City" span={2}>
        <Input name="city" />
      </FormField>
    </FormRow>
  </FormSection>
</FormContent>
```

- **Full width.** Put each field or control group in a `FormRow`. A direct child fills the row. Use `columns={4}` on `FormRow` to opt into four columns. The default is three.
  A simple form can put its rows directly in `FormContent`. Use `FormSection` when rows need a shared heading.
- **Shared rows.** Set `span` on `FormField` to split the row. Use `start` to place a field
  in an explicit column. Both values range from 1 to the row’s column count. Write the items in reading order and
  start a new row when they do not fit.
- **No gaps.** Fill every row. When a row has fewer fields than columns, widen the field that benefits most, such
  as a long name or a select with long options, rather than leave an empty column. For two fields that share a row
  equally (one and a half columns each), use `columns={4}` on the `FormRow` and `span={2}` on both fields.
- **Numbers.** Use `InputNumber` with its unit as `suffix`. Leave `showSteppers` off in forms: values are typed.
- **Tables of fields.** A `Table` in a form (values entered per row and column) has `striped={false}`: the fields
  already mark each row, and alternating colors behind them add noise. Below 640px, where its fields get too narrow,
  show each row as a group instead: its label as a `legend`, then its fields side by side in `FormField`s.
- **Control groups.** Use `FormRowItem` with the same `span` and `start` props to place a radio group, a
  labeled checkbox or any block that has its own structure. Keep related options together in one cell.
- **Narrow containers.** Below 32rem of available row width, all blocks stack at full width in JSX order.
  The layout follows the width of the form, including when it sits beside an aside.
- **Errors and spacing.** Pass the application's message as `FormField error`. The message is linked to
  the control, and neighboring blocks stay aligned at the top. Use the built-in spacing of
  `FormContent`, `FormSection` and `FormRow` for consistent forms across pages.

The [Form stories](src/components/form-content/Form.stories.tsx) show both widths, rows without gaps, equal
halves in four columns, the inline error, and radio and checkbox placement.

### PageHeader commands

| Command                          | Variant                                                                                |
| -------------------------------- | -------------------------------------------------------------------------------------- |
| Standard command or filter       | `Button variant="ghost" size="sm"`                                                     |
| Main command that needs emphasis | `Button variant="ghost-primary" size="sm"`                                             |
| Search                           | `Input variant="ghost" size="sm" type="search"`, a search icon and an accessible label |
| Select filter                    | `SelectTrigger variant="ghost" size="sm"`                                              |
| Dropdown command                 | `DropdownMenuTrigger variant="ghost"`                                                  |
| Destructive command              | `ghost-danger` where appropriate, with a confirmation for consequential actions        |

`InputNumber`, `Textarea`, `AutocompleteInput`, `ComboboxInput`, `ComboboxChips`,
`ComboboxTrigger`, `DatePicker`, and `DateRangePicker` also accept `variant="ghost"` for use in toolbars.
A ghost control acquires its frame on focus or while its popup is open.

Keep commands in `PageHeaderActions` and use `PageHeaderActionSeparator` between groups. For a listing, use
`hx:flex-1 hx:sm:w-48 hx:sm:flex-none` on the search so it has a stable width on larger screens and can adapt on
small screens. Keep the search and commands on their own row so breadcrumb length does not shift them
horizontally. A long breadcrumb can wrap. Use `primary` for actions that warrant a filled button, such as a
dialog confirmation. Keep keyboard focus visible and give icon-only controls accessible labels.

Use semantic color tokens and verify the same page in light and dark. Apply `hx:type-data` where tabular digits
improve scanning, such as dates, amounts, identifiers and technical codes.

See the [Page stories](src/components/page/Page.stories.tsx) for full-page examples and the
[PageHeader stories](src/components/page-header/PageHeader.stories.tsx) for toolbar compositions.

### Choosing a component

Several components look alike; pick by what the user does, so two screens never answer the same need differently.

- **A value from a list.** `Select` for a short list read at a glance (up to about 8 options). `Combobox` when the
  list is long and the user types to find a value, which must be one of the list (a company, a building), or for
  several values (`multiple`, as chips). `Autocomplete` when the text is free and the list only suggests (a city, a
  title). Give a `Select`, or a `Combobox` opened by a `ComboboxTrigger`, `mobile="sheet"` on its content: on a phone it
  opens from the bottom, under the thumb. A `ComboboxInput` stays a popup: the keyboard would hide the sheet. To filter a list, use `FilterMenu`.
- **On or off.** `Switch` for a setting that applies at once, without a Save button. `Checkbox` for a choice saved
  with its form, or to check rows. `Toggle` for a command that stays pressed in a toolbar (bold, a view mode);
  `ToggleGroup` for one view among a few.
- **A layer over the page.** `Dialog` for a short task that needs the user's attention (a small form, details);
  closing it loses nothing important. `AlertDialog` only to confirm an action that is hard to undo (delete, send):
  the veil does not close it, the user has to choose. `Sheet` for a longer task beside the page, which stays in view
  (filters on a phone, editing a record from its list). `Popover` for a few controls or details anchored to their
  button, dismissed by a click outside.
- **Commands.** `Menu` (or `DropdownMenu`, the same component with shadcn/ui names: pick one per app) for the
  commands behind a button, such as a row's `…`. `ContextMenu` only as a shortcut to commands also reachable
  otherwise: a right click is never the only way. `Menubar` for an editor-like screen with File, Edit, View menus;
  not in a business page. `OverflowActions` for toolbar commands that fold into a `…` on a phone. `Command` for a
  searchable list of actions and destinations (⌘K).
- **Telling the user.** A field's error goes under the field (`FieldError`), never in a toast. `Toast` for the result
  of an action that leaves the page as it was (“Device saved”, “Export ready”), with Undo when it can be undone; it
  goes away by itself, so never put in it something the user must read or do. `MessageBar` for a state that stays
  while it holds, at the top of the page, form or panel it concerns (a record is locked, a synchronization failed).
  `EmptyState` when a list or a page has nothing to show, with the command that fills it or clears the filters.
- **Showing and hiding.** `Tabs` for views of the same record, of equal rank, one at a time (Information, Technical
  data). `Accordion` for sections the user opens to read, several in a column (a FAQ, the steps of a procedure).
  `Collapsible` for one block of secondary content (advanced options).
- **Waiting.** `Skeleton` where content of a known shape is loading (rows, a card): the page keeps its layout.
  `Spinner` for a short wait without a shape, inside a small area; on a button, its `loading` prop instead.
  `Progress` when the duration is known (an upload, an import), with its value.
- **Cards.** `Panel` is the plain card, for any block of a page. `Card` is a `Panel` laid out with a title, content
  and a footer, for a block that stands alone (a dashboard tile with an action). `Stat` is a key figure on a `Panel`.

### Details that apply everywhere

- **Pointer.** The arrow everywhere, as on macOS: buttons, rows, tabs and menu items show it, their hover is enough.
  Only a link that looks like a link (colored text) shows the hand. Never add `hx:cursor-pointer`.
- **Icon-only buttons.** Every button that shows only its icon has its label as children (read out by screen readers)
  and in a `Tooltip` on hover. `ActionBarAction` and `OverflowAction` do it themselves.
- **Labels.** A button says what it does: a verb and its object (“Create the device”, “Export”), never “OK” or
  “Yes”. A destructive command says what it destroys, and its confirmation repeats the verb on its button.
- **French text.** The apps are in French: a narrow no-break space (`\u202f`) before `:`, `;`, `!`, `?` and inside
  « », as in `labelSeparator={'\u202f: '}` on a `FilterMenu`; dates and numbers through `formatDate` and
  `formatAmount`. Write every label, accessible name included, in French.

## Contents

Same API as HexUI_v1, with the hex-ui look. So far:

| Component                                  | Props                                                                                                                                                                                                                                                                          |
| ------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `Button`                                   | `variant` (`primary`, `secondary`, `outline`, `ghost`, `ghost-primary`, `ghost-danger`, `danger`), `size` (sm 32 / md 40 / lg 48), `startIcon`, `endIcon`, `loading` (the spinner), `iconOnly` (`true` or `'mobile'`)                                                          |
| `Badge`                                    | `variant` (`neutral`, `brand`, `info`, `success`, `warning`, `danger`, `purple`), `dot` (a hexagon), `render`                                                                                                                                                                  |
| `Spinner`                                  | `size` (xs 12 → xl 40), `tone` (`accent`, `muted`, `current`), `label`; a Flame arc around a hexagon                                                                                                                                                                           |
| `Skeleton`                                 | `div` props; a 16px bar with a slow shimmer (still under reduced motion), sized with `className`                                                                                                                                                                               |
| `InputNumber`                              | v1 props (`decimalPlaces`, `required`, `showSteppers`, `align`, `min`, `max`, `step`, `locale`, `format`…), plus `size` and a `suffix` block (`CHF`, `%`)                                                                                                                      |
| `Input`                                    | `size`, `variant` (`ghost` in a command bar), `startIcon`, `endIcon`; a lock when read-only                                                                                                                                                                                    |
| `Table` and parts                          | `density`, `striped`; rows `selected`, `current`; heads `align`, `sortDirection`, `onSort`; `TableEmpty`, `TableCaption`                                                                                                                                                       |
| `Textarea`                                 | native `textarea` props; same frame and states as `Input`, 3 lines, resizable                                                                                                                                                                                                  |
| `Label`                                    | `required` (red asterisk); `htmlFor` or wrapping a control                                                                                                                                                                                                                     |
| `Panel`                                    | `render` (change the element); a white card with a hairline border, 6px corners, 8px padding by default                                                                                                                                                                        |
| `Pagination`                               | `page`, `totalPages`, `onPageChange`, `maxVisible` (default 7), localizable labels; `getVisiblePages`; `page / total` on mobile                                                                                                                                                |
| `DataTable` and parts                      | `sorting` (`{ sort, direction }`) / `onSortingChange`, `nextSorting`, `pagination` / `onSkipChange`, `rangeLabel`, `showCurrent`, `resizable` (`storageKey` keeps the widths; `resetDataTableColumnWidths`), `columnBorders`, `striped`; sticky header, loading and empty rows |
| `Dialog` and parts                         | Base UI props (`open`, `onOpenChange`, `defaultOpen`…); 6px corners, elevation e3, footer with Cancel left and the action right                                                                                                                                                |
| `Sheet` and parts                          | `side` (`right` default, `left`, `top`, `bottom`), `size` (`sm`, `md`, `lg`, `full`); fixed header and footer around a scrolling `SheetBody`, `SheetCloseButton`                                                                                                               |
| `Select` and parts                         | Base UI props (`items`, `value`, `onValueChange`…); trigger `size` (sm / md / lg, like `Input`); `mobile="sheet"`, `sheetTitle`                                                                                                                                                |
| `Autocomplete` and parts                   | Base UI props (`items`, `filter`, `autoHighlight`…); input `size`, `clearable`; `AutocompleteStatus` with `loading` (the Spinner), `AutocompleteEmpty`                                                                                                                         |
| `Menu` and parts                           | items with `variant="danger"`, checkbox and radio items (a hexagon), submenus, `MenuShortcut`; `mobile="sheet"`                                                                                                                                                                |
| `DropdownMenu` and parts                   | the same parts as `Menu`, with shadcn/ui names                                                                                                                                                                                                                                 |
| `Checkbox`                                 | Base UI props (`checked`, `indeterminate`, `onCheckedChange`…); Flame when checked, light check                                                                                                                                                                                |
| `Radio`, `RadioGroup`                      | Base UI props (`value`, `defaultValue`, `onValueChange`…); a hexagon, never a circle                                                                                                                                                                                           |
| `Field` and parts                          | `FieldLabel` (the `Label`, `required`), `FieldDescription`, `FieldError` (`match`), `FieldItem`; `FieldRow` (`columns`, `stackBelow`)                                                                                                                                          |
| `FormField`                                | `label`, `error?`, a control as `children` and optional `span` and `start` in a `FormRow`                                                                                                                                                                                      |
| `FormContent`, `FormRow`, `FormRowItem`    | Form panel and responsive rows; `columns` (3 or 4), `span`, `start`                                                                                                                                                                                                            |
| `FormSection`                              | `title`, `description`; a rule between sections                                                                                                                                                                                                                                |
| `Switch`                                   | Base UI props (`checked`, `onCheckedChange`…); 40×20, the only pill, with a hexagonal thumb                                                                                                                                                                                    |
| `Slider`                                   | `label`, `showValue`, `thumbLabels`; a range with an array; hexagonal thumbs                                                                                                                                                                                                   |
| `Toggle`, `ToggleGroup`                    | `variant` (`outline`, `subtle`), `size` (32 / 40 / 48); `multiple` on the group                                                                                                                                                                                                |
| `ButtonGroup`                              | `orientation`; attached buttons, a thin line between filled ones                                                                                                                                                                                                               |
| `Combobox` and parts                       | Base UI props (`items`, `multiple`…); `ComboboxInput` (`size`, `clearable`), `ComboboxChips`, `ComboboxTrigger` + `ComboboxSearch`; `mobile="sheet"`                                                                                                                           |
| `Calendar`                                 | `mode` (`single`, `range`), `value` as ISO dates, `min`, `max`, `isDateDisabled`, `numberOfMonths`, `locale`, `weekStartsOn`                                                                                                                                                   |
| `DatePicker`, `DateRangePicker`            | ISO `value`, typed as `dd.mm.yyyy`; `size`, `clearable`, `min`, `max`, `name`; range `presets`                                                                                                                                                                                 |
| `FileDropzone`, `FileList`, `FileListItem` | `accept`, `multiple`, `maxSize`, `maxFiles`, `onFilesSelected`, `compact`; items `status`, `progress`, `error`, `onRemove`                                                                                                                                                     |
| `MessageBar` and parts                     | `intent` (`info`, `success`, `warning`, `danger`), `icon`, `onDismiss`; `MessageBarBody`, `MessageBarTitle`, `MessageBarActions`                                                                                                                                               |
| `ToastProvider`, `useToast`                | Base UI toast manager (`add`, `close`, `promise`…); `type` (`success`, `error`, `warning`, `info`, `loading`), `actionProps`                                                                                                                                                   |
| `Tooltip` and parts                        | Base UI props (`delay`, `open`…); `TooltipContent` `side`, `align`; an ink-blue label; `TooltipProvider` for toolbars                                                                                                                                                          |
| `Progress`                                 | `value` (`null`: a sweeping bar), `label`, `showValue`, `size` (`md` 4px, `lg` 8px), `intent`                                                                                                                                                                                  |
| `EmptyState`                               | `icon` (in a hexagon), `title`, `description`, `action`                                                                                                                                                                                                                        |
| `AlertDialog` and parts                    | Base UI props; like `Dialog` but 448px wide and the veil does not close it; Cancel left, the action right                                                                                                                                                                      |
| `Popover` and parts                        | Base UI props; `PopoverContent` `side`, `align`; `PopoverTitle`, `PopoverDescription`, `PopoverClose`                                                                                                                                                                          |
| `ContextMenu` and parts                    | the items of `Menu`, opened by a right click or a long press on `ContextMenuTrigger`                                                                                                                                                                                           |
| `Menubar` and parts                        | `variant` (`default`: a framed bar, `ghost`); `MenubarMenu`, `MenubarTrigger`, `MenubarContent` and the items of `Menu`                                                                                                                                                        |
| `Command` and parts                        | Base UI autocomplete props (`items`, `itemToStringValue`…); `CommandInput`, `CommandItem` (`onClick`), `CommandShortcut`, `CommandDialog`                                                                                                                                      |
| `Sidebar` and parts                        | `SidebarProvider` (`defaultOpen`, `storageKey`), `collapsible` (`offcanvas`, `icon`, `none`), `resizable?`; a floating card, a drawer on mobile; `SidebarBrand`, `SidebarInsetHeader` (the mobile bar)                                                                         |
| `Page`, `PageContent`                      | `fill` (the height of the `SidebarInset`); content `width` (`readable` 768px, `full`), `aside?`, `hideAsideOnMobile?`, `scrollAside?`, `asideAfter?`                                                                                                                           |
| `PageHeader` and parts                     | a `Panel`; `sticky`; `PageHeaderTitle`, `PageHeaderDescription`, `PageHeaderActions` (a ghost toolbar)                                                                                                                                                                         |
| `Breadcrumb` and parts                     | `BreadcrumbLink` (`render` for a router link), `BreadcrumbPage`, `BreadcrumbEllipsis`; a Flame slash between levels                                                                                                                                                            |
| `Tabs` and parts                           | Base UI props (`value`, `defaultValue`, `onValueChange`…); the active tab marked by a sliding Flame slash                                                                                                                                                                      |
| `Stepper`, `StepperItem`                   | `value`, `onValueChange` (clickable steps), `orientation`, `complete`; items `status`, `description`, `icon`; hexagons                                                                                                                                                         |
| `Accordion` and parts                      | Base UI props (`multiple`, `defaultValue`…); a chevron before each title                                                                                                                                                                                                       |
| `Collapsible` and parts                    | Base UI props (`open`, `defaultOpen`…); `CollapsibleChevron`, an animated height                                                                                                                                                                                               |
| `Separator`                                | `orientation`; a 1px rule                                                                                                                                                                                                                                                      |
| `SafeArea`                                 | `topClassName`, `bottomClassName`; keeps content clear of the notch and the home indicator                                                                                                                                                                                     |
| `Card` and parts                           | a `Panel` with `CardHeader`, `CardTitle`, `CardDescription`, `CardAction`, `CardContent`, `CardFooter`                                                                                                                                                                         |
| `DetailView` and parts                     | header (`DetailViewImage`, title, description, meta, actions), content or tabs; `DetailSection` (`level`), `DetailList` (`columns`, `fit`, `pack`, `inline`), `DetailItem` (`label`, `value`, `unit`, `span`, `inline`)                                                        |
| `Stat`                                     | `label`, `value` (IBM Plex Mono, h2 size), `description`, `icon`; on a `Panel`                                                                                                                                                                                                 |
| `FilterMenu`                               | `label`, `value` (`null`: no filter), `onValueChange`, `options`, `clearLabel`, `labelSeparator`, `searchable` (from 9 options), `searchPlaceholder`, `emptyLabel`; a fixed width                                                                                              |
| `OverflowActions` and parts                | `label` (of the `…` button), `query` (default: below 768px), `sheetTitle`, `triggerText` (a word beside the dots: “More”), `side` (a popup wider than a phone); actions as `ActionBarAction`, plus `variant="primary"`, a link in `render` and `pinned`; `OverflowSeparator`   |
| `ActionBar`, `ActionBarAction`             | `label`, `detail`, `onClear`, `clearLabel`; actions `icon`, `label`, `showLabel`, `variant` (`danger`)                                                                                                                                                                         |
| `Avatar` and parts                         | `size` (xs 24 → lg 56), `shape` (`hexagon`, `square`); `AvatarImage`, `AvatarFallback`, `AvatarGroup`                                                                                                                                                                          |
| Formats                                    | `formatAmount`, `parseAmount`, `formatDate`, `parseDate`, `formatIban`, `isValidIban`, `formatPhone`, `isValidPostalCode`                                                                                                                                                      |
| Hooks                                      | `useTheme`, `themeScript`, `useMediaQuery`, `useDebouncedValue`, `cn`                                                                                                                                                                                                          |

## Development

```bash
npm run dev        # Storybook on :6006
npm test           # unit tests + every story in Chromium with axe
npm run build      # dist/
```

Browsers: Safari 16.4+, Chrome / Edge 111+, Firefox 128+ (those of Tailwind CSS v4).
