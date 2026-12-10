import type { Meta, StoryObj } from '@storybook/react-vite';
import { Building2, Mail, MoreHorizontal, Pencil } from 'lucide-react';
import { expect, waitFor, within } from 'storybook/test';
import { formatAmount, formatIban } from '../../lib/swiss';
import { Badge } from '../badge/Badge';
import { Button } from '../button/Button';
import { TabsTab } from '../tabs/Tabs';
import {
  DetailItem,
  DetailList,
  DetailSection,
  DetailView,
  DetailViewActions,
  DetailViewContent,
  DetailViewDescription,
  DetailViewHeader,
  DetailViewHeading,
  DetailViewImage,
  DetailViewMeta,
  DetailViewTabs,
  DetailViewTabsList,
  DetailViewTabsPanel,
  DetailViewTitle,
} from './DetailView';

const meta = {
  title: 'Components/DetailView',
  component: DetailView,
  tags: ['autodocs'],
} satisfies Meta<typeof DetailView>;

export default meta;
type Story = StoryObj<typeof meta>;

function Header() {
  return (
    <DetailViewHeader>
      <DetailViewImage>
        <Building2 />
      </DetailViewImage>
      <DetailViewHeading>
        <div className="hx:flex hx:items-center hx:gap-2">
          <DetailViewTitle>Muller SA</DetailViewTitle>
          <Badge variant="success">Active</Badge>
        </div>
        <DetailViewDescription>Avenue de la Gare 12, 1003 Lausanne</DetailViewDescription>
        <DetailViewMeta>
          Customer <span className="hx:type-data">C-0042</span> since <span className="hx:type-data">14.03.2019</span>
        </DetailViewMeta>
      </DetailViewHeading>
      <DetailViewActions>
        <Button variant="ghost" size="sm" startIcon={<Pencil />} iconOnly="mobile">
          Edit
        </Button>
        <Button variant="ghost" size="sm" iconOnly startIcon={<MoreHorizontal />}>
          More actions
        </Button>
      </DetailViewActions>
    </DetailViewHeader>
  );
}

function Fields() {
  return (
    <>
      <DetailSection title="Contact">
        <DetailList columns={3}>
          <DetailItem label="Contact person" value="Léa Muller" />
          <DetailItem
            label="Email"
            value={
              <a href="mailto:lea@muller.ch" className="hx:inline-flex hx:items-center hx:gap-1 hx:text-link">
                <Mail className="hx:size-3.5" /> lea@muller.ch
              </a>
            }
          />
          <DetailItem label="Phone" value={<span className="hx:type-data">+41 21 555 12 34</span>} />
        </DetailList>
      </DetailSection>
      <DetailSection title="Billing">
        <DetailList columns={3}>
          <DetailItem
            label="IBAN"
            value={<span className="hx:type-data">{formatIban('CH9300762011623852957')}</span>}
          />
          <DetailItem label="Payment terms" value="30" unit="days" />
          <DetailItem label="Open balance" value={<span className="hx:type-data">{formatAmount(12450.5)}</span>} />
          <DetailItem label="VAT number" value="" />
          <DetailItem
            label="Notes"
            span="full"
            value={'Invoices by email only.\nCall before the 20th for any change.'}
          />
        </DetailList>
      </DetailSection>
    </>
  );
}

export const Default: Story = {
  render: () => (
    <DetailView className="hx:max-w-3xl">
      <Header />
      <DetailViewContent>
        <Fields />
      </DetailViewContent>
    </DetailView>
  ),
};

