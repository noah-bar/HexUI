import type { Meta, StoryObj } from '@storybook/react-vite';
import { useId } from 'react';
import { expect, userEvent, waitFor, within } from 'storybook/test';
import { formatAmount } from '../../lib/swiss';
import { Badge, type BadgeProps } from '../badge/Badge';
import { Button } from '../button/Button';
import { InputNumber } from '../input-number/InputNumber';
import { Input } from '../input/Input';
import { Label } from '../label/Label';
import { Panel } from '../panel/Panel';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../table/Table';
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from './Dialog';

const meta = {
  title: 'Components/Dialog',
  component: Dialog,
  tags: ['autodocs'],
} satisfies Meta<typeof Dialog>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Cancel is a ghost button on the left, the action on the right: a verb and an object, never "OK". */
export const Default: Story = {
  render: (args) => (
    <Dialog {...args}>
      <DialogTrigger render={<Button variant="outline" />}>Archive the project</DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Archive the project?</DialogTitle>
          <DialogDescription>
            The project will be hidden from the main list. You can restore it from the archive at any time.
          </DialogDescription>
        </DialogHeader>
        <DialogFooter>
          <DialogClose render={<Button variant="ghost" />}>Cancel</DialogClose>
          <DialogClose render={<Button />}>Archive the project</DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const body = within(canvasElement.ownerDocument.body);
    const trigger = canvas.getByRole('button', { name: 'Archive the project' });
    await userEvent.click(trigger);
    const dialog = await body.findByRole('dialog', { name: 'Archive the project?' });
    await expect(dialog).toHaveAccessibleDescription(/hidden from the main list/);
    await userEvent.keyboard('{Escape}');
    await waitFor(() => expect(body.queryByRole('dialog')).not.toBeInTheDocument());
    await expect(trigger).toHaveFocus();
  },
};

/** The full danger button only appears here, in the confirmation. */
export const Destructive: Story = {
  render: (args) => (
    <Dialog {...args}>
      <DialogTrigger render={<Button variant="danger" />}>Delete the client</DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Delete Banque Cantonale permanently?</DialogTitle>
          <DialogDescription>
            Its 12 invoices and 3 quotes will be deleted too. This action cannot be undone.
          </DialogDescription>
        </DialogHeader>
        <DialogFooter>
          <DialogClose render={<Button variant="ghost" />}>Cancel</DialogClose>
          <DialogClose render={<Button variant="danger-solid" />}>Delete the client</DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  ),
};

function Field({ label, children }: { label: string; children: (id: string) => React.ReactNode }) {
  const id = useId();
  return (
    <div className="hx:flex hx:flex-col hx:gap-1.5">
      <Label htmlFor={id}>{label}</Label>
      {children(id)}
    </div>
  );
}

/** A short form: the first field gets the focus when the dialog opens. */
export const WithForm: Story = {
  render: (args) => (
    <Dialog {...args}>
      <DialogTrigger render={<Button />}>Add a payment</DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Add a payment</DialogTitle>
          <DialogDescription>Invoice F-2026-1045, Romandie Santé.</DialogDescription>
        </DialogHeader>
        <form className="hx:flex hx:flex-col hx:gap-4" onSubmit={(e) => e.preventDefault()}>
          <Field label="Amount">
            {(id) => (
              <InputNumber id={id} decimalPlaces={2} suffix="CHF" locale="de-CH" defaultValue={18452.9} required />
            )}
          </Field>
          <Field label="Date">{(id) => <Input id={id} defaultValue="02.12.2026" className="hx:type-data" />}</Field>
          <Field label="Reference">{(id) => <Input id={id} placeholder="Optional" />}</Field>
        </form>
        <DialogFooter>
          <DialogClose render={<Button variant="ghost" />}>Cancel</DialogClose>
          <DialogClose render={<Button />}>Add the payment</DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  ),
};

type Status = 'Paid' | 'Pending' | 'Overdue';
const statusVariant: Record<Status, BadgeProps['variant']> = { Paid: 'success', Pending: 'warning', Overdue: 'danger' };
const invoices = Array.from({ length: 14 }, (_, i) => ({
  id: `F-2026-${1042 + i}`,
  client: ['Banque Cantonale', 'Helvetia Services', 'Alpina Logistique', 'Romandie Santé', 'Léman Immobilier'][i % 5],
  amount: 1830 + i * 947.35,
  status: (['Paid', 'Pending', 'Overdue'] as const)[i % 3],
}));

/** Worst case for readability: the dialog over a dense table. */
export const OverDenseContent: Story = {
  tags: ['!autodocs'],
  render: (args) => (
    <>
      <Panel className="hx:max-w-3xl hx:p-0">
        <Table density="compact">
          <TableHeader>
            <TableRow>
              <TableHead>No.</TableHead>
              <TableHead>Client</TableHead>
              <TableHead align="right">Amount (CHF)</TableHead>
              <TableHead>Status</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {invoices.map((inv) => (
              <TableRow key={inv.id}>
                <TableCell className="hx:type-data">{inv.id}</TableCell>
                <TableCell className="hx:font-medium">{inv.client}</TableCell>
                <TableCell align="right" className="hx:type-data">
                  {formatAmount(inv.amount, { currency: null })}
                </TableCell>
                <TableCell>
                  <Badge variant={statusVariant[inv.status]}>{inv.status}</Badge>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Panel>
      <Dialog defaultOpen {...args}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Send reminders for 5 overdue invoices?</DialogTitle>
            <DialogDescription>
              Each client receives an email with the invoice attached. Outstanding total:{' '}
              <span className="hx:type-data">{formatAmount(18452.9)}</span>.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <DialogClose render={<Button variant="ghost" />}>Cancel</DialogClose>
            <DialogClose render={<Button />}>Send the reminders</DialogClose>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  ),
};
