import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { expect, userEvent, within } from 'storybook/test';
import { Panel } from '../panel/Panel';
import { Stepper, StepperItem } from './Stepper';

const meta = {
  title: 'Components/Stepper',
  component: Stepper,
  tags: ['autodocs'],
  args: { value: 'lines' },
} satisfies Meta<typeof Stepper>;

export default meta;
type Story = StoryObj<typeof meta>;

const steps = [
  { value: 'customer', title: 'Customer', description: 'Muller SA' },
  { value: 'lines', title: 'Lines', description: 'Services and products' },
  { value: 'payment', title: 'Payment', description: 'Terms and QR-bill' },
  { value: 'review', title: 'Review', description: 'Check and send' },
];

/** Hexagons, never circles: Flame once done, outlined in Flame for the current step. */
export const Default: Story = {
  render: (args) => (
    <Panel className="hx:max-w-3xl hx:p-6">
      <Stepper {...args} aria-label="New invoice">
        {steps.map((step) => (
          <StepperItem key={step.value} {...step} />
        ))}
      </Stepper>
    </Panel>
  ),
};

function Interactive() {
  const [value, setValue] = useState<string | number>('payment');
  return (
    <Panel className="hx:max-w-3xl hx:p-6">
      <Stepper value={value} onValueChange={setValue} aria-label="New invoice">
        {steps.map((step) => (
          <StepperItem key={step.value} {...step} />
        ))}
      </Stepper>
    </Panel>
  );
}

/** With `onValueChange`, the other steps are buttons. */
export const Clickable: Story = {
  render: () => <Interactive />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole('button', { name: /Customer/ }));
    await expect(canvas.getByText('Customer').closest('li')).toHaveAttribute('aria-current', 'step');
  },
};

export const Vertical: Story = {
  args: { value: 'payment', orientation: 'vertical' },
  render: Default.render,
};

export const WithError: Story = {
  render: () => (
    <Panel className="hx:max-w-3xl hx:p-6">
      <Stepper value="review" aria-label="New invoice">
        {steps.map((step) => (
          <StepperItem
            key={step.value}
            {...step}
            {...(step.value === 'payment' && { status: 'error' as const, description: 'IBAN missing' })}
          />
        ))}
      </Stepper>
    </Panel>
  ),
};