/** Tabs under the header; the active one is marked by the Flame slash. */
export const WithTabs: Story = {
  render: () => (
    <DetailView className="hx:max-w-3xl">
      <Header />
      <DetailViewTabs defaultValue="details">
        <DetailViewTabsList>
          <TabsTab value="details">Details</TabsTab>
          <TabsTab value="invoices">Invoices</TabsTab>
          <TabsTab value="history">History</TabsTab>
        </DetailViewTabsList>
        <DetailViewTabsPanel value="details">
          <Fields />
        </DetailViewTabsPanel>
        <DetailViewTabsPanel value="invoices" className="hx:text-14 hx:text-fg-muted">
          23 invoices, 1 overdue.
        </DetailViewTabsPanel>
        <DetailViewTabsPanel value="history" className="hx:text-14 hx:text-fg-muted">
          Created on 14.03.2019.
        </DetailViewTabsPanel>
      </DetailViewTabs>
    </DetailView>
  ),
};

/**
 * `fit` sets the columns from the details rather than the container alone: as many as the widest detail allows, up to
 * `columns`. A detail wider than half the list takes a whole row, without `span="full"`.
 */
export const Fit: Story = {
  render: () => (
    <DetailView className="hx:max-w-3xl">
      <DetailViewContent>
        <DetailSection title="Stock item" level={2}>
          <DetailList fit data-testid="short">
            <DetailItem label="Reference" value={<span className="hx:type-data">ST-1042</span>} />
            <DetailItem label="Unit" value="pce" />
            <DetailItem label="Stock" value={<span className="hx:type-data">48</span>} />
            <DetailItem label="Minimum" value={<span className="hx:type-data">10</span>} />
          </DetailList>
        </DetailSection>
        <DetailSection title="Supplier" level={2}>
          <DetailList fit data-testid="long">
            <DetailItem label="Name" value="Muller SA" />
            <DetailItem label="Phone" value={<span className="hx:type-data">+41 21 555 12 34</span>} />
            <DetailItem
              label="Delivery address"
              value="Muller SA, Service des achats, Avenue de la Gare 12, Bâtiment B, 3e étage, Case postale 245, 1003 Lausanne, Switzerland"
            />
            <DetailItem label="Delivery" value="3" unit="days" />
          </DetailList>
        </DetailSection>
      </DetailViewContent>
    </DetailView>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const columns = (testId: string) =>
      getComputedStyle(canvas.getByTestId(testId)).gridTemplateColumns.split(' ').length;
    // Short details share a row even below the container's first breakpoint, where the list would have one column.
    await expect(columns('short')).toBeGreaterThan(1);
    await expect(columns('long')).toBeGreaterThan(1);
    const address = canvas.getByText('Delivery address').parentElement;
    await expect(address).toHaveAttribute('data-fit', 'full');
    await expect(canvas.getByText('Name').parentElement).not.toHaveAttribute('data-fit');
  },
};

/**
 * `inline` puts the value after its label on one line, for a dense record. A text wraps under the label; other content,
 * such as a badge, keeps its own column. Combined with `fit`, the columns follow the length of each line.
 */
export const Inline: Story = {
  render: () => (
    <DetailView className="hx:max-w-3xl">
      <DetailViewContent>
        <DetailSection title="Stock item" level={2}>
          <DetailList inline fit>
            <DetailItem label="Reference" value={<span className="hx:type-data">ST-1042</span>} />
            <DetailItem label="Status" value={<Badge variant="success">Active</Badge>} />
            <DetailItem label="Stock" value={48} unit="pce" />
            <DetailItem label="Minimum" value={10} unit="pce" />
            <DetailItem label="Supplier" value="Muller SA" />
            <DetailItem label="Location" value="" />
            <DetailItem
              label="Description"
              value="Stainless steel hexagon socket screw, M8 × 40, for the assembly of the frame and its covers."
            />
          </DetailList>
        </DetailSection>
      </DetailViewContent>
    </DetailView>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const item = (label: string) => canvas.getByText(label).parentElement;
    // A text flows after its label; a badge keeps its own column beside it.
    await expect(item('Supplier')).toHaveAttribute('data-inline', 'flow');
    await expect(item('Location')).toHaveAttribute('data-inline', 'flow');
    await expect(item('Status')).toHaveAttribute('data-inline', 'row');
  },
};

