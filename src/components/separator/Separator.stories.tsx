import type { Meta, StoryObj } from '@storybook/react-vite';
import { Panel } from '../panel/Panel';
import { Separator } from './Separator';

const meta = {
  title: 'Components/Separator',
  component: Separator,
  tags: ['autodocs'],
} satisfies Meta<typeof Separator>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Horizontal: Story = {
  render: () => (
    <Panel className="hx:flex hx:max-w-sm hx:flex-col hx:gap-3 hx:p-4 hx:text-14">
      <div className="hx:flex hx:justify-between">
        <span className="hx:text-fg-muted">Subtotal</span>
        <span className="hx:type-data">CHF 11'518.50</span>
      </div>
      <div className="hx:flex hx:justify-between">
        <span className="hx:text-fg-muted">VAT 8.1%</span>
        <span className="hx:type-data">CHF 932.00</span>
      </div>
      <Separator />
      <div className="hx:flex hx:justify-between hx:font-semibold">
        <span>Total</span>
        <span className="hx:type-data">CHF 12'450.50</span>
      </div>
    </Panel>
  ),
};

export const Vertical: Story = {
  render: () => (
    <div className="hx:flex hx:h-5 hx:items-center hx:gap-3 hx:text-14 hx:text-fg-muted">
      <span className="hx:type-data">INV-2026-0142</span>
      <Separator orientation="vertical" />
      <span>Muller SA</span>
      <Separator orientation="vertical" />
      <span className="hx:type-data">01.12.2026</span>
    </div>
  ),
};
