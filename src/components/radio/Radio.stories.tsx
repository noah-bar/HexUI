import { Field as BaseField } from '@base-ui/react/field';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, userEvent, within } from 'storybook/test';
import { Label } from '../label/Label';
import { Radio, RadioGroup } from './Radio';
import { Panel } from '../panel/Panel';

const meta = {
  title: 'Components/Radio',
  component: RadioGroup,
  tags: ['autodocs'],
  decorators: [
    (Story) => (
      <Panel className="hx:w-fit hx:p-6">
        <Story />
      </Panel>
    ),
  ],
} satisfies Meta<typeof RadioGroup>;

export default meta;
type Story = StoryObj<typeof meta>;

const plans = [
  { value: 'monthly', label: 'Monthly', hint: 'CHF 29.00 / month' },
  { value: 'yearly', label: 'Yearly', hint: 'CHF 290.00 / year, 2 months free' },
  { value: 'enterprise', label: 'Enterprise', hint: 'On quote', disabled: true },
];

/** Each option in a `Label`, with a hint under the text. */
export const Default: Story = {
  render: (args) => (
    <RadioGroup defaultValue="yearly" aria-label="Plan" {...args}>
      {plans.map((plan) => (
        <Label key={plan.value} className="hx:items-start hx:gap-2.5">
          <Radio value={plan.value} disabled={plan.disabled} className="hx:mt-0.5" />
          <span className="hx:flex hx:flex-col">
            <span>{plan.label}</span>
            <span
              className={
                plan.disabled
                  ? 'hx:type-data hx:text-12 hx:font-normal hx:text-fg-disabled'
                  : 'hx:type-data hx:text-12 hx:font-normal hx:text-fg-muted'
              }
            >
              {plan.hint}
            </span>
          </span>
        </Label>
      ))}
    </RadioGroup>
  ),
};

export const Horizontal: Story = {
  render: (args) => (
    <RadioGroup defaultValue="week" aria-label="Period" className="hx:flex-row hx:gap-5" {...args}>
      {[
        ['day', 'Day'],
        ['week', 'Week'],
        ['month', 'Month'],
      ].map(([value, label]) => (
        <Label key={value}>
          <Radio value={value} />
          {label}
        </Label>
      ))}
    </RadioGroup>
  ),
};

/** Arrow keys move the choice inside the group; Tab leaves it. */
export const Keyboard: Story = {
  tags: ['!autodocs'],
  render: () => (
    <RadioGroup defaultValue="day" aria-label="Period">
      <Label>
        <Radio value="day" /> Day
      </Label>
      <Label>
        <Radio value="week" /> Week
      </Label>
    </RadioGroup>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await userEvent.tab();
    await expect(canvas.getByRole('radio', { name: 'Day' })).toHaveFocus();
    await userEvent.keyboard('{ArrowDown}');
    await expect(canvas.getByRole('radio', { name: 'Week' })).toBeChecked();
  },
};

export const States: Story = {
  render: () => (
    <div className="hx:flex hx:gap-8">
      <RadioGroup defaultValue="b" aria-label="Normal">
        <Label>
          <Radio value="a" /> Unchecked
        </Label>
        <Label>
          <Radio value="b" /> Checked
        </Label>
      </RadioGroup>
      <BaseField.Root invalid>
        <RadioGroup aria-label="Invalid">
          <Label>
            <Radio value="a" /> Invalid
          </Label>
          <Label>
            <Radio value="b" /> Invalid
          </Label>
        </RadioGroup>
      </BaseField.Root>
      <RadioGroup defaultValue="b" aria-label="Disabled" disabled>
        <Label>
          <Radio value="a" /> Disabled
        </Label>
        <Label>
          <Radio value="b" /> Disabled and checked
        </Label>
      </RadioGroup>
    </div>
  ),
};
