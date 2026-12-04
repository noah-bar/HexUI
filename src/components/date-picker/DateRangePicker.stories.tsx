import type { Meta, StoryObj } from '@storybook/react-vite';
import { Label } from '../label/Label';
import { Panel } from '../panel/Panel';
import { DateRangePicker } from './DateRangePicker';

const meta = {
  title: 'Components/DateRangePicker',
  component: DateRangePicker,
  tags: ['autodocs'],
  parameters: { docs: { story: { inline: false, iframeHeight: 480 } } },
  decorators: [
    (Story) => (
      <Panel className="hx:max-w-md hx:p-6">
        <Story />
      </Panel>
    ),
  ],
} satisfies Meta<typeof DateRangePicker>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Two dates in one field; the calendar shows two months (one on phones). */
export const Default: Story = {
  render: (args) => (
    <div className="hx:flex hx:flex-col hx:gap-1.5">
      <Label htmlFor="period">Period</Label>
      <DateRangePicker id="period" {...args} />
    </div>
  ),
  args: { defaultValue: { start: '2026-12-01', end: '2026-12-31' }, clearable: true },
};

/** Shortcuts on the left of the calendar (above it on phones). */
export const Presets: Story = {
  ...Default,
  args: {
    defaultValue: { start: '2026-12-01', end: '2026-12-31' },
    presets: [
      { label: 'December 2026', value: { start: '2026-12-01', end: '2026-12-31' } },
      { label: 'Q4 2026', value: { start: '2026-10-01', end: '2026-12-31' } },
      { label: 'Year 2026', value: { start: '2026-01-01', end: '2026-12-31' } },
    ],
  },
};

export const Disabled: Story = {
  ...Default,
  args: { defaultValue: { start: '2026-12-01', end: '2026-12-31' }, disabled: true },
};
