import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, within } from 'storybook/test';
import { Checkbox } from '../checkbox/Checkbox';
import { Field, FieldItem, FieldLabel, FormField } from '../field/Field';
import { FormSection } from '../form-section/FormSection';
import { Input } from '../input/Input';
import { Radio, RadioGroup } from '../radio/Radio';
import { FormContent, FormRow, FormRowItem } from './FormContent';

const meta = {
  title: 'Components/Form',
  component: FormContent,
  subcomponents: { FormSection, FormRow, FormRowItem, FormField },
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component: [
          '`FormContent` is the field panel inside an application form. It sets 24px of padding and 24px between its direct rows or sections.',
          'Use `FormSection` to group related rows under a heading and optional description. Consecutive sections have a separator.',
          'Put each field or control group in a `FormRow`. A direct child fills the row by default. Use `span` for width and `start` for position on `FormField`, or use `FormRowItem` for a custom block.',
          'Keep items in reading order. Below 32rem of available row width, the fields stack at full width and explicit positions no longer apply.',
        ].join('\n\n'),
      },
    },
  },
} satisfies Meta<typeof FormContent>;

export default meta;
type Story = StoryObj<typeof meta>;

export const ThreeColumns: Story = {
  parameters: {
    docs: {
      description: {
        story:
          'Street fills the row. Postal code and City use one and two columns. Building uses one column and Reference widens to the other two, so the row has no gap, with an inline validation error under Building. The radio group and checkbox each occupy a `FormRowItem`.',
      },
    },
  },
  decorators: [
    (Story) => (
      <div className="hx:w-full hx:max-w-[40rem]">
        <Story />
      </div>
    ),
  ],
  render: () => (
    <FormContent>
      <FormSection title="Address" description="Used for invoices and delivery.">
        <FormRow>
          <FormField label="Street">
            <Input name="street" />
          </FormField>
        </FormRow>
        <FormRow>
          <FormField label="Postal code" span={1}>
            <Input name="postalCode" />
          </FormField>
          <FormField label="City" span={2}>
            <Input name="city" />
          </FormField>
        </FormRow>
        <FormRow>
          <FormField label="Building" span={1} error="Enter a building number.">
            <Input name="building" />
          </FormField>
          <FormField label="Reference" span={2}>
            <Input name="reference" />
          </FormField>
        </FormRow>
      </FormSection>
      <FormSection title="Preferences">
        <FormRow>
          <FormRowItem span={2}>
            <Field>
              <RadioGroup defaultValue="email" aria-label="Delivery method">
                <FieldItem>
                  <FieldLabel>
                    <Radio value="email" /> Email
                  </FieldLabel>
                </FieldItem>
                <FieldItem>
                  <FieldLabel>
                    <Radio value="post" /> Post
                  </FieldLabel>
                </FieldItem>
              </RadioGroup>
            </Field>
          </FormRowItem>
          <FormRowItem span={1}>
            <Field>
              <FieldLabel>
                <Checkbox /> Send reminders
              </FieldLabel>
            </Field>
          </FormRowItem>
        </FormRow>
      </FormSection>
    </FormContent>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const building = canvas.getByRole('textbox', { name: 'Building' });
    await expect(building).toHaveAttribute('aria-invalid', 'true');
    await expect(building).toHaveAccessibleDescription('Enter a building number.');
    await expect(canvas.getByRole('radio', { name: 'Email' })).toBeVisible();
    await expect(canvas.getByRole('checkbox', { name: 'Send reminders' })).toBeVisible();
  },
};

export const Narrow: Story = {
  render: ThreeColumns.render,
  decorators: [
    (Story) => (
      <div className="hx:w-full hx:max-w-xs">
        <Story />
      </div>
    ),
  ],
  parameters: {
    docs: {
      description: {
        story:
          'The same form in a narrow container. Each block takes a full row in JSX order, including the radio group and checkbox.',
      },
    },
  },
};

export const FourColumns: Story = {
  parameters: {
    docs: {
      description: {
        story:
          'Opt into four columns per row. An unspanned field still fills its row. Set two fields to span two columns for equal halves: one and a half columns each of a three-column form. Building uses one column and Reference widens to the other three, so no column is left empty.',
      },
    },
  },
  decorators: ThreeColumns.decorators,
  render: () => (
    <FormContent>
      <FormRow columns={4}>
        <FormField label="Street">
          <Input name="street" />
        </FormField>
      </FormRow>
      <FormRow columns={4}>
        <FormField label="Postal code" span={2}>
          <Input name="postalCode" />
        </FormField>
        <FormField label="City" span={2}>
          <Input name="city" />
        </FormField>
      </FormRow>
      <FormRow columns={4}>
        <FormField label="Building" span={1}>
          <Input name="building" />
        </FormField>
        <FormField label="Reference" span={3}>
          <Input name="reference" />
        </FormField>
      </FormRow>
    </FormContent>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const street = canvas.getByRole('textbox', { name: 'Street' });
    const postalCode = canvas.getByRole('textbox', { name: 'Postal code' });
    const reference = canvas.getByRole('textbox', { name: 'Reference' });

    await expect(street.closest('[style*="--hx-form-row-column:"]')).toBeNull();
    await expect(postalCode.closest('[style*="--hx-form-row-column:"]')).toHaveStyle(
      '--hx-form-row-column: auto / span 2',
    );
    await expect(reference.closest('[style*="--hx-form-row-column:"]')).toHaveStyle(
      '--hx-form-row-column: auto / span 3',
    );
  },
};
