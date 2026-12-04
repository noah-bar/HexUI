import type { Meta, StoryObj } from '@storybook/react-vite';
import { Panel } from '../panel/Panel';
import { Progress } from './Progress';

const meta = {
  title: 'Components/Progress',
  component: Progress,
  tags: ['autodocs'],
  args: { value: 40 },
  decorators: [
    (Story) => (
      <Panel className="hx:max-w-md hx:p-6">
        <Story />
      </Panel>
    ),
  ],
} satisfies Meta<typeof Progress>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: { label: 'Importing payments', showValue: true, value: 64 },
};

/** `null`: a third of the rail sweeps across it, still moving (slower) with reduced motion. */
export const Indeterminate: Story = {
  args: { label: 'Generating the report', value: null },
};

export const Intents: Story = {
  render: () => (
    <div className="hx:flex hx:flex-col hx:gap-5">
      <Progress label="Storage" showValue value={42} />
      <Progress label="Invoices paid" showValue value={100} intent="success" />
      <Progress label="Quota" showValue value={92} intent="warning" />
      <Progress label="Failed imports" showValue value={12} intent="danger" />
    </div>
  ),
};

export const Sizes: Story = {
  render: () => (
    <div className="hx:flex hx:flex-col hx:gap-5">
      <Progress aria-label="Medium" value={40} size="md" />
      <Progress aria-label="Large" value={40} size="lg" />
    </div>
  ),
};
