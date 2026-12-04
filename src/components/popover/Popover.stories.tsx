import type { Meta, StoryObj } from '@storybook/react-vite';
import { Info, SlidersHorizontal } from 'lucide-react';
import { expect, userEvent, waitFor, within } from 'storybook/test';
import { formatAmount } from '../../lib/swiss';
import { Button } from '../button/Button';
import { Checkbox } from '../checkbox/Checkbox';
import { Field, FieldLabel } from '../field/Field';
import { Input } from '../input/Input';
import { Label } from '../label/Label';
import { Panel } from '../panel/Panel';
import { Popover, PopoverClose, PopoverContent, PopoverDescription, PopoverTitle, PopoverTrigger } from './Popover';

const meta = {
  title: 'Components/Popover',
  component: Popover,
  tags: ['autodocs'],
  parameters: { docs: { story: { inline: false, iframeHeight: 380 } } },
  decorators: [
    (Story) => (
      <Panel className="hx:w-fit hx:p-6">
        <Story />
      </Panel>
    ),
  ],
} satisfies Meta<typeof Popover>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Details on demand, next to what they explain. */
export const Default: Story = {
  render: () => (
    <div className="hx:flex hx:items-center hx:gap-1">
      <span className="hx:type-data hx:text-14">{formatAmount(12450.5)}</span>
      <Popover>
        <PopoverTrigger render={<Button variant="ghost" size="sm" iconOnly startIcon={<Info />} />}>
          How the total is computed
        </PopoverTrigger>
        <PopoverContent side="bottom" align="start">
          <PopoverTitle>Total incl. VAT</PopoverTitle>
          <PopoverDescription>
            The sum of the lines, minus the 5% discount, plus 8.1% VAT, rounded to 5 centimes.
          </PopoverDescription>
        </PopoverContent>
      </Popover>
    </div>
  ),
};

/** A short form: filters that apply when the popover closes. */
export const WithForm: Story = {
  render: () => (
    <Popover>
      <PopoverTrigger render={<Button variant="outline" startIcon={<SlidersHorizontal />} />}>Filters</PopoverTrigger>
      <PopoverContent align="start" className="hx:w-80 hx:gap-4">
        <PopoverTitle>Filter the invoices</PopoverTitle>
        <Field>
          <FieldLabel>Customer</FieldLabel>
          <Input placeholder="Any customer" />
        </Field>
        <div className="hx:flex hx:flex-col hx:gap-2">
          <Label>
            <Checkbox defaultChecked /> Unpaid only
          </Label>
          <Label>
            <Checkbox /> Include drafts
          </Label>
        </div>
        <div className="hx:flex hx:justify-end hx:gap-2">
          <PopoverClose render={<Button variant="ghost" size="sm" />}>Reset</PopoverClose>
          <PopoverClose render={<Button size="sm" />}>Apply</PopoverClose>
        </div>
      </PopoverContent>
    </Popover>
  ),
};

export const Opens: Story = {
  tags: ['!autodocs'],
  render: WithForm.render,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const body = within(canvasElement.ownerDocument.body);
    await userEvent.click(canvas.getByRole('button', { name: 'Filters' }));
    const popover = await body.findByRole('dialog', { name: 'Filter the invoices' });
    await userEvent.keyboard('{Escape}');
    await waitFor(() => expect(popover).not.toBeInTheDocument());
  },
};
