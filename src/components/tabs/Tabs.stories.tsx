import type { Meta, StoryObj } from '@storybook/react-vite';
import { History, ReceiptText, Wallet } from 'lucide-react';
import { expect, userEvent, within } from 'storybook/test';
import { Tabs, TabsList, TabsPanel, TabsTab } from './Tabs';

const meta = {
  title: 'Components/Tabs',
  component: Tabs,
  tags: ['autodocs'],
} satisfies Meta<typeof Tabs>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: () => (
    <Tabs defaultValue="lines">
      <TabsList>
        <TabsTab value="lines">Lines</TabsTab>
        <TabsTab value="payments">Payments</TabsTab>
        <TabsTab value="history">History</TabsTab>
        <TabsTab value="files" disabled>
          Files
        </TabsTab>
      </TabsList>
      <TabsPanel value="lines" className="hx:text-14">
        3 lines, CHF 12'450.50 incl. VAT.
      </TabsPanel>
      <TabsPanel value="payments" className="hx:text-14">
        One payment of CHF 5'000.00 on 15.11.2026.
      </TabsPanel>
      <TabsPanel value="history" className="hx:text-14">
        Created on 01.11.2026, sent on 02.11.2026.
      </TabsPanel>
    </Tabs>
  ),
};

export const WithIcons: Story = {
  render: () => (
    <Tabs defaultValue="lines">
      <TabsList>
        <TabsTab value="lines">
          <ReceiptText /> Lines
        </TabsTab>
        <TabsTab value="payments">
          <Wallet /> Payments
        </TabsTab>
        <TabsTab value="history">
          <History /> History
        </TabsTab>
      </TabsList>
    </Tabs>
  ),
};

export const Keyboard: Story = {
  tags: ['!autodocs'],
  render: Default.render,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole('tab', { name: 'Lines' }));
    await userEvent.keyboard('{ArrowRight}');
    await expect(canvas.getByRole('tab', { name: 'Payments' })).toHaveFocus();
    await userEvent.keyboard('{Enter}');
    await expect(canvas.getByRole('tab', { name: 'Payments' })).toHaveAttribute('aria-selected', 'true');
  },
};
