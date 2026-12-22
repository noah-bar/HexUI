import type { Meta, StoryObj } from '@storybook/react-vite';
import { useEffect, useId, useState, type ReactNode } from 'react';
import { expect, userEvent, waitFor, within } from 'storybook/test';
import { useDebouncedValue } from '../../hooks/useDebouncedValue';
import { Input } from '../input/Input';
import { Label } from '../label/Label';
import { Panel } from '../panel/Panel';
import {
  Autocomplete,
  AutocompleteCollection,
  AutocompleteContent,
  AutocompleteEmpty,
  AutocompleteGroup,
  AutocompleteGroupLabel,
  AutocompleteInput,
  AutocompleteItem,
  AutocompleteList,
  AutocompleteStatus,
} from './Autocomplete';

const cities = [
  'Bienne',
  'Bulle',
  'Carouge',
  'Delémont',
  'Fribourg',
  'Genève',
  'La Chaux-de-Fonds',
  'Lausanne',
  'Martigny',
  'Monthey',
  'Montreux',
  'Morges',
  'Neuchâtel',
  'Nyon',
  'Renens',
  'Sierre',
  'Sion',
  'Vevey',
  'Yverdon-les-Bains',
];

const meta = {
  title: 'Components/Autocomplete',
  component: Autocomplete,
  tags: ['autodocs'],
  parameters: { docs: { story: { inline: false, iframeHeight: 420 } } },
  // Autocompletes sit on panels in real screens, so they are shown in a Panel.
  decorators: [
    (Story) => (
      <Panel className="hx:max-w-md hx:p-6">
        <Story />
      </Panel>
    ),
  ],
} satisfies Meta<typeof Autocomplete>;

export default meta;
type Story = StoryObj<typeof meta>;

type FieldProps = {
  label: string;
  description?: string;
  error?: string;
  children: (ids: { id: string; describedBy?: string }) => ReactNode;
};

/** A Label above, a help or error text below, linked to the input. */
function Field({ label, description, error, children }: FieldProps) {
  const id = useId();
  const noteId = `${id}-note`;
  const note = error ?? description;
  return (
    <div className="hx:flex hx:flex-col hx:gap-1.5">
      <Label htmlFor={id}>{label}</Label>
      {children({ id, describedBy: note ? noteId : undefined })}
      {note && (
        <p id={noteId} className={error ? 'hx:text-13 hx:text-error-text' : 'hx:text-13 hx:text-fg-muted'}>
          {note}
        </p>
      )}
    </div>
  );
}

function CityItems() {
  return (
    <AutocompleteList>
      {(city: string) => (
        <AutocompleteItem key={city} value={city}>
          {city}
        </AutocompleteItem>
      )}
    </AutocompleteList>
  );
}

/** Free text with suggestions: the user may pick one or keep what they typed. */
export const Default: Story = {
  render: () => (
    <Field label="City" description="A city that is not in the list is accepted.">
      {({ id, describedBy }) => (
        <Autocomplete items={cities}>
          <AutocompleteInput id={id} aria-describedby={describedBy} placeholder="Lausanne" />
          <AutocompleteContent>
            <CityItems />
          </AutocompleteContent>
        </Autocomplete>
      )}
    </Field>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const body = within(canvasElement.ownerDocument.body);
    const input = canvas.getByRole('combobox', { name: 'City' });
    await userEvent.type(input, 'mo');
    const list = await body.findByRole('listbox');
    await expect(
      within(list)
        .getAllByRole('option')
        .map((o) => o.textContent),
    ).toEqual(['Delémont', 'Monthey', 'Montreux', 'Morges']); // matches anywhere in the name
    await userEvent.click(within(list).getByRole('option', { name: 'Morges' }));
    await waitFor(() => expect(input).toHaveValue('Morges'));
    // Picking closes the list: wait for it to go, or axe would check it halfway.
    await waitFor(() => expect(body.queryByRole('listbox')).not.toBeInTheDocument());
  },
};

/** `autoHighlight` highlights the first match, so Enter completes it straight away. */
export const InAForm: Story = {
  render: () => (
    <form className="hx:flex hx:flex-col hx:gap-5" onSubmit={(e) => e.preventDefault()}>
      <Field label="Street and number">{({ id }) => <Input id={id} placeholder="Avenue de la Gare 12" />}</Field>
      <div className="hx:grid hx:grid-cols-[1fr_3fr] hx:gap-3">
        <Field label="Postcode">
          {({ id }) => <Input id={id} inputMode="numeric" placeholder="1003" className="hx:type-data" />}
        </Field>
        <Field label="City">
          {({ id }) => (
            <Autocomplete items={cities} autoHighlight>
              <AutocompleteInput id={id} placeholder="Lausanne" />
              <AutocompleteContent>
                <CityItems />
              </AutocompleteContent>
            </Autocomplete>
          )}
        </Field>
      </div>
    </form>
  ),
};

