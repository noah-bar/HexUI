import type { Meta, StoryObj } from '@storybook/react-vite';
import { Button } from '../button/Button';
import { Field, FieldDescription, FieldLabel, FieldRow } from '../field/Field';
import { Input } from '../input/Input';
import { Panel } from '../panel/Panel';
import { Switch } from '../switch/Switch';
import { FormSection } from './FormSection';

const meta = {
  title: 'Components/FormSection',
  component: FormSection,
  tags: ['autodocs'],
  decorators: [
    (Story) => (
      <Panel className="hx:max-w-2xl hx:p-6">
        <Story />
      </Panel>
    ),
  ],
} satisfies Meta<typeof FormSection>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    title: 'Company',
    description: 'Shown on your invoices and quotes.',
    children: (
      <Field>
        <FieldLabel required>Company name</FieldLabel>
        <Input required defaultValue="Hex-Tech Sàrl" />
      </Field>
    ),
  },
};

/** Sections in a form: a rule separates each one from the section before. */
export const InAForm: Story = {
  render: () => (
    <form className="hx:flex hx:flex-col hx:gap-6" onSubmit={(event) => event.preventDefault()}>
      <FormSection title="Company" description="Shown on your invoices and quotes.">
        <Field>
          <FieldLabel required>Company name</FieldLabel>
          <Input required defaultValue="Hex-Tech Sàrl" />
        </Field>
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
      </FormSection>
      <FormSection title="Payment" description="Where your customers pay.">
        <Field>
          <FieldLabel>IBAN</FieldLabel>
          <Input className="hx:type-data" defaultValue="CH93 0076 2011 6238 5295 7" />
          <FieldDescription>Printed on the QR-bill.</FieldDescription>
        </Field>
      </FormSection>
      <FormSection title="Notifications">
        <Field>
          <FieldLabel className="hx:gap-3">
            <Switch defaultChecked /> Email me when an invoice is paid
          </FieldLabel>
        </Field>
      </FormSection>
      <div className="hx:flex hx:justify-end hx:gap-2 hx:border-t hx:border-border hx:pt-6">
        <Button variant="ghost">Cancel</Button>
        <Button type="submit">Save the settings</Button>
      </div>
    </form>
  ),
};
