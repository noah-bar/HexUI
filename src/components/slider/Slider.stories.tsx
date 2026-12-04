import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, userEvent, within } from 'storybook/test';
import { Panel } from '../panel/Panel';
import { Slider } from './Slider';

const meta = {
  title: 'Components/Slider',
  component: Slider,
  tags: ['autodocs'],
  decorators: [
    (Story) => (
      <Panel className="hx:max-w-md hx:p-6">
        <Story />
      </Panel>
    ),
  ],
} satisfies Meta<typeof Slider>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: { label: 'Discount', showValue: true, defaultValue: 10, max: 30, format: { style: 'unit', unit: 'percent' } },
};

/** An array is a range; name each thumb with `thumbLabels`. */
export const Range: Story = {
  args: {
    label: 'Amount',
    showValue: true,
    defaultValue: [500, 4000],
    min: 0,
    max: 10000,
    step: 100,
    thumbLabels: ['Minimum amount', 'Maximum amount'],
    format: { style: 'currency', currency: 'CHF', maximumFractionDigits: 0 },
    locale: 'de-CH',
  },
};

export const Disabled: Story = {
  args: { label: 'Discount', showValue: true, defaultValue: 10, max: 30, disabled: true },
};

export const Vertical: Story = {
  args: { thumbLabels: ['Volume'], defaultValue: 60, orientation: 'vertical' },
};

/** Arrow keys move the thumb by one step. */
export const Keyboard: Story = {
  tags: ['!autodocs'],
  args: { label: 'Hours', showValue: true, defaultValue: 8, max: 12 },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const thumb = canvas.getByRole('slider');
    await userEvent.click(thumb);
    await userEvent.keyboard('{ArrowRight}{ArrowRight}');
    await expect(thumb).toHaveAttribute('aria-valuenow', '10');
  },
};
