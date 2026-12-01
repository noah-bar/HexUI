import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, userEvent, waitFor, within } from 'storybook/test';
import { cn } from '../../lib/cn';
import { formatAmount, formatDate, formatPhone } from '../../lib/swiss';
import { Badge } from '../badge/Badge';
import { Button } from '../button/Button';
import { Panel } from '../panel/Panel';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../table/Table';
import {
  Sheet,
  SheetBody,
  SheetClose,
  SheetCloseButton,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from './Sheet';

const meta = {
  title: 'Components/Sheet',
  component: Sheet,
  tags: ['autodocs'],
} satisfies Meta<typeof Sheet>;

export default meta;
type Story = StoryObj<typeof meta>;

const invoices = [
  { id: 'F-2026-1084', date: '2026-10-04', amount: 8420, status: 'Paid' },
  { id: 'F-2026-1041', date: '2026-09-12', amount: 3760, status: 'Paid' },
  { id: 'F-2026-0998', date: '2026-08-28', amount: 6195.5, status: 'Pending' },
] as const;

/** A record's details from a list: the list stays in view behind. */
export const Default: Story = {
  render: (args) => (
    <Panel className="hx:max-w-2xl hx:p-6">
      <div className="hx:flex hx:items-center hx:justify-between hx:gap-5">
        <div>
          <p className="hx:text-14 hx:font-semibold hx:text-fg">Léman Immobilier SA</p>
          <p className="hx:mt-1 hx:text-13 hx:text-fg-muted">Lausanne · Client since 2022</p>
        </div>
        <Sheet {...args}>
          <SheetTrigger render={<Button variant="outline" />}>View client</SheetTrigger>
          <SheetContent>
            <SheetHeader>
              <SheetTitle>Léman Immobilier SA</SheetTitle>
              <SheetDescription>Contact details, billing and recent activity.</SheetDescription>
              <SheetCloseButton aria-label="Close client details" />
            </SheetHeader>
            <SheetBody className="hx:flex hx:flex-col hx:gap-8">
              <section>
                <h3 className="hx:type-label hx:text-fg-muted">Main contact</h3>
                <dl className="hx:mt-3 hx:grid hx:grid-cols-[auto_1fr] hx:gap-x-5 hx:gap-y-2 hx:text-14">
                  <dt className="hx:text-fg-muted">Name</dt>
                  <dd className="hx:text-right">Sophie Rochat</dd>
                  <dt className="hx:text-fg-muted">Email</dt>
                  <dd className="hx:text-right">s.rochat@leman-immo.ch</dd>
                  <dt className="hx:text-fg-muted">Phone</dt>
                  <dd className="hx:text-right hx:type-data">{formatPhone('0215550184', { withPrefix: true })}</dd>
                </dl>
              </section>
              <section>
                <div className="hx:flex hx:items-center hx:justify-between hx:gap-3">
                  <h3 className="hx:type-label hx:text-fg-muted">Latest invoices</h3>
                  <Badge variant="success" dot>
                    Up to date
                  </Badge>
                </div>
                <div className="hx:mt-3 hx:flex hx:flex-col hx:divide-y hx:divide-border">
                  {invoices.map((invoice) => (
                    <div key={invoice.id} className="hx:flex hx:items-center hx:justify-between hx:gap-4 hx:py-3">
                      <div>
                        <p className="hx:type-data hx:text-14">{invoice.id}</p>
                        <p className="hx:type-data hx:text-13 hx:text-fg-muted">{formatDate(invoice.date)}</p>
                      </div>
                      <div className="hx:flex hx:flex-col hx:items-end hx:gap-1">
                        <p className="hx:type-data hx:text-14">{formatAmount(invoice.amount)}</p>
                        <Badge variant={invoice.status === 'Paid' ? 'success' : 'warning'}>{invoice.status}</Badge>
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            </SheetBody>
            <SheetFooter>
              <SheetClose render={<Button variant="ghost" />}>Close</SheetClose>
              <Button>Edit the client</Button>
            </SheetFooter>
          </SheetContent>
        </Sheet>
      </div>
    </Panel>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const body = within(canvasElement.ownerDocument.body);
    const trigger = canvas.getByRole('button', { name: 'View client' });
    await userEvent.click(trigger);
    const sheet = await body.findByRole('dialog', { name: 'Léman Immobilier SA' });
    await userEvent.click(within(sheet).getByRole('button', { name: 'Close client details' }));
    await waitFor(() => expect(body.queryByRole('dialog')).not.toBeInTheDocument());
    await expect(trigger).toHaveFocus();
  },
};

/** `side="left"` and `size="sm"`: the navigation on small screens. */
export const FromLeft: Story = {
  render: (args) => (
    <Sheet {...args}>
      <SheetTrigger render={<Button variant="outline" />}>Open navigation</SheetTrigger>
      <SheetContent side="left" size="sm">
        <SheetHeader>
          <SheetTitle>Hex Finance</SheetTitle>
          <SheetDescription>Workspace navigation.</SheetDescription>
          <SheetCloseButton aria-label="Close navigation" />
        </SheetHeader>
        <SheetBody className="hx:px-3">
          <nav aria-label="Main navigation" className="hx:flex hx:flex-col hx:gap-0.5">
            {['Dashboard', 'Clients', 'Quotes', 'Invoices', 'Reports'].map((item, index) => (
              <a
                key={item}
                href="#"
                aria-current={index === 1 ? 'page' : undefined}
                className={cn(
                  'hx:rounded-sm hx:px-3 hx:py-2 hx:text-14 hx:focus-ring',
                  index === 1
                    ? 'hx:bg-surface-hover hx:font-semibold hx:text-fg'
                    : 'hx:text-fg-secondary hx:hover:bg-surface-hover hx:hover:text-fg',
                )}
              >
                {item}
              </a>
            ))}
          </nav>
        </SheetBody>
      </SheetContent>
    </Sheet>
  ),
};

/** `side="bottom"`: a short panel, such as bulk actions on mobile. */
export const FromBottom: Story = {
  render: (args) => (
    <Sheet {...args}>
      <SheetTrigger render={<Button variant="outline" />}>3 invoices selected</SheetTrigger>
      <SheetContent side="bottom" size="sm">
        <SheetHeader>
          <SheetTitle>3 invoices selected</SheetTitle>
          <SheetDescription>
            Total <span className="hx:type-data">{formatAmount(18375.5)}</span>
          </SheetDescription>
          <SheetCloseButton aria-label="Close actions" />
        </SheetHeader>
        <SheetFooter>
          <SheetClose render={<Button variant="ghost" />}>Cancel</SheetClose>
          <Button variant="outline">Export as PDF</Button>
          <Button>Send the reminders</Button>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  ),
};

const denseInvoices = Array.from({ length: 18 }, (_, index) => ({
  id: `F-2026-${1102 - index}`,
  client: ['Atelier Nord', 'Alpina Logistique', 'Cabinet du Rhône', 'Montreux Conseil'][index % 4],
  amount: 1250 + index * 684.75,
}));

/** Worst case: over a dense table, with a long scrolling body between a fixed header and footer. */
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
            </TableRow>
          </TableHeader>
          <TableBody>
            {denseInvoices.map((invoice) => (
              <TableRow key={invoice.id}>
                <TableCell className="hx:type-data">{invoice.id}</TableCell>
                <TableCell className="hx:font-medium">{invoice.client}</TableCell>
                <TableCell align="right" className="hx:type-data">
                  {formatAmount(invoice.amount, { currency: null })}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Panel>
      <Sheet defaultOpen {...args}>
        <SheetContent size="lg">
          <SheetHeader>
            <SheetTitle>Invoices to review</SheetTitle>
            <SheetDescription>18 imported documents need approval before posting.</SheetDescription>
            <SheetCloseButton aria-label="Close review" />
          </SheetHeader>
          <SheetBody className="hx:flex hx:flex-col hx:gap-3">
            {denseInvoices.map((invoice, index) => (
              <Panel key={invoice.id} className="hx:p-4">
                <div className="hx:flex hx:items-start hx:justify-between hx:gap-4">
                  <div>
                    <p className="hx:type-data hx:text-14">{invoice.id}</p>
                    <p className="hx:mt-1 hx:text-13 hx:text-fg-muted">{invoice.client}</p>
                  </div>
                  <Badge variant={index % 3 === 0 ? 'warning' : 'neutral'}>
                    {index % 3 === 0 ? 'Discrepancy found' : 'To review'}
                  </Badge>
                </div>
                <p className="hx:mt-3 hx:text-right hx:type-data hx:text-14 hx:font-semibold">
                  {formatAmount(invoice.amount)}
                </p>
              </Panel>
            ))}
          </SheetBody>
          <SheetFooter>
            <SheetClose render={<Button variant="ghost" />}>Later</SheetClose>
            <Button>Approve the selection</Button>
          </SheetFooter>
        </SheetContent>
      </Sheet>
    </>
  ),
};
