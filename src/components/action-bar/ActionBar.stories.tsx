import type { Meta, StoryObj } from '@storybook/react-vite';
import { Archive, CalendarPlus, Download, Trash2 } from 'lucide-react';
import { useState } from 'react';
import { expect, userEvent, within } from 'storybook/test';
import { Checkbox } from '../checkbox/Checkbox';
import {
  DataTable,
  DataTableBody,
  DataTableCell,
  DataTableHead,
  DataTableHeader,
  DataTableRow,
} from '../data-table/DataTable';
import { Panel } from '../panel/Panel';
import { ActionBar, ActionBarAction } from './ActionBar';

const meta = {
  title: 'Components/ActionBar',
  component: ActionBar,
  tags: ['autodocs'],
  parameters: { layout: 'fullscreen' },
} satisfies Meta<typeof ActionBar>;

export default meta;
type Story = StoryObj<typeof meta>;

const devices = Array.from({ length: 24 }, (_, index) => ({
  id: `S-${600 + index * 13}`,
  name: ['Cuve de stockage', 'Sécheur azote', 'Filtre presse', 'Ballon d’air comprimé'][index % 4],
  building: ['G10', 'A4', 'WSJ-101', 'K7'][index % 4],
}));

/**
 * Check rows: the bar comes up at the bottom of the screen with what can be done with them all, and stays there while
 * the list scrolls. The most used command shows its label, the others a tooltip; a deletion goes last.
 */
export const Default: Story = {
  args: { 'aria-label': 'Selected devices', label: '', onClear: () => {} },
  render: function Render() {
    const [selected, setSelected] = useState<string[]>([devices[1].id, devices[2].id]);
    const toggle = (id: string) =>
      setSelected((current) => (current.includes(id) ? current.filter((item) => item !== id) : [...current, id]));
    return (
      <div className="hx:flex hx:flex-col hx:gap-3 hx:p-4">
        <Panel className="hx:p-0">
          <DataTable>
            <DataTableHeader>
              <DataTableRow>
                <DataTableHead className="hx:w-10">
                  <span className="hx:sr-only">Selection</span>
                </DataTableHead>
                <DataTableHead>No.</DataTableHead>
                <DataTableHead>Name</DataTableHead>
                <DataTableHead>Building</DataTableHead>
              </DataTableRow>
            </DataTableHeader>
            <DataTableBody colSpan={4}>
              {devices.map((device) => (
                <DataTableRow key={device.id} value={device.id} selected={selected.includes(device.id)}>
                  <DataTableCell>
                    <Checkbox
                      aria-label={`Select ${device.id}`}
                      checked={selected.includes(device.id)}
                      onCheckedChange={() => toggle(device.id)}
                    />
                  </DataTableCell>
                  <DataTableCell className="hx:type-data">{device.id}</DataTableCell>
                  <DataTableCell>{device.name}</DataTableCell>
                  <DataTableCell>{device.building}</DataTableCell>
                </DataTableRow>
              ))}
            </DataTableBody>
          </DataTable>
        </Panel>
        {selected.length > 0 && (
          <ActionBar
            aria-label="Selected devices"
            label={`${selected.length} selected`}
            detail="2 buildings"
            onClear={() => setSelected([])}
          >
            <ActionBarAction icon={<CalendarPlus />} label="Plan the inspection" showLabel />
            <ActionBarAction icon={<Download />} label="Export" />
            <ActionBarAction icon={<Archive />} label="Archive" />
            <ActionBarAction icon={<Trash2 />} label="Delete" variant="danger" />
          </ActionBar>
        )}
      </div>
    );
  },
};

/** The × unchecks every row, and the bar goes away. Kept out of the docs, which show the bar. */
export const ClearSelection: Story = {
  ...Default,
  tags: ['!autodocs'],
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const bar = canvas.getByRole('toolbar', { name: 'Selected devices' });
    await expect(bar).toHaveTextContent('2 selected');
    await userEvent.click(canvas.getByRole('button', { name: 'Clear the selection' }));
    await expect(canvas.queryByRole('toolbar')).toBeNull();
  },
};
