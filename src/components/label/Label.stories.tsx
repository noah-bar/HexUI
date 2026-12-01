import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, userEvent, within } from 'storybook/test';
import { Input } from '../input/Input';
import { InputNumber } from '../input-number/InputNumber';
import { Label } from './Label';
import { Panel } from '../panel/Panel';

const meta = {
  title: 'Components/Label',
  component: Label,
  tags: ['autodocs'],
  decorators: [
    (Story) => (
      <Panel className="hx:max-w-md hx:p-6">
        <Story />
      </Panel>
    ),
  ],
} satisfies Meta<typeof Label>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Above a field, linked with `htmlFor`: clicking the text focuses the field. */
export const HtmlFor: Story = {
  render: () => (
    <div className="hx:flex hx:flex-col hx:gap-1.5">
      <Label htmlFor="iban">IBAN</Label>
      <Input id="iban" className="hx:type-data" placeholder="CH93 0076 2011 6238 5295 7" />
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByText('IBAN'));
    await expect(canvas.getByRole('textbox', { name: 'IBAN' })).toHaveFocus();
  },
};

/** `required` adds a bordeaux asterisk; set `required` on the control too, so the browser checks it. */
export const Required: Story = {
  render: () => (
    <div className="hx:flex hx:flex-col hx:gap-1.5">
      <Label htmlFor="company" required>
        Company name
      </Label>
      <Input id="company" required />
    </div>
  ),
};

/** On a number field, `id` goes on the Root: Base UI puts it on the input. */
export const NumberField: Story = {
  render: () => (
    <div className="hx:flex hx:flex-col hx:gap-1.5">
      <Label htmlFor="hours">Hours</Label>
      <InputNumber id="hours" defaultValue={8} showSteppers />
    </div>
  ),
};

/** Wrapping a native control: the text is clickable and greys out with a disabled control. */
export const WrappingAControl: Story = {
  render: () => (
    <div className="hx:flex hx:flex-col hx:gap-3">
      <Label>
        <input type="checkbox" defaultChecked className="hx:size-4 hx:accent-[var(--hx-fg)]" /> Attach the QR-bill
      </Label>
      <Label>
        <input type="checkbox" disabled className="hx:size-4" /> Billing in EUR (coming soon)
      </Label>
    </div>
  ),
};
