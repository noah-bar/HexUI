import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, userEvent, waitFor, within } from 'storybook/test';
import { Field, FieldDescription, FieldError, FieldLabel } from '../field/Field';
import { Panel } from '../panel/Panel';
import { DatePicker } from './DatePicker';

const meta = {
  title: 'Components/DatePicker',
  component: DatePicker,
  tags: ['autodocs'],
  parameters: { docs: { story: { inline: false, iframeHeight: 460 } } },
  decorators: [
    (Story) => (
      <Panel className="hx:max-w-sm hx:p-6">
        <Story />
      </Panel>
    ),
  ],
} satisfies Meta<typeof DatePicker>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Type `4.12.26` or pick in the calendar; the field always shows `dd.mm.yyyy`. */
export const Default: Story = {
  render: (args) => (
    <Field>
      <FieldLabel>Invoice date</FieldLabel>
      <DatePicker {...args} />
    </Field>
  ),
  args: { defaultValue: '2026-12-04' },
};

export const Clearable: Story = {
  ...Default,
  args: { defaultValue: '2026-12-04', clearable: true },
};

export const Sizes: Story = {
  render: () => (
    <div className="hx:flex hx:flex-col hx:gap-3">
      {(['sm', 'md', 'lg'] as const).map((size) => (
        <DatePicker key={size} size={size} aria-label={`Date (${size})`} defaultValue="2026-12-04" />
      ))}
    </div>
  ),
};

/** `min` and `max` bound both the calendar and what can be typed. */
export const Bounds: Story = {
  render: () => (
    <Field>
      <FieldLabel>Due date</FieldLabel>
      <DatePicker min="2026-12-04" max="2027-01-31" />
      <FieldDescription>Between the invoice date and January 31st.</FieldDescription>
    </Field>
  ),
};

export const Invalid: Story = {
  render: () => (
    <Field invalid>
      <FieldLabel>Due date</FieldLabel>
      <DatePicker defaultValue="2026-11-30" />
      <FieldError match>The due date comes before the invoice date.</FieldError>
    </Field>
  ),
};

export const ReadOnlyAndDisabled: Story = {
  render: () => (
    <div className="hx:flex hx:flex-col hx:gap-4">
      <Field>
        <FieldLabel>Created</FieldLabel>
        <DatePicker defaultValue="2026-12-01" readOnly />
      </Field>
      <Field disabled>
        <FieldLabel>Paid</FieldLabel>
        <DatePicker defaultValue="2026-12-20" disabled />
      </Field>
    </div>
  ),
};

export const TypesAndPicks: Story = {
  tags: ['!autodocs'],
  render: Default.render,
  args: { defaultValue: '2026-12-04', locale: 'en-GB' },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const body = within(canvasElement.ownerDocument.body);
    const input = canvas.getByRole('textbox', { name: 'Invoice date' });
    await userEvent.clear(input);
    await userEvent.type(input, '9.12.26');
    await userEvent.tab();
    await expect(input).toHaveValue('09.12.2026');

    await userEvent.click(canvas.getByRole('button', { name: 'Choose a date' }));
    const day = await body.findByRole('button', { name: /15 December 2026/ });
    await userEvent.click(day);
    await waitFor(() => expect(input).toHaveValue('15.12.2026'));
  },
};
