import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, userEvent, within } from 'storybook/test';
import { Checkbox } from '../checkbox/Checkbox';
import { Input } from '../input/Input';
import { Panel } from '../panel/Panel';
import { Radio, RadioGroup } from '../radio/Radio';
import { Textarea } from '../textarea/Textarea';
import { Field, FieldDescription, FieldError, FieldItem, FieldLabel, FieldRow } from './Field';

const meta = {
  title: 'Components/Field',
  component: Field,
  tags: ['autodocs'],
  decorators: [
    (Story) => (
      <Panel className="hx:max-w-xl hx:p-6">
        <Story />
      </Panel>
    ),
  ],
} satisfies Meta<typeof Field>;

export default meta;
type Story = StoryObj<typeof meta>;

/** A `Label` above, a help text below, both linked to the input. */
export const Default: Story = {
  render: () => (
    <Field>
      <FieldLabel>Company name</FieldLabel>
      <Input placeholder="Hex-Tech Sàrl" />
      <FieldDescription>As in the commercial register.</FieldDescription>
    </Field>
  ),
};

export const Required: Story = {
  render: () => (
    <Field>
      <FieldLabel required>Email</FieldLabel>
      <Input type="email" required />
    </Field>
  ),
};

/** `invalid` turns the control's frame bordeaux and shows the `FieldError`. */
export const Invalid: Story = {
  render: () => (
    <Field invalid>
      <FieldLabel>IBAN</FieldLabel>
      <Input className="hx:type-data" defaultValue="CH93 0076 2011 6238 5295" />
      <FieldError>This IBAN is too short: a Swiss IBAN has 21 characters.</FieldError>
    </Field>
  ),
};

export const Disabled: Story = {
  render: () => (
    <Field disabled>
      <FieldLabel>Reference</FieldLabel>
      <Input className="hx:type-data" defaultValue="INV-2026-0142" />
      <FieldDescription>Set when the invoice is created.</FieldDescription>
    </Field>
  ),
};

/** The browser's own validation: the error shows once the field has been emptied and left. */
export const NativeValidation: Story = {
  tags: ['!autodocs'],
  render: () => (
    <Field validationMode="onBlur">
      <FieldLabel required>Last name</FieldLabel>
      <Input required />
      <FieldError match="valueMissing">Enter a last name.</FieldError>
    </Field>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const input = canvas.getByRole('textbox', { name: 'Last name' });
    await userEvent.type(input, 'M');
    await userEvent.clear(input);
    await userEvent.tab();
    await expect(await canvas.findByText('Enter a last name.')).toBeVisible();
    await expect(input).toHaveAttribute('aria-invalid', 'true');
  },
};

/** `FieldItem`: each option of a group with its own label. */
export const Options: Story = {
  render: () => (
    <div className="hx:flex hx:flex-col hx:gap-6">
      <Field render={<fieldset />}>
        <legend className="hx:mb-2 hx:text-13 hx:font-medium hx:text-fg-secondary">Reminders</legend>
        <FieldItem>
          <FieldLabel>
            <Checkbox defaultChecked /> Send a reminder after 30 days
          </FieldLabel>
        </FieldItem>
        <FieldItem>
          <FieldLabel>
            <Checkbox /> Add late fees
          </FieldLabel>
        </FieldItem>
      </Field>
      <Field>
        <RadioGroup defaultValue="qr" aria-label="Payment">
          {[
            ['qr', 'QR-bill'],
            ['card', 'Card'],
          ].map(([value, label]) => (
            <FieldItem key={value}>
              <FieldLabel>
                <Radio value={value} /> {label}
              </FieldLabel>
            </FieldItem>
          ))}
        </RadioGroup>
      </Field>
    </div>
  ),
};

/** `FieldRow`: fields side by side, stacked once the row is narrower than `stackBelow`. */
export const Row: Story = {
  render: () => (
    <div className="hx:flex hx:flex-col hx:gap-5">
      <FieldRow columns="1fr 3fr">
        <Field>
          <FieldLabel>Postal code</FieldLabel>
          <Input className="hx:type-data" defaultValue="1003" />
        </Field>
        <Field>
          <FieldLabel>City</FieldLabel>
          <Input defaultValue="Lausanne" />
        </Field>
      </FieldRow>
      <FieldRow>
        <Field>
          <FieldLabel>First name</FieldLabel>
          <Input />
        </Field>
        <Field invalid>
          <FieldLabel>Last name</FieldLabel>
          <Input />
          <FieldError match>Enter a last name.</FieldError>
        </Field>
      </FieldRow>
      <Field>
        <FieldLabel>Notes</FieldLabel>
        <Textarea />
      </Field>
    </div>
  ),
};
