import type { Meta, StoryObj } from '@storybook/react-vite';
import { useEffect, useState } from 'react';
import { expect, userEvent, waitFor, within } from 'storybook/test';
import { useDebouncedValue } from '../../hooks/useDebouncedValue';
import { Field, FieldDescription, FieldLabel } from '../field/Field';
import { Label } from '../label/Label';
import { Panel } from '../panel/Panel';
import {
  Combobox,
  ComboboxChips,
  ComboboxCollection,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxGroup,
  ComboboxGroupLabel,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
  ComboboxSearch,
  ComboboxSeparator,
  ComboboxStatus,
  ComboboxTrigger,
  ComboboxValue,
} from './Combobox';

type Customer = { value: string; label: string };

const customers: Customer[] = [
  { value: 'c-101', label: 'Atelier Rossier SA' },
  { value: 'c-102', label: 'Boulangerie Favre' },
  { value: 'c-103', label: 'Cabinet Dr Meier' },
  { value: 'c-104', label: 'Fiduciaire Léman Sàrl' },
  { value: 'c-105', label: 'Garage du Jura' },
  { value: 'c-106', label: 'Menuiserie Berset' },
  { value: 'c-107', label: 'Pharmacie de la Gare' },
  { value: 'c-108', label: 'Transports Vaudois SA' },
];

const meta = {
  title: 'Components/Combobox',
  component: Combobox,
  tags: ['autodocs'],
  parameters: { docs: { story: { inline: false, iframeHeight: 420 } } },
  decorators: [
    (Story) => (
      <Panel className="hx:max-w-md hx:p-6">
        <Story />
      </Panel>
    ),
  ],
} satisfies Meta<typeof Combobox>;

export default meta;
type Story = StoryObj<typeof meta>;

function CustomerList() {
  return (
    <ComboboxContent>
      <ComboboxEmpty>No customer found.</ComboboxEmpty>
      <ComboboxList>
        {(customer: Customer) => (
          <ComboboxItem key={customer.value} value={customer}>
            {customer.label}
          </ComboboxItem>
        )}
      </ComboboxList>
    </ComboboxContent>
  );
}

/** Type to filter, choose with the mouse or the arrows and Enter. Unlike `Autocomplete`, the value must be an item. */
export const Default: Story = {
  render: () => (
    <Field>
      <FieldLabel>Customer</FieldLabel>
      <Combobox items={customers}>
        <ComboboxInput placeholder="Search a customer" />
        <CustomerList />
      </Combobox>
      <FieldDescription>The invoice is addressed to this customer.</FieldDescription>
    </Field>
  ),
};

export const Sizes: Story = {
  render: () => (
    <div className="hx:flex hx:flex-col hx:gap-3">
      {(['sm', 'md', 'lg'] as const).map((size) => (
        <Combobox key={size} items={customers}>
          <ComboboxInput size={size} aria-label={`Customer (${size})`} placeholder={`Size ${size}`} />
          <CustomerList />
        </Combobox>
      ))}
    </div>
  ),
};

/** `multiple`: the chosen items become chips. */
export const Multiple: Story = {
  render: () => (
    <Field>
      <FieldLabel>Recipients</FieldLabel>
      <Combobox items={customers} multiple defaultValue={[customers[0], customers[3]]}>
        <ComboboxChips placeholder="Add a customer" />
        <CustomerList />
      </Combobox>
    </Field>
  ),
};

/** A button like `SelectTrigger`, with the search field inside the popup. */
export const WithTrigger: Story = {
  render: () => (
    <div className="hx:flex hx:flex-col hx:gap-1.5">
      <Label id="customer-label">Customer</Label>
      <Combobox items={customers} defaultValue={customers[2]}>
        <ComboboxTrigger aria-labelledby="customer-label">
          <ComboboxValue placeholder="Choose a customer" />
        </ComboboxTrigger>
        <ComboboxContent mobile="sheet" sheetTitle="Customer">
          <ComboboxSearch placeholder="Search" aria-label="Search a customer" />
          <ComboboxEmpty>No customer found.</ComboboxEmpty>
          <ComboboxList>
            {(customer: Customer) => (
              <ComboboxItem key={customer.value} value={customer}>
                {customer.label}
              </ComboboxItem>
            )}
          </ComboboxList>
        </ComboboxContent>
      </Combobox>
    </div>
  ),
};

