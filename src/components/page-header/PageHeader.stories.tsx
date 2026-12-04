import type { Meta, StoryObj } from '@storybook/react-vite';
import { Copy, Download, Pencil, Send, Trash2 } from 'lucide-react';
import { Badge } from '../badge/Badge';
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from '../breadcrumb/Breadcrumb';
import { Button } from '../button/Button';
import {
  PageHeader,
  PageHeaderActions,
  PageHeaderActionSeparator,
  PageHeaderDescription,
  PageHeaderHeading,
  PageHeaderTitle,
} from './PageHeader';

const meta = {
  title: 'Components/PageHeader',
  component: PageHeader,
  tags: ['autodocs'],
} satisfies Meta<typeof PageHeader>;

export default meta;
type Story = StoryObj<typeof meta>;

function Actions() {
  return (
    <PageHeaderActions aria-label="Invoice actions">
      <Button variant="ghost" size="sm" startIcon={<Pencil />} iconOnly="mobile">
        Edit
      </Button>
      <Button variant="ghost" size="sm" startIcon={<Send />} iconOnly="mobile">
        Send
      </Button>
      <Button variant="ghost" size="sm" startIcon={<Copy />} iconOnly="mobile">
        Duplicate
      </Button>
      <PageHeaderActionSeparator />
      <Button variant="ghost" size="sm" startIcon={<Download />} iconOnly="mobile">
        Download PDF
      </Button>
      <Button variant="ghost" size="sm" startIcon={<Trash2 />} iconOnly="mobile">
        Delete
      </Button>
    </PageHeaderActions>
  );
}

export const Default: Story = {
  render: () => (
    <PageHeader className="hx:max-w-3xl">
      <Breadcrumb>
        <BreadcrumbList>
          <BreadcrumbItem>
            <BreadcrumbLink href="#">Invoices</BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbPage className="hx:type-data">INV-2026-0142</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>
      <PageHeaderHeading>
        <div className="hx:flex hx:flex-wrap hx:items-center hx:gap-3">
          <PageHeaderTitle>Muller SA</PageHeaderTitle>
          <Badge variant="warning">Overdue</Badge>
        </div>
        <PageHeaderDescription>
          Invoice <span className="hx:type-data">INV-2026-0142</span> of{' '}
          <span className="hx:type-data">01.11.2026</span>, due on <span className="hx:type-data">01.12.2026</span>.
        </PageHeaderDescription>
      </PageHeaderHeading>
      <Actions />
    </PageHeader>
  ),
};

/** Title only, with the main action on the right. */
export const Simple: Story = {
  render: () => (
    <PageHeader className="hx:max-w-3xl">
      <div className="hx:flex hx:flex-wrap hx:items-end hx:justify-between hx:gap-3">
        <PageHeaderHeading>
          <PageHeaderTitle>Invoices</PageHeaderTitle>
          <PageHeaderDescription>87 invoices, 6 overdue.</PageHeaderDescription>
        </PageHeaderHeading>
        <Button>New invoice</Button>
      </div>
    </PageHeader>
  ),
};
