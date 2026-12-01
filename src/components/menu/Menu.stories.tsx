import type { Meta, StoryObj } from '@storybook/react-vite';
import { Copy, Download, Ellipsis, Pencil, Send, Trash2 } from 'lucide-react';
import { expect, userEvent, waitFor, within } from 'storybook/test';
import { Button } from '../button/Button';
import { Panel } from '../panel/Panel';
import { Menu, MenuContent, MenuItem, MenuSeparator, MenuShortcut, MenuTrigger } from './Menu';

const meta = {
  title: 'Components/Menu',
  component: Menu,
  tags: ['autodocs'],
  parameters: { docs: { story: { inline: false, iframeHeight: 360 } } },
  decorators: [
    (Story) => (
      <Panel className="hx:max-w-md hx:p-6">
        <Story />
      </Panel>
    ),
  ],
} satisfies Meta<typeof Menu>;

export default meta;
type Story = StoryObj<typeof meta>;

/** A row's actions: the destructive one last, after a separator, in bordeaux. */
export const RowActions: Story = {
  render: () => (
    <div className="hx:flex hx:items-center hx:justify-between hx:gap-4">
      <span className="hx:type-data hx:text-14">F-2026-1045</span>
      <Menu>
        <MenuTrigger render={<Button variant="ghost" size="sm" iconOnly startIcon={<Ellipsis />} />}>
          Actions for F-2026-1045
        </MenuTrigger>
        <MenuContent align="end">
          <MenuItem>
            <Pencil /> Edit <MenuShortcut>E</MenuShortcut>
          </MenuItem>
          <MenuItem>
            <Copy /> Duplicate <MenuShortcut>⌘D</MenuShortcut>
          </MenuItem>
          <MenuItem>
            <Send /> Send a reminder
          </MenuItem>
          <MenuItem>
            <Download /> Download the PDF
          </MenuItem>
          <MenuSeparator />
          <MenuItem variant="danger">
            <Trash2 /> Delete
          </MenuItem>
        </MenuContent>
      </Menu>
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const body = within(canvasElement.ownerDocument.body);
    const trigger = canvas.getByRole('button', { name: 'Actions for F-2026-1045' });
    await userEvent.click(trigger);
    const menu = await body.findByRole('menu');
    await expect(within(menu).getAllByRole('menuitem')).toHaveLength(5);
    await userEvent.keyboard('{Escape}');
    await waitFor(() => expect(body.queryByRole('menu')).not.toBeInTheDocument());
    await expect(trigger).toHaveFocus();
  },
};
