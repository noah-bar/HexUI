import type { Meta, StoryObj } from '@storybook/react-vite';
import { Button } from '../button/Button';
import { Panel } from '../panel/Panel';
import { Spinner } from './Spinner';

const meta = {
  title: 'Components/Spinner',
  component: Spinner,
  tags: ['autodocs'],
  args: { label: 'Loading' },
  argTypes: {
    size: { control: 'inline-radio', options: ['xs', 'sm', 'md', 'lg', 'xl'] },
    tone: { control: 'inline-radio', options: ['accent', 'muted', 'current'] },
  },
} satisfies Meta<typeof Spinner>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const SizesAndTones: Story = {
  render: () => (
    <div className="hx:flex hx:flex-col hx:gap-4">
      <div className="hx:flex hx:items-center hx:gap-4">
        {(['xs', 'sm', 'md', 'lg', 'xl'] as const).map((size) => (
          <Spinner key={size} size={size} />
        ))}
      </div>
      <div className="hx:flex hx:items-center hx:gap-4">
        <Spinner tone="accent" />
        <Spinner tone="muted" />
        <Spinner tone="current" className="hx:text-error-text" />
      </div>
    </div>
  ),
};

/**
 * With `tone="current"` it takes the text color; the visible text already says what happens. For a button, use its
 * `loading` prop.
 */
export const InContext: Story = {
  render: () => (
    <div className="hx:flex hx:flex-wrap hx:items-center hx:gap-3">
      <Button loading>Saving…</Button>
      <Button variant="secondary" loading>
        Generating PDF…
      </Button>
      <span className="hx:inline-flex hx:items-center hx:gap-2 hx:text-14 hx:text-fg-muted">
        <Spinner size="sm" /> Checking availability…
      </span>
    </div>
  ),
};

/** Loading state of a panel. With a visible text, the container is the live region and the spinner stays silent. */
export const PanelLoading: Story = {
  render: () => (
    <Panel
      role="status"
      className="hx:flex hx:h-40 hx:max-w-md hx:flex-col hx:items-center hx:justify-center hx:gap-3 hx:text-14 hx:text-fg-muted"
    >
      <Spinner size="lg" />
      Loading invoices…
    </Panel>
  ),
};
