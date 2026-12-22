import type { Meta, StoryObj } from '@storybook/react-vite';
import { House, Pencil, Plus, Save, Search, Trash2, X } from 'lucide-react';
import type { ReactNode } from 'react';
import { expect, within } from 'storybook/test';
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
  DataTable,
  DataTableBody,
  DataTableCell,
  DataTableHead,
  DataTableHeader,
  DataTableRow,
} from '../data-table/DataTable';
import {
  DetailItem,
  DetailList,
  DetailSection,
  DetailView,
  DetailViewContent,
  DetailViewDescription,
  DetailViewHeader,
  DetailViewHeading,
  DetailViewTitle,
} from '../detail-view/DetailView';
import { FormField } from '../field/Field';
import { FormContent, FormRow } from '../form-content/FormContent';
import { Input } from '../input/Input';
import {
  PageHeader,
  PageHeaderActions,
  PageHeaderActionSeparator,
  PageHeaderHeading,
  PageHeaderTitle,
} from '../page-header/PageHeader';
import { Panel } from '../panel/Panel';
import { SidebarInset, SidebarProvider } from '../sidebar/Sidebar';
import { Page, PageContent } from './Page';

const meta = {
  title: 'Components/Page',
  component: Page,
  tags: ['autodocs'],
  parameters: { stage: 'bare', docs: { story: { inline: false, iframeHeight: 560 } } },
} satisfies Meta<typeof Page>;

export default meta;
type Story = StoryObj<typeof meta>;

const clients = Array.from({ length: 30 }, (_, index) => ({
  id: index + 1,
  name: `Client ${String(index + 1).padStart(2, '0')}`,
  email: `client${index + 1}@example.ch`,
}));

function Shell({ children }: { children: ReactNode }) {
  return (
    <SidebarProvider>
      <SidebarInset>{children}</SidebarInset>
    </SidebarProvider>
  );
}

function Crumbs({ children }: { children: ReactNode }) {
  return (
    <Breadcrumb>
      <BreadcrumbList>
        <BreadcrumbItem>
          <BreadcrumbLink href="#">Clients</BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbSeparator />
        <BreadcrumbItem>
          <BreadcrumbPage>{children}</BreadcrumbPage>
        </BreadcrumbItem>
      </BreadcrumbList>
    </Breadcrumb>
  );
}

/**
 * A list: the breadcrumb is the title (the heading stays for screen readers), then the ghost search and create action
 * in the header; the table fills the height.
 */
export const List: Story = {
  render: () => (
    <Shell>
      <Page fill>
        <PageHeader>
          <Breadcrumb>
            <BreadcrumbList>
              <BreadcrumbItem>
                <BreadcrumbLink href="#" aria-label="Home">
                  <House className="hx:size-4" />
                </BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem>
                <BreadcrumbPage>Clients</BreadcrumbPage>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>
          <PageHeaderHeading className="hx:sr-only">
            <PageHeaderTitle>Clients</PageHeaderTitle>
          </PageHeaderHeading>
          <PageHeaderActions aria-label="Clients">
            <Input
              variant="ghost"
              size="sm"
              type="search"
              aria-label="Search clients"
              placeholder="Search…"
              startIcon={<Search />}
              className="hx:flex-1 hx:sm:w-60 hx:sm:flex-none"
            />
            <PageHeaderActionSeparator />
            <Button variant="ghost-primary" size="sm" startIcon={<Plus />} iconOnly="mobile">
              New client
            </Button>
          </PageHeaderActions>
        </PageHeader>
        <PageContent width="full">
          <Panel className="hx:h-full hx:p-0">
            <DataTable>
              <DataTableHeader>
                <DataTableRow>
                  <DataTableHead>Name</DataTableHead>
                  <DataTableHead>Email</DataTableHead>
                </DataTableRow>
              </DataTableHeader>
              <DataTableBody colSpan={2}>
                {clients.map((client) => (
                  <DataTableRow key={client.id} value={client.id}>
                    <DataTableCell>{client.name}</DataTableCell>
                    <DataTableCell>{client.email}</DataTableCell>
                  </DataTableRow>
                ))}
              </DataTableBody>
            </DataTable>
          </Panel>
        </PageContent>
      </Page>
    </Shell>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByRole('heading', { name: 'Clients' })).toBeInTheDocument();
  },
};

