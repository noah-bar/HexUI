import type { Meta, StoryObj } from '@storybook/react-vite';
import { SafeArea } from './SafeArea';

const meta = {
  title: 'Components/SafeArea',
  component: SafeArea,
  tags: ['autodocs'],
  parameters: { stage: 'bare' },
} satisfies Meta<typeof SafeArea>;

export default meta;
type Story = StoryObj<typeof meta>;

/**
 * On a phone with `viewport-fit=cover`, the top band slides under the status bar and takes the header color; the bottom
 * band keeps the content above the home indicator. On a desktop both bands are 0px high.
 */
export const Default: Story = {
  render: () => (
    <SafeArea className="hx:min-h-64 hx:bg-bg" topClassName="hx:bg-surface" bottomClassName="hx:bg-surface">
      <div className="hx:flex hx:h-12 hx:items-center hx:border-b hx:border-border hx:bg-surface hx:px-4 hx:font-semibold">
        Invoices
      </div>
      <p className="hx:p-4 hx:text-14 hx:text-fg-muted">The content stays clear of the notch and the home indicator.</p>
    </SafeArea>
  ),
};