type Suggestion = { value: string; items: string[] };

const libraryLines: Suggestion[] = [
  { value: 'Recent', items: ['Custom development', 'Annual hosting'] },
  {
    value: 'Catalogue',
    items: ['Security audit', 'Team training (half day)', 'Annual maintenance', 'Cloud migration', 'Priority support'],
  },
];

/** Grouped suggestions, recent entries first. `AutocompleteEmpty` shows when nothing matches. */
export const Grouped: Story = {
  render: () => (
    <Field label="Line description">
      {({ id }) => (
        <Autocomplete items={libraryLines} openOnInputClick>
          <AutocompleteInput id={id} placeholder="Describe the service" />
          <AutocompleteContent>
            <AutocompleteEmpty>No suggestion: the typed text will be used.</AutocompleteEmpty>
            <AutocompleteList>
              {(group: Suggestion) => (
                <AutocompleteGroup key={group.value} items={group.items}>
                  <AutocompleteGroupLabel>{group.value}</AutocompleteGroupLabel>
                  <AutocompleteCollection>
                    {(line: string) => (
                      <AutocompleteItem key={line} value={line}>
                        {line}
                      </AutocompleteItem>
                    )}
                  </AutocompleteCollection>
                </AutocompleteGroup>
              )}
            </AutocompleteList>
          </AutocompleteContent>
        </Autocomplete>
      )}
    </Field>
  ),
};

// Fake address API with network latency.
const streets = [
  'Avenue de la Gare',
  'Rue du Lac',
  'Chemin des Vignes',
  'Rue de Bourg',
  'Avenue de Rumine',
  'Place de la Palud',
];
const addresses = streets.flatMap((street, i) =>
  [1, 4, 12, 27].map((n) => `${street} ${n}, ${1000 + i * 3} ${cities[(i * 5) % cities.length]}`),
);

function searchAddresses(query: string, signal: AbortSignal) {
  return new Promise<string[]>((resolve, reject) => {
    const timer = setTimeout(() => {
      const q = query.toLocaleLowerCase('fr-CH');
      resolve(addresses.filter((a) => a.toLocaleLowerCase('fr-CH').includes(q)).slice(0, 8));
    }, 600);
    signal.addEventListener('abort', () => {
      clearTimeout(timer);
      reject(new DOMException('Aborted', 'AbortError'));
    });
  });
}

/** Suggestions from an API: `filter={null}`, the value feeds the request, `AutocompleteStatus` shows the Spinner. */
export const AsyncSearch: Story = {
  render: function AsyncSearchStory() {
    const [value, setValue] = useState('');
    const [results, setResults] = useState<string[]>([]);
    const [isPending, setIsPending] = useState(false);
    const query = useDebouncedValue(value.trim(), 300);

    useEffect(() => {
      if (query.length < 2) {
        setResults([]);
        return;
      }
      const controller = new AbortController();
      setIsPending(true);
      searchAddresses(query, controller.signal)
        .then((found) => {
          setResults(found);
          setIsPending(false);
        })
        .catch(() => {});
      return () => controller.abort();
    }, [query]);

    const searching = value.trim().length >= 2 && (isPending || value.trim() !== query);

    return (
      <Field label="Delivery address" description="Type at least two characters.">
        {({ id, describedBy }) => (
          <Autocomplete items={results} filter={null} value={value} onValueChange={setValue}>
            <AutocompleteInput id={id} aria-describedby={describedBy} placeholder="Rue du Lac" />
            <AutocompleteContent>
              <AutocompleteStatus loading={searching}>{searching ? 'Searching addresses…' : null}</AutocompleteStatus>
              <AutocompleteEmpty>
                {!searching && value.trim().length >= 2 ? 'No address found.' : null}
              </AutocompleteEmpty>
              <AutocompleteList>
                {(address: string) => (
                  <AutocompleteItem key={address} value={address}>
                    {address}
                  </AutocompleteItem>
                )}
              </AutocompleteList>
            </AutocompleteContent>
          </Autocomplete>
        )}
      </Field>
    );
  },
};

export const Invalid: Story = {
  render: () => (
    <Field label="City" error="This city does not match any postcode.">
      {({ id, describedBy }) => (
        <Autocomplete items={cities} defaultValue="Lausane">
          <AutocompleteInput id={id} aria-describedby={describedBy} aria-invalid placeholder="Lausanne" />
          <AutocompleteContent>
            <CityItems />
          </AutocompleteContent>
        </Autocomplete>
      )}
    </Field>
  ),
};

export const Disabled: Story = {
  render: () => (
    <Field label="City">
      {({ id }) => (
        <Autocomplete items={cities} defaultValue="Lausanne" disabled>
          <AutocompleteInput id={id} />
          <AutocompleteContent>
            <CityItems />
          </AutocompleteContent>
        </Autocomplete>
      )}
    </Field>
  ),
};
