import { Field as BaseField } from '@base-ui/react/field';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { expect, userEvent, within } from 'storybook/test';
import { Label } from '../label/Label';
import { Checkbox } from './Checkbox';
import { Panel } from '../panel/Panel';

const meta = {
  title: 'Components/Checkbox',
  component: Checkbox,
  tags: ['autodocs'],
  args: { 'aria-label': 'Select' },
  decorators: [
    (Story) => (
      <Panel className="hx:w-fit hx:min-w-20 hx:p-6">
        <Story />
      </Panel>
    ),
  ],
} satisfies Meta<typeof Checkbox>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Checked: Story = {
  args: { defaultChecked: true },
};

/** Wrapped in a `Label`: clicking the text toggles the box. */
export const States: Story = {
  render: () => (
    <div className="hx:flex hx:flex-col hx:gap-3">
      <Label>
        <Checkbox /> Unchecked
      </Label>
      <Label>
        <Checkbox defaultChecked /> Checked
      </Label>
      <Label>
        <Checkbox indeterminate /> Indeterminate
      </Label>
      <Label>
        <Checkbox aria-invalid /> Invalid
      </Label>
      <Label>
        <Checkbox disabled /> Disabled
      </Label>
      <Label>
        <Checkbox disabled defaultChecked /> Disabled and checked
      </Label>
    </div>
  ),
};

/** Clicking the text toggles the box. */
export const LabelToggles: Story = {
  tags: ['!autodocs'],
  render: () => (
    <Label>
      <Checkbox /> Attach the QR-bill
    </Label>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const box = canvas.getByRole('checkbox', { name: 'Attach the QR-bill' });
    await expect(box).not.toBeChecked();
    await userEvent.click(canvas.getByText('Attach the QR-bill'));
    await expect(box).toBeChecked();
  },
};

/** Required consent: the error message comes from the Field when the box stays unchecked. */
export const Invalid: Story = {
  render: () => (
    <BaseField.Root invalid className="hx:flex hx:flex-col hx:gap-1.5">
      <Label>
        <Checkbox /> I accept the general terms and conditions
      </Label>
      <span className="hx:text-12 hx:text-error-text">Accept the terms to continue.</span>
    </BaseField.Root>
  ),
};

const items = ['Client portal', 'Mobile app', 'ERP migration'];

/** "Select all" pattern with the indeterminate state. */
export const SelectAll: Story = {
  render: function SelectAllStory() {
    const [selected, setSelected] = useState<string[]>([items[0]]);
    const all = selected.length === items.length;
    return (
      <div className="hx:flex hx:w-64 hx:flex-col hx:gap-3">
        <Label className="hx:text-fg">
          <Checkbox
            checked={all}
            indeterminate={selected.length > 0 && !all}
            onCheckedChange={(checked) => setSelected(checked ? items : [])}
          />
          All projects
        </Label>
        <div className="hx:flex hx:flex-col hx:gap-3 hx:ps-6">
          {items.map((item) => (
            <Label key={item}>
              <Checkbox
                checked={selected.includes(item)}
                onCheckedChange={(checked) =>
                  setSelected((prev) => (checked ? [...prev, item] : prev.filter((i) => i !== item)))
                }
              />
              {item}
            </Label>
          ))}
        </div>
      </div>
    );
  },
};