/** A form: a sticky header with its title and commands, fields in two panels. */
export const Form: StoryObj<typeof PageContent> = {
  render: (args) => (
    <Shell>
      <form onSubmit={(event) => event.preventDefault()}>
        <Page>
          <PageHeader sticky>
            <Crumbs>Edit</Crumbs>
            <PageHeaderHeading>
              <PageHeaderTitle>Muller SA</PageHeaderTitle>
            </PageHeaderHeading>
            <PageHeaderActions aria-label="Form">
              <Button type="submit" variant="ghost" size="sm" startIcon={<Save />}>
                Save
              </Button>
              <PageHeaderActionSeparator />
              <Button variant="ghost" size="sm" startIcon={<X />}>
                Cancel
              </Button>
            </PageHeaderActions>
          </PageHeader>
          <PageContent {...args}>
            <FormContent>
              {['Name', 'Email', 'Phone'].map((label) => (
                <FormRow key={label}>
                  <FormField label={label}>
                    <Input />
                  </FormField>
                </FormRow>
              ))}
            </FormContent>
            <FormContent>
              {['Street', 'City', 'Country'].map((label) => (
                <FormRow key={label}>
                  <FormField label={label}>
                    <Input />
                  </FormField>
                </FormRow>
              ))}
            </FormContent>
          </PageContent>
        </Page>
      </form>
    </Shell>
  ),
};

export const WithAside: StoryObj<typeof PageContent> = {
  ...Form,
  args: {
    aside: <Panel className="hx:p-4">Customer reference: C-1042</Panel>,
  },
};

export const HideAsideOnMobile: StoryObj<typeof PageContent> = {
  ...WithAside,
  args: { ...WithAside.args, hideAsideOnMobile: true },
};

/** With `asideAfter={1}`, the aside sits between the first and second cards once stacked, on the right beside them. */
export const AsideAfter: StoryObj<typeof PageContent> = {
  ...WithAside,
  args: { ...WithAside.args, asideAfter: 1 },
};

/**
 * A `fill` page whose aside is taller than the page: with `scrollAside`, the summary stays beside the table and scrolls
 * inside its card. Shown at a desktop width, where the aside sits beside the main column.
 */
export const ScrollAside: Story = {
  render: () => (
    <Shell>
      <div className="hx:min-w-[72rem]">
        <Page fill>
          <PageHeader>
            <Crumbs>Muller SA</Crumbs>
          </PageHeader>
          <PageContent
            width="full"
            scrollAside
            aside={
              <DetailView aria-label="Summary">
                <DetailViewContent>
                  {['Contact', 'Billing', 'Delivery', 'Notes'].map((section) => (
                    <DetailSection key={section} title={section}>
                      <DetailList columns={1}>
                        {['Name', 'Email', 'Phone', 'Street', 'City'].map((label) => (
                          <DetailItem key={label} label={label} value={`${section} ${label.toLowerCase()}`} />
                        ))}
                      </DetailList>
                    </DetailSection>
                  ))}
                </DetailViewContent>
              </DetailView>
            }
          >
            <Panel className="hx:h-full hx:p-0">
              <DataTable>
                <DataTableHeader>
                  <DataTableRow>
                    <DataTableHead>Name</DataTableHead>
                    <DataTableHead>Email</DataTableHead>
                  </DataTableRow>
                </DataTableHeader>
                <DataTableBody colSpan={2}>
                  {clients.map((client) => (
                    <DataTableRow key={client.id} value={client.id}>
                      <DataTableCell>{client.name}</DataTableCell>
                      <DataTableCell>{client.email}</DataTableCell>
                    </DataTableRow>
                  ))}
                </DataTableBody>
              </DataTable>
            </Panel>
          </PageContent>
        </Page>
      </div>
    </Shell>
  ),
};

/**
 * A record: the breadcrumb and the commands in the sticky header, the title (hidden there, still read aloud) at the
 * head of its `DetailView`, the fields grouped in sections.
 */
export const Record: Story = {
  render: () => (
    <Shell>
      <Page>
        <PageHeader sticky>
          <Crumbs>Muller SA</Crumbs>
          <PageHeaderHeading className="hx:sr-only">
            <PageHeaderTitle>Muller SA</PageHeaderTitle>
          </PageHeaderHeading>
          <PageHeaderActions aria-label="Client">
            <Button variant="ghost" size="sm" startIcon={<Pencil />}>
              Edit
            </Button>
            <PageHeaderActionSeparator />
            <Button variant="ghost" size="sm" startIcon={<Trash2 />}>
              Delete
            </Button>
          </PageHeaderActions>
        </PageHeader>
        <PageContent>
          <DetailView>
            <DetailViewHeader>
              <DetailViewHeading>
                <DetailViewTitle>Muller SA</DetailViewTitle>
                <DetailViewDescription>Lausanne · Client since 2019</DetailViewDescription>
              </DetailViewHeading>
            </DetailViewHeader>
            <DetailViewContent>
              <DetailSection title="Contact">
                <DetailList columns={2}>
                  <DetailItem label="Email" value="info@muller.ch" />
                  <DetailItem label="Phone" value="+41 21 555 01 02" />
                </DetailList>
              </DetailSection>
              <DetailSection title="Address">
                <DetailList columns={2}>
                  <DetailItem label="Street" value="Avenue de la Gare 12" />
                  <DetailItem label="City" value="1003 Lausanne" />
                </DetailList>
              </DetailSection>
            </DetailViewContent>
          </DetailView>
        </PageContent>
      </Page>
    </Shell>
  ),
};
