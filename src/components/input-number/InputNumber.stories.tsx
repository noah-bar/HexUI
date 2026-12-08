import { Field as BaseField } from '@base-ui/react/field';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { cloneElement, useId, type ReactElement } from 'react';
import { expect, userEvent, within } from 'storybook/test';
import { Label } from '../label/Label';
import { InputNumber } from './InputNumber';
import { Panel } from '../panel/Panel';

const meta = {
  title: 'Components/InputNumber',
  component: InputNumber,
  tags: ['autodocs'],
  decorators: [
    (Story) => (
      <Panel className="hx:max-w-lg hx:p-6">
        <Story />
      </Panel>
    ),
  ],
} satisfies Meta<typeof InputNumber>;

export default meta;
type Story = StoryObj<typeof meta>;

/** An explicit label and optional hint for the control examples. `id` goes on the Root, Base UI puts it on the input. */
function ExampleField({
  label,
  hint,
  children,
}: {
  label: string;
  hint?: string;
  children: ReactElement<{ id?: string }>;
}) {
  const id = useId();
  return (
    <div className="hx:flex hx:flex-col hx:gap-1.5">
      <Label htmlFor={id}>{label}</Label>
      {cloneElement(children, { id })}
      {hint && <span className="hx:text-12 hx:text-fg-muted">{hint}</span>}
    </div>
  );
}

/** Left-aligned field without steppers, which is the default presentation. */
export const Default: Story = {
  render: () => (
    <ExampleField label="Quantity">
      <InputNumber defaultValue={3} min={1} max={999} />
    </ExampleField>
  ),
};

export const Ghost: Story = {
  render: () => (
    <ExampleField label="Quantity">
      <InputNumber variant="ghost" size="sm" defaultValue={3} min={1} />
    </ExampleField>
  ),
  play: async ({ canvasElement }) => {
    const input = within(canvasElement).getByRole('textbox', { name: 'Quantity' });
    await expect(input.closest('[data-variant="ghost"]')).not.toBeNull();
    await userEvent.click(input);
    await userEvent.keyboard('{ArrowUp}');
    await expect(input).toHaveValue('4');
  },
};

/** `showSteppers` adds − and + buttons on each side. */
export const Steppers: Story = {
  render: () => (
    <ExampleField label="Inspection interval (months)" hint="Between 6 and 60, by steps of 6.">
      <InputNumber defaultValue={12} min={6} max={60} step={6} showSteppers />
    </ExampleField>
  ),
};

/** The label targets the input, not the − button: clicking it focuses the value and hovering + leaves − alone. */
export const LabelTargetsInput: Story = {
  tags: ['!autodocs'],
  render: () => (
    <ExampleField label="Quantity">
      <InputNumber defaultValue={12} showSteppers />
    </ExampleField>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const input = canvas.getByRole('textbox', { name: 'Quantity' });
    await userEvent.click(canvas.getByText('Quantity'));
    await expect(input).toHaveFocus();
    await expect(input).toHaveValue('12');
    await userEvent.hover(canvas.getByRole('button', { name: 'Increase' }));
    await expect(canvas.getByRole('button', { name: 'Decrease' }).matches(':hover')).toBe(false);
  },
};

/** `decimalPlaces` controls the fixed number of digits after the decimal separator. */
export const Decimals: Story = {
  render: () => (
    <ExampleField label="Weight (kg)" hint="Shown with two decimal places.">
      <InputNumber defaultValue={12.5} min={0} step={0.01} decimalPlaces={2} locale="de-CH" />
    </ExampleField>
  ),
};

/** A required field restores `0` when the user clears it and moves focus away. */
export const Required: Story = {
  render: () => (
    <ExampleField label="Quantity" hint="Clear the value and leave the field: it goes back to zero.">
      <InputNumber required />
    </ExampleField>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const input = canvas.getByRole('textbox', { name: 'Quantity' });
    await expect(input).toHaveValue('0');
    await userEvent.clear(input);
    await expect(input).toHaveValue('');
    await userEvent.tab();
    await expect(input).toHaveValue('0');
  },
};

/** An amount: right-aligned, Swiss grouping, `CHF` in a Paper block. Typing "12450.5" is understood. */
export const Amount: Story = {
  render: () => (
    <ExampleField label="Unit price" hint="Excluding VAT.">
      <InputNumber defaultValue={12450} min={0} step={5} decimalPlaces={2} align="right" locale="de-CH" suffix="CHF" />
    </ExampleField>
  ),
};

/** `format` and `locale` can also display the value with Intl, here as a percentage. */
export const Percent: Story = {
  render: () => (
    <ExampleField label="Discount">
      <InputNumber
        defaultValue={0.1}
        min={0}
        max={1}
        step={0.05}
        align="right"
        locale="de-CH"
        format={{ style: 'percent' }}
      />
    </ExampleField>
  ),
};

/** sm 32 · md 40 · lg 48 (touch). */
export const Sizes: Story = {
  render: () => (
    <div className="hx:flex hx:flex-col hx:gap-3">
      {(['sm', 'md', 'lg'] as const).map((size) => (
        <ExampleField key={size} label={`Quantity (${size})`}>
          <InputNumber size={size} defaultValue={12} showSteppers />
        </ExampleField>
      ))}
    </div>
  ),
};

/** An invoice line: hours, rate and discount side by side. In narrow columns, keep the steppers for the main value only. */
export const InvoiceLine: Story = {
  render: () => (
    <div className="hx:grid hx:grid-cols-[1.5fr_1.5fr_1fr] hx:gap-3">
      <ExampleField label="Hours">
        <InputNumber defaultValue={32} min={0} step={0.5} decimalPlaces={1} showSteppers locale="de-CH" />
      </ExampleField>
      <ExampleField label="Hourly rate">
        <InputNumber defaultValue={140} min={0} decimalPlaces={2} align="right" locale="de-CH" suffix="CHF" />
      </ExampleField>
      <ExampleField label="Discount">
        <InputNumber defaultValue={10} min={0} max={100} align="right" suffix="%" />
      </ExampleField>
    </div>
  ),
};

export const Invalid: Story = {
  render: () => (
    <BaseField.Root invalid>
      <ExampleField label="Quantity">
        <InputNumber defaultValue={0} showSteppers />
      </ExampleField>
      <span className="hx:mt-1.5 hx:block hx:text-12 hx:text-error-text">The quantity must be at least 1.</span>
    </BaseField.Root>
  ),
};

export const Disabled: Story = {
  render: () => (
    <ExampleField label="Quantity">
      <InputNumber defaultValue={12} showSteppers disabled />
    </ExampleField>
  ),
};
