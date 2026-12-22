import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { expect, userEvent, within } from 'storybook/test';
import { FilterMenu } from './FilterMenu';

const companies = ['Novartis Pharma AG', 'Syngenta Crop Protection AG', 'Givaudan Suisse SA', 'Bachem AG'] as const;
type Company = (typeof companies)[number];
const types = [
  { value: 'scpe', label: 'SCPE' },
  { value: 'b', label: 'B' },
  { value: 'c', label: 'C' },
] as const;
type Type = (typeof types)[number]['value'];

const meta = {
  title: 'Components/FilterMenu',
  component: FilterMenu,
  tags: ['autodocs'],
} satisfies Meta<typeof FilterMenu>;

export default meta;
type Story = StoryObj<typeof meta>;

function Filters({ company: initialCompany = null }: { company?: Company | null }) {
  const [company, setCompany] = useState<Company | null>(initialCompany);
  const [type, setType] = useState<Type | null>(null);
  return (
    <div className="hx:flex hx:flex-wrap hx:items-center hx:gap-1">
      <FilterMenu label="Company" value={company} onValueChange={setCompany} options={companies} />
      <FilterMenu label="Type" value={type} onValueChange={setType} options={types} className="hx:w-32" />
    </div>
  );
}

/**
 * In the toolbar of a list. While it does not filter it looks like a ghost `Select`: its label in gray and a chevron.
 * Pick a value: it turns pale Flame, and its width stays the same.
 */
export const Default: Story = {
  args: { label: 'Company', value: null, onValueChange: () => {}, options: companies },
  render: () => <Filters />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const trigger = canvas.getByRole('button', { name: 'Company' });
    await userEvent.click(trigger);
    await userEvent.click(await within(document.body).findByRole('menuitemradio', { name: 'Bachem AG' }));
    const filter = canvas.getByRole('button', { name: /Company: Bachem AG/ }).closest('[data-hx-filter-menu]')!;
    await expect(filter).toHaveAttribute('data-active');
    await userEvent.click(canvas.getByRole('button', { name: 'Remove the filter Company' }));
    await expect(canvas.getByRole('button', { name: 'Company' }).closest('[data-hx-filter-menu]')).not.toHaveAttribute(
      'data-active',
    );
  },
};

/** A value longer than the filter is cut; the trigger shows it whole on hover. `className` gives another width. */
export const LongValue: Story = {
  args: { label: 'Company', value: null, onValueChange: () => {}, options: companies },
  render: () => <Filters company="Syngenta Crop Protection AG" />,
};

const buildings = ['A1', 'A4', 'B2', 'C3', 'G10', 'K7', 'M1', 'M3', 'WSJ-101', '204', 'H12', 'P5'] as const;
type Building = (typeof buildings)[number];

/** From 9 options, a search field at the top of the list finds a value by typing; `searchable` forces it on or off. */
export const Searchable: Story = {
  args: { label: 'Building', value: null, onValueChange: () => {}, options: buildings },
  render: function Render() {
    const [building, setBuilding] = useState<Building | null>(null);
    return <FilterMenu label="Building" value={building} onValueChange={setBuilding} options={buildings} />;
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole('combobox', { name: 'Building' }));
    const body = within(document.body);
    const search = await body.findByRole('combobox', { name: 'Search: Building' });
    await userEvent.type(search, 'wsj');
    await expect(body.getAllByRole('option')).toHaveLength(1);
    await userEvent.click(body.getByRole('option', { name: 'WSJ-101' }));
    await expect(canvasElement.querySelector('[data-hx-filter-menu]')).toHaveAttribute('data-active');
    await userEvent.click(canvas.getByRole('button', { name: 'Remove the filter Building' }));
    await expect(canvasElement.querySelector('[data-hx-filter-menu]')).not.toHaveAttribute('data-active');
  },
};
