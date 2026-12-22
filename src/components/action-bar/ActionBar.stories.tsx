import type { Meta, StoryObj } from '@storybook/react-vite';
import { Archive, CalendarPlus, Download, Trash2 } from 'lucide-react';
import { useState } from 'react';
import { expect, userEvent, within } from 'storybook/test';
import { Checkbox } from '../checkbox/Checkbox';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../table/Table';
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
      <div className="hx:flex hx:flex-col hx:p-4">
        <Table aria-label="Devices">
          <TableHeader>
            <TableRow>
              <TableHead className="hx:w-10">
                <span className="hx:sr-only">Selection</span>
              </TableHead>
              <TableHead>No.</TableHead>
              <TableHead>Name</TableHead>
              <TableHead>Building</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {devices.map((device) => (
              <TableRow key={device.id} selected={selected.includes(device.id)}>
                <TableCell>
                  <Checkbox
                    aria-label={`Select ${device.id}`}
                    checked={selected.includes(device.id)}
                    onCheckedChange={() => toggle(device.id)}
                  />
                </TableCell>
                <TableCell className="hx:type-data">{device.id}</TableCell>
                <TableCell>{device.name}</TableCell>
                <TableCell>{device.building}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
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
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const bar = canvas.getByRole('toolbar', { name: 'Selected devices' });
    await expect(bar).toHaveTextContent('2 selected');
    await userEvent.click(canvas.getByRole('button', { name: 'Clear the selection' }));
    await expect(canvas.queryByRole('toolbar')).toBeNull();
  },
};
