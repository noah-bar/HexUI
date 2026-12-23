import type { Meta, StoryObj } from '@storybook/react-vite';
import {
  ChevronsUpDown,
  FileText,
  House,
  LayoutDashboard,
  PanelLeft,
  Plus,
  ReceiptText,
  Search,
  Sun,
  UserRound,
  Users,
  Wallet,
} from 'lucide-react';
import { useState } from 'react';
import { expect, userEvent, within } from 'storybook/test';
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
} from '../page-header/PageHeader';
import { Page, PageContent } from '../page/Page';
import { Panel } from '../panel/Panel';
import {
  Sidebar,
  SidebarBrand,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupAction,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarInset,
  SidebarInsetHeader,
  SidebarMenu,
  SidebarMenuBadge,
  SidebarMenuButton,
  SidebarMenuCollapsible,
  SidebarMenuCollapsibleContent,
  SidebarMenuCollapsibleTrigger,
  SidebarMenuItem,
  SidebarMenuSkeleton,
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
  SidebarProvider,
  SidebarRail,
  SidebarSeparator,
  SidebarTrigger,
  type SidebarProps,
} from './Sidebar';

const meta = {
  title: 'Components/Sidebar',
  component: Sidebar,
  tags: ['autodocs'],
  parameters: { stage: 'bare', docs: { story: { inline: false, iframeHeight: 640 } } },
} satisfies Meta<typeof Sidebar>;

export default meta;
type Story = StoryObj<typeof meta>;

function BrandMark() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M23 12 17.5 21.53H6.5L1 12 6.5 2.47H17.5Z" className="hx:fill-accent" />
    </svg>
  );
}

const pages = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'invoices', label: 'Invoices', icon: ReceiptText, badge: 6 },
  { id: 'quotes', label: 'Quotes', icon: FileText },
  { id: 'customers', label: 'Customers', icon: Users },
];

function App({ collapsible = 'icon' }: Pick<SidebarProps, 'collapsible'>) {
  const [page, setPage] = useState('invoices');
  const label = pages.find((item) => item.id === page)?.label ?? 'Invoices';
  return (
    <SidebarProvider>
      <Sidebar collapsible={collapsible}>
        <SidebarHeader>
          <SidebarBrand href="#">
            <BrandMark />
            <span>Hex-Tech Billing</span>
          </SidebarBrand>
        </SidebarHeader>
        <SidebarSeparator />
        <SidebarContent>
          <SidebarGroup>
            <SidebarGroupLabel>Billing</SidebarGroupLabel>
            <SidebarGroupAction aria-label="New invoice" title="New invoice">
              <Plus />
            </SidebarGroupAction>
            <SidebarGroupContent>
              <SidebarMenu>
                {pages.map((item) => (
                  <SidebarMenuItem key={item.id}>
                    <SidebarMenuButton
                      isActive={page === item.id}
                      tooltip={item.label}
                      onClick={() => setPage(item.id)}
                    >
                      <item.icon />
                      <span>{item.label}</span>
                    </SidebarMenuButton>
                    {item.badge && <SidebarMenuBadge>{item.badge}</SidebarMenuBadge>}
                  </SidebarMenuItem>
                ))}
                <SidebarMenuCollapsible defaultOpen>
                  <SidebarMenuCollapsibleTrigger tooltip="Payments">
                    <Wallet />
                    <span>Payments</span>
                  </SidebarMenuCollapsibleTrigger>
                  <SidebarMenuCollapsibleContent>
                    <SidebarMenuSub>
                      <SidebarMenuSubItem>
                        <SidebarMenuSubButton href="#">Received</SidebarMenuSubButton>
                      </SidebarMenuSubItem>
                      <SidebarMenuSubItem>
                        <SidebarMenuSubButton href="#">Reminders</SidebarMenuSubButton>
                      </SidebarMenuSubItem>
                    </SidebarMenuSub>
                  </SidebarMenuCollapsibleContent>
                </SidebarMenuCollapsible>
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        </SidebarContent>
        <SidebarSeparator />
        <SidebarFooter>
          <SidebarMenu>
            <SidebarMenuItem>
              <SidebarMenuButton tooltip="Light theme">
                <Sun />
                <span>Light theme</span>
              </SidebarMenuButton>
            </SidebarMenuItem>
            <SidebarMenuItem>
              <SidebarMenuButton tooltip="Ada Muller">
                <UserRound />
                <span>Ada Muller</span>
                <ChevronsUpDown className="hx:ms-auto" />
              </SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarFooter>
        <SidebarRail />
      </Sidebar>
      <SidebarInset>
        <SidebarInsetHeader>
          <SidebarTrigger>
            <PanelLeft />
          </SidebarTrigger>
          <SidebarBrand href="#">
            <BrandMark />
            <span>Hex-Tech Billing</span>
          </SidebarBrand>
        </SidebarInsetHeader>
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
                  <BreadcrumbLink href="#">Billing</BreadcrumbLink>
                </BreadcrumbItem>
                <BreadcrumbSeparator />
                <BreadcrumbItem>
                  <BreadcrumbPage>{label}</BreadcrumbPage>
                </BreadcrumbItem>
              </BreadcrumbList>
            </Breadcrumb>
            <PageHeaderHeading className="hx:sr-only">
              <PageHeaderTitle>{label}</PageHeaderTitle>
              <PageHeaderDescription>87 invoices, 6 overdue.</PageHeaderDescription>
            </PageHeaderHeading>
            <PageHeaderActions aria-label={label}>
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
            </PageHeaderActions>
          </PageHeader>
          <PageContent width="full">
            <Panel tabIndex={0} className="hx:h-full hx:overflow-y-auto hx:p-4 hx:text-14">
              {Array.from({ length: 40 }, (_, index) => (
                <p key={index} className="hx:m-0 hx:py-2 hx:text-fg-muted">
                  Invoice <span className="hx:type-data">INV-2026-{String(index + 101).padStart(4, '0')}</span>
                </p>
              ))}
            </Panel>
          </PageContent>
        </Page>
      </SidebarInset>
    </SidebarProvider>
  );
}

