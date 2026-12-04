import type { Meta, StoryObj } from '@storybook/react-vite';
import { Clock, ReceiptText, Wallet } from 'lucide-react';
import { formatAmount } from '../../lib/swiss';
import { Stat } from './Stat';

const meta = {
  title: 'Components/Stat',
  component: Stat,
  tags: ['autodocs'],
  args: { label: 'Collected this month', value: formatAmount(124500) },
} satisfies Meta<typeof Stat>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: { description: '+8.2% on November', icon: <Wallet /> },
  render: (args) => <Stat {...args} className="hx:max-w-xs" />,
};

/** A row of key figures, on top of a dashboard. */
export const Row: Story = {
  render: () => (
    <div className="hx:grid hx:max-w-4xl hx:gap-4 hx:sm:grid-cols-3">
      <Stat
        label="Collected this month"
        value={formatAmount(124500)}
        description="+8.2% on November"
        icon={<Wallet />}
      />
      <Stat
        label="Open invoices"
        value="23"
        description={
          <>
            <span className="hx:type-data">{formatAmount(48230.5)}</span> in total
          </>
        }
        icon={<ReceiptText />}
      />
      <Stat label="Overdue" value="6" description="Oldest: 42 days" icon={<Clock />} />
    </div>
  ),
};
