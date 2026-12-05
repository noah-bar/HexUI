import type { Meta, StoryObj } from '@storybook/react-vite';
import {
  ChevronsUpDown,
  FileText,
  LayoutDashboard,
  PanelLeft,
  Plus,
  ReceiptText,
  Search,
  Settings,
  Sun,
  UserRound,
  Users,
  Wallet,
} from 'lucide-react';
import { useState } from 'react';
import { expect, userEvent, within } from 'storybook/test';
import { AppHeader, AppHeaderActions, AppHeaderBrand } from '../app-header/AppHeader';
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from '../breadcrumb/Breadcrumb';
import { Button } from '../button/Button';
import { PageHeader, PageHeaderDescription, PageHeaderHeading, PageHeaderTitle } from '../page-header/PageHeader';
import { Page, PageContent } from '../page/Page';
import { Panel } from '../panel/Panel';
import { Tabs, TabsList, TabsPanel, TabsTab } from '../tabs/Tabs';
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

function App({ variant, collapsible = 'icon' }: Pick<SidebarProps, 'variant' | 'collapsible'>) {
  const [page, setPage] = useState('invoices');
  return (
    <SidebarProvider>
      <AppHeader>
        <SidebarTrigger>
          <PanelLeft />
        </SidebarTrigger>
        <AppHeaderBrand href="#">
          <BrandMark /> Hex-Tech Billing
        </AppHeaderBrand>
        <AppHeaderActions>
          <Button variant="header" size="sm" iconOnly startIcon={<Search />}>
            Search
          </Button>
          <Button variant="header" size="sm" iconOnly startIcon={<UserRound />}>
            Account
          </Button>
        </AppHeaderActions>
      </AppHeader>
      <Sidebar variant={variant} collapsible={collapsible}>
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
        <SidebarFooter>
          <SidebarMenu>
            <SidebarMenuItem>
              <SidebarMenuButton tooltip="Settings">
                <Settings />
                <span>Settings</span>
              </SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarFooter>
        <SidebarRail />
      </Sidebar>
      <SidebarInset>
        <div className="hx:flex hx:flex-col hx:gap-6 hx:p-6">
          <PageHeader>
            <Breadcrumb>
              <BreadcrumbList>
                <BreadcrumbItem>
                  <BreadcrumbLink href="#">Billing</BreadcrumbLink>
                </BreadcrumbItem>
                <BreadcrumbSeparator />
                <BreadcrumbItem>
                  <BreadcrumbPage>{pages.find((item) => item.id === page)?.label ?? 'Invoices'}</BreadcrumbPage>
                </BreadcrumbItem>
              </BreadcrumbList>
            </Breadcrumb>
            <PageHeaderHeading>
              <PageHeaderTitle>{pages.find((item) => item.id === page)?.label ?? 'Invoices'}</PageHeaderTitle>
              <PageHeaderDescription>87 invoices, 6 overdue.</PageHeaderDescription>
            </PageHeaderHeading>
          </PageHeader>
          <Tabs defaultValue="open">
            <TabsList>
              <TabsTab value="open">Open</TabsTab>
              <TabsTab value="paid">Paid</TabsTab>
              <TabsTab value="drafts">Drafts</TabsTab>
            </TabsList>
            <TabsPanel value="open">
              <Panel className="hx:h-64 hx:p-4 hx:text-14 hx:text-fg-muted">The open invoices.</Panel>
            </TabsPanel>
            <TabsPanel value="paid">
              <Panel className="hx:h-64 hx:p-4 hx:text-14 hx:text-fg-muted">The paid invoices.</Panel>
            </TabsPanel>
            <TabsPanel value="drafts">
              <Panel className="hx:h-64 hx:p-4 hx:text-14 hx:text-fg-muted">The drafts.</Panel>
            </TabsPanel>
          </Tabs>
        </div>
      </SidebarInset>
    </SidebarProvider>
  );
}

/** A column against the edge, under the AppHeader; the trigger folds it down to icons (tooltips name them). */
export const Default: Story = {
  render: () => <App />,
};

/** `floating`: a card beside the page. */
export const Floating: Story = {
  render: () => <App variant="floating" />,
};

/** `inset`: a gray column with no edge; the page becomes a card. */
export const Inset: Story = {
  render: () => <App variant="inset" />,
};

/** `offcanvas`: the trigger slides it out entirely. */
export const Offcanvas: Story = {
  render: () => <App collapsible="offcanvas" />,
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
    // The first one is the SidebarTrigger in the AppHeader; the second, the rail along the sidebar's edge.
    const [trigger] = canvas.getAllByRole('button', { name: 'Toggle navigation' });
    await expect(trigger).toHaveAttribute('aria-expanded', 'true');
    await userEvent.click(trigger);
    await expect(trigger).toHaveAttribute('aria-expanded', 'false');
  },
};

/**
 * Without an `AppHeader`: the brand heads the sidebar (`SidebarBrand`), the app-wide commands sit in its footer, and
 * below 768px a mobile-only `SidebarInsetHeader` carries the trigger that opens the drawer.
 */
export const WithoutAppHeader: Story = {
  render: () => (
    <SidebarProvider>
      <Sidebar collapsible="icon">
        <SidebarHeader>
          <SidebarBrand href="#">
            <BrandMark />
            <span>Hex-Tech Billing</span>
          </SidebarBrand>
        </SidebarHeader>
        <SidebarSeparator />
        <SidebarContent>
          <SidebarGroup>
            <SidebarGroupContent>
              <SidebarMenu>
                {pages.map((item) => (
                  <SidebarMenuItem key={item.id}>
                    <SidebarMenuButton isActive={item.id === 'invoices'} tooltip={item.label}>
                      <item.icon />
                      <span>{item.label}</span>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                ))}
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
        <SidebarInsetHeader mobileOnly>
          <SidebarTrigger>
            <PanelLeft />
          </SidebarTrigger>
          <SidebarBrand href="#">
            <BrandMark />
            <span>Hex-Tech Billing</span>
          </SidebarBrand>
        </SidebarInsetHeader>
        <Page>
          <PageHeader sticky>
            <PageHeaderHeading>
              <PageHeaderTitle>Invoices</PageHeaderTitle>
            </PageHeaderHeading>
          </PageHeader>
          <PageContent>
            <Panel className="hx:h-96 hx:p-4 hx:text-14 hx:text-fg-muted">The invoices.</Panel>
          </PageContent>
        </Page>
      </SidebarInset>
    </SidebarProvider>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getAllByRole('link', { name: 'Hex-Tech Billing' })[0]).toBeVisible();
  },
};
