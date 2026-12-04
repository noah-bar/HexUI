import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, userEvent, waitFor, within } from 'storybook/test';
import { Field, FieldLabel } from '../field/Field';
import { Input } from '../input/Input';
import { Panel } from '../panel/Panel';
import { Collapsible, CollapsibleChevron, CollapsibleContent, CollapsibleTrigger } from './Collapsible';

const meta = {
  title: 'Components/Collapsible',
  component: Collapsible,
  tags: ['autodocs'],
} satisfies Meta<typeof Collapsible>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Optional fields, folded away until needed. */
export const Default: Story = {
  render: () => (
    <Panel className="hx:max-w-md hx:p-4">
      <Collapsible className="hx:gap-3">
        <CollapsibleTrigger className="hx:-mx-1 hx:flex hx:w-fit hx:items-center hx:gap-1.5 hx:rounded-xs hx:px-1 hx:text-14 hx:font-medium hx:text-link hx:cursor-pointer hx:focus-ring">
          More options
          <CollapsibleChevron />
        </CollapsibleTrigger>
        <CollapsibleContent>
          <div className="hx:flex hx:flex-col hx:gap-4">
            <Field>
              <FieldLabel>Purchase order</FieldLabel>
              <Input className="hx:type-data" placeholder="PO-0000" />
            </Field>
            <Field>
              <FieldLabel>Internal note</FieldLabel>
              <Input />
            </Field>
          </div>
        </CollapsibleContent>
      </Collapsible>
    </Panel>
  ),
};

export const Toggles: Story = {
  tags: ['!autodocs'],
  render: Default.render,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const trigger = canvas.getByRole('button', { name: 'More options' });
    await expect(trigger).toHaveAttribute('aria-expanded', 'false');
    await userEvent.click(trigger);
    await expect(await canvas.findByLabelText('Purchase order')).toBeVisible();
    await userEvent.click(trigger);
    await waitFor(() => expect(canvas.queryByLabelText('Purchase order')).toBeNull());
  },
};
