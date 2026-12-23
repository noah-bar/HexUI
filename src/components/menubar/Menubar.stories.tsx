import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, userEvent, waitFor, within } from 'storybook/test';
import { Panel } from '../panel/Panel';
import {
  Menubar,
  MenubarCheckboxItem,
  MenubarContent,
  MenubarItem,
  MenubarMenu,
  MenubarRadioGroup,
  MenubarRadioItem,
  MenubarSeparator,
  MenubarShortcut,
  MenubarSub,
  MenubarSubContent,
  MenubarSubTrigger,
  MenubarTrigger,
  type MenubarProps,
} from './Menubar';

const meta = {
  title: 'Components/Menubar',
  component: Menubar,
  tags: ['autodocs'],
  parameters: { docs: { story: { inline: false, iframeHeight: 380 } } },
} satisfies Meta<typeof Menubar>;

export default meta;
type Story = StoryObj<typeof meta>;

function InvoiceMenubar(props: MenubarProps) {
  return (
    <Menubar aria-label="Invoice" {...props}>
      <MenubarMenu>
        <MenubarTrigger>File</MenubarTrigger>
        <MenubarContent>
          <MenubarItem>
            New invoice <MenubarShortcut>Ctrl N</MenubarShortcut>
          </MenubarItem>
          <MenubarItem>
            Duplicate <MenubarShortcut>Ctrl D</MenubarShortcut>
          </MenubarItem>
          <MenubarSub>
            <MenubarSubTrigger>Export</MenubarSubTrigger>
            <MenubarSubContent>
              <MenubarItem>PDF</MenubarItem>
              <MenubarItem>QR-bill</MenubarItem>
              <MenubarItem>CSV</MenubarItem>
            </MenubarSubContent>
          </MenubarSub>
          <MenubarSeparator />
          <MenubarItem>
            Print <MenubarShortcut>Ctrl P</MenubarShortcut>
          </MenubarItem>
        </MenubarContent>
      </MenubarMenu>
      <MenubarMenu>
        <MenubarTrigger>Edit</MenubarTrigger>
        <MenubarContent>
          <MenubarItem>Add a line</MenubarItem>
          <MenubarItem>Apply a discount</MenubarItem>
          <MenubarSeparator />
          <MenubarItem variant="danger">Cancel the invoice</MenubarItem>
        </MenubarContent>
      </MenubarMenu>
      <MenubarMenu>
        <MenubarTrigger>View</MenubarTrigger>
        <MenubarContent>
          <MenubarCheckboxItem defaultChecked>Show VAT details</MenubarCheckboxItem>
          <MenubarCheckboxItem>Show internal notes</MenubarCheckboxItem>
          <MenubarSeparator />
          <MenubarRadioGroup defaultValue="comfortable">
            <MenubarRadioItem value="comfortable">Comfortable</MenubarRadioItem>
            <MenubarRadioItem value="compact">Compact</MenubarRadioItem>
          </MenubarRadioGroup>
        </MenubarContent>
      </MenubarMenu>
    </Menubar>
  );
}

export const Default: Story = {
  render: () => <InvoiceMenubar />,
};

/** `ghost`: no frame, inside a header or a toolbar that has one. */
export const Ghost: Story = {
  render: () => (
    <Panel className="hx:flex hx:max-w-2xl hx:items-center hx:justify-between hx:px-4 hx:py-2">
      <span className="hx:type-data hx:text-14 hx:font-semibold">INV-2026-0142</span>
      <InvoiceMenubar variant="ghost" />
    </Panel>
  ),
};

/** Arrow keys move between menus; once one is open, the next opens with the arrow. */
export const Keyboard: Story = {
  tags: ['!autodocs'],
  render: () => <InvoiceMenubar />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const body = within(canvasElement.ownerDocument.body);
    await userEvent.click(canvas.getByRole('menuitem', { name: 'File' }));
    const item = await body.findByRole('menuitem', { name: /New invoice/ });
    await waitFor(() => expect(item).toBeVisible());
    await userEvent.keyboard('{Escape}');
    await userEvent.keyboard('{ArrowRight}');
    await expect(canvas.getByRole('menuitem', { name: 'Edit' })).toHaveFocus();
  },
};