const groups = [
  { value: 'Recent', items: customers.slice(0, 2) },
  { value: 'All customers', items: customers.slice(2) },
];

export const Groups: Story = {
  render: () => (
    <Field>
      <FieldLabel>Customer</FieldLabel>
      <Combobox items={groups}>
        <ComboboxInput placeholder="Search a customer" />
        <ComboboxContent>
          <ComboboxEmpty>No customer found.</ComboboxEmpty>
          <ComboboxList>
            {(group: (typeof groups)[number], index: number) => (
              <ComboboxGroup key={group.value} items={group.items}>
                {index > 0 && <ComboboxSeparator />}
                <ComboboxGroupLabel>{group.value}</ComboboxGroupLabel>
                <ComboboxCollection>
                  {(customer: Customer) => (
                    <ComboboxItem key={customer.value} value={customer}>
                      {customer.label}
                    </ComboboxItem>
                  )}
                </ComboboxCollection>
              </ComboboxGroup>
            )}
          </ComboboxList>
        </ComboboxContent>
      </Combobox>
    </Field>
  ),
};

/** Server-side search: the list comes from the API, `ComboboxStatus` shows the Spinner meanwhile. */
function AsyncCombobox() {
  const [query, setQuery] = useState('');
  const debounced = useDebouncedValue(query, 300);
  // The results remember the query they answer: while it differs from what was typed, a search is running.
  const [results, setResults] = useState({ query: '', items: customers });
  const loading = results.query !== query.trim() || debounced !== query;

  useEffect(() => {
    const needle = debounced.trim();
    const timer = setTimeout(() => {
      const items = customers.filter((customer) => customer.label.toLowerCase().includes(needle.toLowerCase()));
      setResults({ query: needle, items });
    }, 600);
    return () => clearTimeout(timer);
  }, [debounced]);

  return (
    <Field>
      <FieldLabel>Customer</FieldLabel>
      <Combobox items={results.items} filter={null} onInputValueChange={setQuery}>
        <ComboboxInput placeholder="Search a customer" />
        <ComboboxContent>
          <ComboboxStatus loading={loading}>{loading ? 'Searching…' : null}</ComboboxStatus>
          {!loading && <ComboboxEmpty>No customer found.</ComboboxEmpty>}
          <ComboboxList>
            {(customer: Customer) => (
              <ComboboxItem key={customer.value} value={customer}>
                {customer.label}
              </ComboboxItem>
            )}
          </ComboboxList>
        </ComboboxContent>
      </Combobox>
    </Field>
  );
}

export const Async: Story = {
  render: () => <AsyncCombobox />,
};

export const Disabled: Story = {
  render: () => (
    <Field disabled>
      <FieldLabel>Customer</FieldLabel>
      <Combobox items={customers} defaultValue={customers[1]} disabled>
        <ComboboxInput />
        <CustomerList />
      </Combobox>
    </Field>
  ),
};

export const Chooses: Story = {
  tags: ['!autodocs'],
  render: Default.render,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const body = within(canvasElement.ownerDocument.body);
    const input = canvas.getByRole('combobox', { name: 'Customer' });
    await userEvent.type(input, 'gar');
    const options = await body.findAllByRole('option');
    await expect(options.map((option) => option.textContent)).toEqual(['Garage du Jura', 'Pharmacie de la Gare']);
    await userEvent.click(options[0]);
    await waitFor(() => expect(input).toHaveValue('Garage du Jura'));
    // Picking closes the list: wait for it to go, or axe would check it halfway.
    await waitFor(() => expect(body.queryByRole('listbox')).not.toBeInTheDocument());
  },
};