type Attributes = Record<string, string>;

/** The same fields, with values of other lengths: the packing changes with them. */
const shortValues: Attributes = {
  Colour: 'Grey',
  Material: 'Steel',
  'Assembly notes':
    'Tighten in a cross pattern to 25 Nm, then check the alignment of the frame and its covers once the glue has set, before any load test on the bench.',
  Weight: '1.2 kg',
  Finish: 'Brushed',
  Supplier: 'Muller SA',
  Thread: 'M8',
  Packaging: 'Box of 50',
  Certification: 'ISO 9001',
  Storage: 'Dry',
  Warranty: '2 years',
};

const longValues: Attributes = {
  Colour: 'Anthracite grey, RAL 7016',
  Material: 'Stainless steel A4-70, for marine and chemical environments',
  'Assembly notes': 'None',
  Weight: '1.2 kg',
  Finish: 'Brushed, then passivated',
  Supplier: 'Muller SA, Avenue de la Gare 12, 1003 Lausanne',
  Thread: 'M8',
  Packaging: 'Box of 50',
  Certification: 'ISO 9001, ISO 14001 and the EN 1090-2 execution class EXC2 for load-bearing steel structures',
  Storage: 'Dry',
  Warranty: '2 years',
};

function Attributes({ values, testId, inline }: { values: Attributes; testId?: string; inline?: boolean }) {
  return (
    <DetailList pack inline={inline} columns={3} data-testid={testId}>
      {Object.entries(values).map(([label, value]) => (
        <DetailItem key={label} label={label} value={value} />
      ))}
    </DetailList>
  );
}

/**
 * `pack` fits the columns like `fit`, then fills the rows: a long detail spans the columns it needs, and a later short
 * one moves up into the row it would leave half empty. The page order follows, for screen readers and the keyboard.
 * Both lists hold the same fields in the same order; only the length of their values differs.
 */
export const Pack: Story = {
  render: () => (
    <DetailView className="hx:max-w-3xl">
      <DetailViewContent>
        <DetailSection title="Short values, one long note" level={2}>
          <Attributes values={shortValues} testId="pack" />
        </DetailSection>
        <DetailSection title="Longer values" level={2}>
          <Attributes values={longValues} />
        </DetailSection>
      </DetailViewContent>
    </DetailView>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const list = canvas.getByTestId('pack');
    const labels = () => [...list.querySelectorAll('dt')].map((label) => label.textContent);
    // Weight moves up beside Colour and Material, into the row the long note would leave half empty.
    await waitFor(() => expect(labels().slice(0, 4)).toEqual(['Colour', 'Material', 'Weight', 'Assembly notes']));
    // Packing reorders, never drops or repeats a detail.
    await expect([...labels()].sort()).toEqual(Object.keys(shortValues).sort());
    await expect(within(list).getByText('Assembly notes').parentElement).toHaveAttribute('data-fit', 'full');
  },
};

/** `pack` with `inline`: the same fields, each label and value on one line. */
export const PackInline: Story = {
  render: () => (
    <DetailView className="hx:max-w-3xl">
      <DetailViewContent>
        <DetailSection title="Short values, one long note" level={2}>
          <Attributes values={shortValues} inline testId="pack-inline" />
        </DetailSection>
        <DetailSection title="Longer values" level={2}>
          <Attributes values={longValues} inline />
        </DetailSection>
      </DetailViewContent>
    </DetailView>
  ),
  play: async ({ canvasElement }) => {
    const list = within(canvasElement).getByTestId('pack-inline');
    const labels = () => [...list.querySelectorAll('dt')].map((label) => label.textContent);
    await waitFor(() => expect(labels().slice(0, 4)).toEqual(['Colour', 'Material', 'Weight', 'Assembly notes']));
    await expect(within(list).getByText('Weight').parentElement).toHaveAttribute('data-inline', 'flow');
  },
};
