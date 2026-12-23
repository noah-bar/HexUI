import type { Meta, StoryObj } from '@storybook/react-vite';
import { Download, Plus, QrCode, Trash2 } from 'lucide-react';
import { expect, fn, userEvent, waitFor, within } from 'storybook/test';
import { PageHeader, PageHeaderActions } from '../page-header/PageHeader';
import { OverflowAction, OverflowActions, OverflowSeparator } from './OverflowActions';

const meta = {
  title: 'Components/OverflowActions',
  component: OverflowActions,
  tags: ['autodocs'],
  args: { label: 'More actions', children: null },
} satisfies Meta<typeof OverflowActions>;

export default meta;
type Story = StoryObj<typeof meta>;

/**
 * The commands of a toolbar, written once: ghost buttons on a wide screen, a `…` menu on a phone (below 768px), which
 * opens as a sheet from the bottom. The scan is `pinned`: it stays a button on a phone, before the `…`. Narrow the
 * window to see it fold.
 */
export const Default: Story = {
  render: () => (
    <PageHeader>
      <PageHeaderActions aria-label="Devices">
        <OverflowActions label="More actions" sheetTitle="Devices">
          <OverflowAction
            icon={<Plus />}
            label="New device"
            showLabel
            variant="primary"
            render={<a href="#create" />}
          />
          <OverflowSeparator />
          <OverflowAction icon={<QrCode />} label="Scan a QR code" pinned />
          <OverflowAction icon={<Download />} label="Export" />
          <OverflowAction icon={<Trash2 />} label="Delete all" variant="danger" />
        </OverflowActions>
      </PageHeaderActions>
    </PageHeader>
  ),
};

/** `triggerText` writes a word beside the dots, where there is room; the accessible name stays `label`. */
export const WithText: Story = {
  render: () => (
    <PageHeader>
      <PageHeaderActions aria-label="Device">
        <OverflowActions label="More actions" triggerText="More">
          <OverflowAction icon={<QrCode />} label="QR code" showLabel />
          <OverflowAction icon={<Download />} label="Export" showLabel />
        </OverflowActions>
      </PageHeaderActions>
    </PageHeader>
  ),
};

// Tests, kept out of the docs. A `query` that never or always matches fixes the layout whatever the window.

const onExport = fn();

function TestToolbar({ query, triggerText }: { query: string; triggerText?: string }) {
  return (
    <PageHeader>
      <PageHeaderActions aria-label="Devices">
        <OverflowActions label="More actions" query={query} triggerText={triggerText}>
          <OverflowAction
            icon={<Plus />}
            label="New device"
            showLabel
            variant="primary"
            render={<a href="#create" />}
          />
          <OverflowSeparator />
          <OverflowAction icon={<QrCode />} label="Scan a QR code" pinned />
          <OverflowAction icon={<Download />} label="Export" onClick={onExport} />
        </OverflowActions>
      </PageHeaderActions>
    </PageHeader>
  );
}

export const WideButtons: Story = {
  tags: ['!autodocs'],
  render: () => <TestToolbar query="(max-width: 0px)" />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    // A Button rendered as a link keeps the button role, as everywhere in hex-ui.
    await expect(canvas.getByRole('button', { name: 'New device' })).toHaveAttribute('href', '#create');
    onExport.mockClear();
    await userEvent.click(canvas.getByRole('button', { name: 'Export' }));
    await expect(onExport).toHaveBeenCalled();
    await expect(canvas.queryByRole('button', { name: 'More actions' })).toBeNull();
  },
};

export const FoldedMenu: Story = {
  tags: ['!autodocs'],
  render: () => <TestToolbar query="(min-width: 0px)" />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    // The pinned scan comes before the `…`; the others are in the menu.
    const buttons = canvas.getAllByRole('button').map((button) => button.textContent);
    await expect(buttons).toEqual(['Scan a QR code', 'More actions']);
    await userEvent.click(canvas.getByRole('button', { name: 'More actions' }));
    const body = within(document.body);
    await expect(await body.findByRole('menuitem', { name: 'New device' })).toHaveAttribute('href', '#create');
    const menu = within(body.getByRole('menu'));
    await expect(menu.getByRole('separator')).toBeInTheDocument();
    await expect(menu.queryByRole('menuitem', { name: 'Scan a QR code' })).toBeNull();
    onExport.mockClear();
    await userEvent.click(body.getByRole('menuitem', { name: 'Export' }));
    await expect(onExport).toHaveBeenCalled();
    // Picking closes the menu: wait for it to go, or axe would check it halfway.
    await waitFor(() => expect(body.queryByRole('menu')).not.toBeInTheDocument());
  },
};

/** A group whose only action is pinned leaves no rule behind it in the menu, wherever it is. */
export const PinnedGroups: Story = {
  tags: ['!autodocs'],
  render: () => (
    <PageHeader>
      <PageHeaderActions aria-label="Devices">
        <OverflowActions label="More actions" query="(min-width: 0px)">
          <OverflowAction icon={<QrCode />} label="Scan first" pinned />
          <OverflowSeparator />
          <OverflowAction icon={<Plus />} label="New device" render={<a href="#create" />} />
          <OverflowSeparator />
          <OverflowAction icon={<QrCode />} label="Scan between" pinned />
          <OverflowSeparator />
          <OverflowAction icon={<Download />} label="Export" />
          <OverflowSeparator />
          <OverflowAction icon={<QrCode />} label="Scan last" pinned />
        </OverflowActions>
      </PageHeaderActions>
    </PageHeader>
  ),
  play: async ({ canvasElement }) => {
    await userEvent.click(within(canvasElement).getByRole('button', { name: 'More actions' }));
    const menu = await within(document.body).findByRole('menu');
    await waitFor(() => expect(getComputedStyle(menu).opacity).toBe('1'));
    // Only the rule between the two items left shows.
    const rules = [...menu.querySelectorAll('[role=separator]')].map((rule) => getComputedStyle(rule).display);
    await expect(rules.filter((display) => display !== 'none')).toHaveLength(1);
    // A link looks like the other items.
    const link = getComputedStyle(within(menu).getByRole('menuitem', { name: 'New device' }));
    const item = getComputedStyle(within(menu).getByRole('menuitem', { name: 'Export' }));
    await expect(link.color).toBe(item.color);
    await expect(link.textDecorationLine).toBe('none');
  },
};

export const TriggerText: Story = {
  tags: ['!autodocs'],
  render: () => <TestToolbar query="(min-width: 0px)" triggerText="More" />,
  play: async ({ canvasElement }) => {
    const button = within(canvasElement).getByRole('button', { name: 'More actions' });
    await expect(button).toHaveTextContent('More');
  },
};
