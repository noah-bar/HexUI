import { Combobox as BaseCombobox } from '@base-ui/react/combobox';
import type { ReactNode } from 'react';
import { cn } from '../../lib/cn';
import { ChevronDownIcon, XIcon } from '../../lib/icons';
import { ComboboxContent, ComboboxEmpty, ComboboxItem, ComboboxList, ComboboxSearch } from '../combobox/Combobox';
import { Menu, MenuContent, MenuRadioGroup, MenuRadioItem, MenuTrigger } from '../menu/Menu';

type Option<Value extends string> = { value: Value; label: string };

export type FilterMenuProps<Value extends string> = {
  /** What it filters on: “Company”. Shown while it does not filter, and before the value while it does. */
  label: string;
  /** `null` while it does not filter. */
  value: Value | null;
  onValueChange: (value: Value | null) => void;
  options: readonly (Value | Option<Value>)[];
  /**
   * A search field at the top of the list, to find a value by typing. By default, from 9 options: a short list is
   * read at a glance.
   */
  searchable?: boolean;
  /** Placeholder of the search field: “Search”. */
  searchPlaceholder?: string;
  /** Shown when the search finds nothing: “No result”. */
  emptyLabel?: ReactNode;
  /** Accessible name of the × button. */
  clearLabel?: string;
  /** Between the label and the value while it filters: `': '`; in French `'\u202f: '` (“Société : Bachem AG”). */
  labelSeparator?: string;
  /** Its width is fixed (176px): pass another one, such as `hx:w-56`, for longer values. */
  className?: string;
};

const partClassName = 'hx:flex hx:h-full hx:items-center hx:rounded-sm hx:focus-ring';

/**
 * A filter of a list, in its toolbar, beside ghost `Select`s, which it looks like while it does not filter. While it
 * filters, it turns pale Flame with its value, and a × in place of the chevron removes it. Its width never changes, so
 * the filters beside it do not move: a long value is cut, and shown whole on hover. A long list of values has a search
 * field at its top.
 */
export function FilterMenu<Value extends string>({
  label,
  value,
  onValueChange,
  options,
  searchable,
  searchPlaceholder = 'Search',
  emptyLabel = 'No result',
  clearLabel = `Remove the filter ${label}`,
  labelSeparator = ': ',
  className,
}: FilterMenuProps<Value>) {
  const items: Option<Value>[] = options.map((option) =>
    typeof option === 'string' ? { value: option, label: option } : option,
  );
  const current = items.find((item) => item.value === value);
  const withSearch = searchable ?? items.length > 8;

  const triggerClassName = cn(
    partClassName,
    'hx:min-w-0 hx:flex-1 hx:gap-1 hx:px-3 hx:text-start',
    current
      ? 'hx:pe-1 hx:hover:bg-primary-soft-hover hx:data-popup-open:bg-primary-soft-hover'
      : 'hx:pe-2 hx:hover:bg-fill-hover hx:data-popup-open:bg-fill-hover',
  );
  const title = current ? `${label}${labelSeparator}${current.label}` : undefined;
  const triggerContent = current ? (
    <span className="hx:min-w-0 hx:truncate">
      {label}
      {labelSeparator}
      <span className="hx:font-medium">{current.label}</span>
    </span>
  ) : (
    <>
      <span className="hx:min-w-0 hx:flex-1 hx:truncate">{label}</span>
      <ChevronDownIcon aria-hidden="true" className="hx:size-4 hx:shrink-0" />
    </>
  );

  return (
    <span
      data-hx-filter-menu=""
      data-active={current ? '' : undefined}
      className={cn(
        'hx:inline-flex hx:h-8 hx:w-44 hx:shrink-0 hx:items-center hx:rounded-sm hx:text-13 hx:whitespace-nowrap',
        current ? 'hx:bg-primary-soft hx:text-primary-soft-fg' : 'hx:text-fg-placeholder',
        className,
      )}
    >
      {withSearch ? (
        <BaseCombobox.Root
          items={items}
          // The first match is highlighted as you type: Enter picks it.
          autoHighlight
          value={current ?? null}
          onValueChange={(item: Option<Value> | null) => onValueChange(item?.value ?? null)}
          itemToStringLabel={(item: Option<Value>) => item.label}
          isItemEqualToValue={(item: Option<Value>, selected: Option<Value>) => item.value === selected.value}
        >
          <BaseCombobox.Trigger
            title={title}
            // A combobox is not named by its content: it says what it filters on, and on what value.
            aria-label={title ?? label}
            className={triggerClassName}
          >
            {triggerContent}
          </BaseCombobox.Trigger>
          <ComboboxContent align="start" className="hx:w-64">
            <ComboboxSearch placeholder={searchPlaceholder} aria-label={`${searchPlaceholder}: ${label}`} />
            <ComboboxEmpty>{emptyLabel}</ComboboxEmpty>
            <ComboboxList className="hx:max-h-72">
              {(item: Option<Value>) => (
                <ComboboxItem key={item.value} value={item}>
                  {item.label}
                </ComboboxItem>
              )}
            </ComboboxList>
          </ComboboxContent>
        </BaseCombobox.Root>
      ) : (
        <Menu>
          <MenuTrigger title={title} className={triggerClassName}>
            {triggerContent}
          </MenuTrigger>
          <MenuContent align="start" className="hx:max-h-80">
            <MenuRadioGroup value={value} onValueChange={(next) => onValueChange(next as Value | null)}>
              {items.map((item) => (
                <MenuRadioItem key={item.value} value={item.value} closeOnClick>
                  {item.label}
                </MenuRadioItem>
              ))}
            </MenuRadioGroup>
          </MenuContent>
        </Menu>
      )}
      {current && (
        <button
          type="button"
          aria-label={clearLabel}
          onClick={() => onValueChange(null)}
          className={cn(partClassName, 'hx:w-8 hx:shrink-0 hx:justify-center hx:hover:bg-primary-soft-hover')}
        >
          <XIcon aria-hidden="true" className="hx:size-4" />
        </button>
      )}
    </span>
  );
}
