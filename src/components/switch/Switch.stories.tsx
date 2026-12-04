import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, userEvent, within } from 'storybook/test';
import { Label } from '../label/Label';
import { Panel } from '../panel/Panel';
import { Switch } from './Switch';

const meta = {
  title: 'Components/Switch',
  component: Switch,
  tags: ['autodocs'],
  args: { 'aria-label': 'Notifications' },
  decorators: [
    (Story) => (
      <Panel className="hx:w-fit hx:min-w-20 hx:p-6">
        <Story />
      </Panel>
    ),
  ],
} satisfies Meta<typeof Switch>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Checked: Story = {
  args: { defaultChecked: true },
};

/** Wrapped in a `Label`: clicking the text toggles it. */
export const States: Story = {
  render: () => (
    <div className="hx:flex hx:flex-col hx:gap-3">
      <Label className="hx:gap-3">
        <Switch /> Off
      </Label>
      <Label className="hx:gap-3">
        <Switch defaultChecked /> On
      </Label>
      <Label className="hx:gap-3">
        <Switch aria-invalid /> Invalid
      </Label>
      <Label className="hx:gap-3">
        <Switch disabled /> Disabled
      </Label>
      <Label className="hx:gap-3">
        <Switch disabled defaultChecked /> Disabled and on
      </Label>
    </div>
  ),
};

export const LabelToggles: Story = {
  tags: ['!autodocs'],
  render: () => (
    <Label className="hx:gap-3">
      <Switch /> Email me when an invoice is paid
    </Label>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const control = canvas.getByRole('switch', { name: 'Email me when an invoice is paid' });
    await expect(control).not.toBeChecked();
    await userEvent.click(canvas.getByText('Email me when an invoice is paid'));
    await expect(control).toBeChecked();
    await userEvent.keyboard(' ');
    await expect(control).not.toBeChecked();
  },
};
