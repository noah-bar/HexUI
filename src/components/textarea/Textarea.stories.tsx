import { Field as BaseField } from '@base-ui/react/field';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { cloneElement, useId, type ReactElement } from 'react';
import { Label } from '../label/Label';
import { Textarea } from './Textarea';
import { Panel } from '../panel/Panel';

const meta = {
  title: 'Components/Textarea',
  component: Textarea,
  tags: ['autodocs'],
  args: { placeholder: 'Describe the defect found during the inspection', 'aria-label': 'Comment' },
  decorators: [
    (Story) => (
      <Panel className="hx:max-w-sm hx:p-6">
        <Story />
      </Panel>
    ),
  ],
} satisfies Meta<typeof Textarea>;

export default meta;
type Story = StoryObj<typeof meta>;

/** An explicit label and optional hint for the control examples. */
function ExampleField({
  label,
  hint,
  error,
  required,
  children,
}: {
  label: string;
  hint?: string;
  error?: string;
  required?: boolean;
  children: ReactElement<{ id?: string }>;
}) {
  const id = useId();
  return (
    <div className="hx:flex hx:flex-col hx:gap-1.5">
      <Label htmlFor={id} required={required}>
        {label}
      </Label>
      {cloneElement(children, { id })}
      {hint && <span className="hx:text-12 hx:text-fg-muted">{hint}</span>}
      {error && <span className="hx:text-12 hx:text-error-text">{error}</span>}
    </div>
  );
}

export const Default: Story = {};

export const WithLabel: Story = {
  render: (args) => (
    <ExampleField label="Comment" hint="Visible on the inspection report.">
      <Textarea {...args} aria-label={undefined} />
    </ExampleField>
  ),
};

export const Required: Story = {
  render: (args) => (
    <ExampleField label="Delivery address" required>
      <Textarea {...args} aria-label={undefined} placeholder={'Rue du Rhône 42\n1204 Genève'} required />
    </ExampleField>
  ),
};

/** Error: red border, and the message under the field. */
export const Invalid: Story = {
  render: (args) => (
    <BaseField.Root invalid>
      <ExampleField label="Comment" error="A comment is required for a failed check.">
        <Textarea {...args} aria-label={undefined} />
      </ExampleField>
    </BaseField.Root>
  ),
};

/** Read-only: dashed border on Paper, the text stays selectable. */
export const ReadOnly: Story = {
  render: () => (
    <ExampleField label="Inspector's note">
      <Textarea readOnly defaultValue="Checked on 12.10.2026, no defect. Next inspection due on 12.10.2027." />
    </ExampleField>
  ),
};

export const Disabled: Story = {
  args: { disabled: true, defaultValue: 'Checked on 12.10.2026, no defect.' },
};

/** `rows` sets the starting height; the user can still drag it taller. */
export const Rows: Story = {
  render: (args) => (
    <ExampleField label="Terms and conditions">
      <Textarea {...args} aria-label={undefined} rows={6} placeholder="Payment within 30 days, net." />
    </ExampleField>
  ),
};
