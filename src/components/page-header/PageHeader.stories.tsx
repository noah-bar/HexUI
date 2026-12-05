import type { Meta, StoryObj } from '@storybook/react-vite';
import { Columns3, Copy, Download, Filter, Pencil, Plus, Search, Send, Trash2 } from 'lucide-react';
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
import { Input } from '../input/Input';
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

function Crumbs() {
  return (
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
  );
}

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

/** In its own `Panel`: the breadcrumb, the title with its status and summary, then the commands. */
export const Default: Story = {
  render: () => (
    <PageHeader className="hx:max-w-3xl">
      <Crumbs />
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

/**
 * On a record's page: the breadcrumb and the commands; the title is the `DetailView`'s, and stays here for screen
 * readers only.
 */
export const Record: Story = {
  render: () => (
    <PageHeader className="hx:max-w-3xl">
      <Crumbs />
      <PageHeaderHeading className="hx:sr-only">
        <PageHeaderTitle>Muller SA</PageHeaderTitle>
      </PageHeaderHeading>
      <Actions />
    </PageHeader>
  ),
};

/** A form without commands: the breadcrumb and the title. */
export const TitleOnly: Story = {
  render: () => (
    <PageHeader className="hx:max-w-3xl">
      <Crumbs />
      <PageHeaderHeading>
        <PageHeaderTitle>Invoices</PageHeaderTitle>
        <PageHeaderDescription>87 invoices, 6 overdue.</PageHeaderDescription>
      </PageHeaderHeading>
    </PageHeader>
  ),
};

/**
 * A list: everything ghost, grouped on the left. The search (`Input variant="ghost"`), a separator, the create action
 * (`ghost-primary`), a separator, then the other commands.
 */
export const List: Story = {
  render: () => (
    <PageHeader className="hx:max-w-3xl">
      <Breadcrumb>
        <BreadcrumbList>
          <BreadcrumbItem>
            <BreadcrumbPage>Invoices</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>
      <PageHeaderHeading className="hx:sr-only">
        <PageHeaderTitle>Invoices</PageHeaderTitle>
      </PageHeaderHeading>
      <PageHeaderActions aria-label="Invoices">
        <Input
          variant="ghost"
          size="sm"
          type="search"
          startIcon={<Search />}
          placeholder="Search…"
          aria-label="Search invoices"
          className="hx:flex-1 hx:sm:w-60 hx:sm:flex-none"
        />
        <PageHeaderActionSeparator />
        <Button variant="ghost-primary" size="sm" startIcon={<Plus />} iconOnly="mobile">
          New invoice
        </Button>
        <PageHeaderActionSeparator />
        <Button variant="ghost" size="sm" startIcon={<Filter />} iconOnly="mobile">
          Filters
        </Button>
        <Button variant="ghost" size="sm" startIcon={<Download />} iconOnly="mobile">
          Export
        </Button>
        <Button variant="ghost" size="sm" startIcon={<Columns3 />} iconOnly="mobile">
          Columns
        </Button>
      </PageHeaderActions>
    </PageHeader>
  ),
};
