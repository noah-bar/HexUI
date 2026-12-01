# Changelog

## Unreleased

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
