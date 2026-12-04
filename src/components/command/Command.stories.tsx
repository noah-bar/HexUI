import type { Meta, StoryObj } from '@storybook/react-vite';
import {
  FilePlus,
  FileText,
  LayoutDashboard,
  ReceiptText,
  Settings,
  UserPlus,
  Users,
  type LucideIcon,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import { expect, userEvent, within } from 'storybook/test';
import { Button } from '../button/Button';
import { Panel } from '../panel/Panel';
import {
  Command,
  CommandCollection,
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandGroupLabel,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
  CommandShortcut,
} from './Command';

type Action = { value: string; label: string; icon: LucideIcon; shortcut?: string };
type ActionGroup = { value: string; items: Action[] };

const actions: ActionGroup[] = [
  {
    value: 'Create',
    items: [
      { value: 'new-invoice', label: 'New invoice', icon: FilePlus, shortcut: 'Ctrl N' },
      { value: 'new-quote', label: 'New quote', icon: FileText },
      { value: 'new-customer', label: 'New customer', icon: UserPlus },
    ],
  },
  {
    value: 'Go to',
    items: [
      { value: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
      { value: 'invoices', label: 'Invoices', icon: ReceiptText, shortcut: 'G I' },
      { value: 'customers', label: 'Customers', icon: Users, shortcut: 'G C' },
      { value: 'settings', label: 'Settings', icon: Settings },
    ],
  },
];

const meta = {
  title: 'Components/Command',
  component: Command,
  tags: ['autodocs'],
  parameters: { docs: { story: { inline: false, iframeHeight: 520 } } },
} satisfies Meta<typeof Command>;

export default meta;
type Story = StoryObj<typeof meta>;

function Actions({ onRun }: { onRun?: (action: Action) => void }) {
  return (
    <>
      <CommandInput placeholder="Search an action or a page" aria-label="Search" />
      <CommandEmpty>No result.</CommandEmpty>
      <CommandList>
        {(group: ActionGroup, index: number) => (
          <CommandGroup key={group.value} items={group.items}>
            {index > 0 && <CommandSeparator />}
            <CommandGroupLabel>{group.value}</CommandGroupLabel>
            <CommandCollection>
              {(action: Action) => (
                <CommandItem key={action.value} value={action} onClick={() => onRun?.(action)}>
                  <action.icon /> {action.label}
                  {action.shortcut && <CommandShortcut>{action.shortcut}</CommandShortcut>}
                </CommandItem>
              )}
            </CommandCollection>
          </CommandGroup>
        )}
      </CommandList>
    </>
  );
}

/** Inline, in a panel. Type to filter; the first match is highlighted, Enter runs it. */
export const Default: Story = {
  render: () => (
    <Panel className="hx:max-w-md hx:p-0">
      <Command items={actions} itemToStringValue={(action) => (action as Action).label}>
        <Actions />
      </Command>
    </Panel>
  ),
};

function Palette() {
  const [open, setOpen] = useState(false);
  const [last, setLast] = useState<string>();

  // Ctrl K (⌘K on a Mac) opens the palette from anywhere.
  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === 'k' && (event.metaKey || event.ctrlKey)) {
        event.preventDefault();
        setOpen((current) => !current);
      }
    }
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <div className="hx:flex hx:flex-col hx:items-start hx:gap-3">
      <Button variant="outline" onClick={() => setOpen(true)} endIcon={<CommandShortcut>Ctrl K</CommandShortcut>}>
        Search
      </Button>
      {last && <p className="hx:text-14 hx:text-fg-muted">Ran: {last}</p>}
      <CommandDialog open={open} onOpenChange={setOpen}>
        <Command items={actions} itemToStringValue={(action) => (action as Action).label}>
          <Actions
            onRun={(action) => {
              setLast(action.label);
              setOpen(false);
            }}
          />
        </Command>
      </CommandDialog>
    </div>
  );
}

/** The palette: Ctrl K opens it near the top of the screen. */
export const Dialog: Story = {
  render: () => <Palette />,
};

export const Runs: Story = {
  tags: ['!autodocs'],
  render: () => <Palette />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const body = within(canvasElement.ownerDocument.body);
    await userEvent.click(canvas.getByRole('button', { name: /Search/ }));
    const input = await body.findByRole('combobox', { name: 'Search' });
    await userEvent.type(input, 'cust');
    await userEvent.keyboard('{Enter}');
    await expect(await canvas.findByText('Ran: New customer')).toBeVisible();
  },
};