/**
 * The only layout: the sidebar is a card 8px from the edges of the window, headed by the brand, with the app-wide
 * commands in its footer; the rail folds it to icons (tooltips name them). Below 768px it becomes a drawer, opened from
 * the `SidebarInsetHeader`.
 */
export const Default: Story = {
  render: () => <App />,
};

/** `offcanvas`: the rail slides it out entirely; the page keeps 8px from the edge. */
export const Offcanvas: Story = {
  render: () => <App collapsible="offcanvas" />,
};

/** `resizable`: drag the edge of the sidebar, or double-click it for the default width. */
export const Resizable: Story = {
  render: () => (
    <SidebarProvider>
      <Sidebar resizable>
        <SidebarContent>
          <SidebarGroup>
            <SidebarGroupLabel>Billing</SidebarGroupLabel>
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton>
                  <FileText />
                  <span>Recurring invoices and payment reminders</span>
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarGroup>
        </SidebarContent>
      </Sidebar>
      <SidebarInset />
    </SidebarProvider>
  ),
  play: async ({ canvasElement }) => {
    const handle = within(canvasElement).getByRole('button', { name: 'Resize sidebar' });
    const width = () => getComputedStyle(handle).getPropertyValue('--hx-sidebar-width');
    const pixels = () => Number(/min\((\d+)px/.exec(width())?.[1]);
    await expect(width()).toBe('14rem');

    await userEvent.pointer([
      { keys: '[MouseLeft>]', target: handle, coords: { clientX: 240, clientY: 100 } },
      { target: handle, coords: { clientX: -2000, clientY: 100 } },
      { keys: '[/MouseLeft]', target: handle },
    ]);
    await expect(pixels()).toBe(160);

    handle.focus();
    await userEvent.keyboard('{ArrowRight}{ArrowRight}{ArrowLeft}');
    await expect(pixels()).toBe(176);

    await userEvent.dblClick(handle);
    await expect(width()).toBe('14rem');
  },
};

/** Placeholders while the navigation loads. */
export const Loading: Story = {
  render: () => (
    <SidebarProvider>
      <Sidebar collapsible="none">
        <SidebarContent>
          <SidebarGroup>
            <SidebarGroupLabel>Billing</SidebarGroupLabel>
            <SidebarMenu>
              {Array.from({ length: 5 }, (_, index) => (
                <SidebarMenuItem key={index}>
                  <SidebarMenuSkeleton showIcon />
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroup>
        </SidebarContent>
      </Sidebar>
      <SidebarInset />
    </SidebarProvider>
  ),
};

export const Toggles: Story = {
  tags: ['!autodocs'],
  render: () => <App />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getAllByRole('link', { name: 'Hex-Tech Billing' })[0]).toBeVisible();
    // From 768px, the rail along the sidebar's edge folds it; the trigger, in the mobile bar, is hidden.
    const rail = canvas.getByTitle('Toggle navigation');
    const sidebar = canvasElement.querySelector('[data-state]');
    await expect(sidebar).toHaveAttribute('data-state', 'expanded');
    await userEvent.click(rail);
    await expect(sidebar).toHaveAttribute('data-state', 'collapsed');
  },
};
