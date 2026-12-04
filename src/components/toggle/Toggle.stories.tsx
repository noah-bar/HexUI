import { AlignCenter, AlignLeft, AlignRight, Bold, Italic, LayoutGrid, List, Star, Underline } from 'lucide-react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, userEvent, within } from 'storybook/test';
import { Panel } from '../panel/Panel';
import { Toggle, ToggleGroup } from './Toggle';

const meta = {
  title: 'Components/Toggle',
  component: Toggle,
  tags: ['autodocs'],
  decorators: [
    (Story) => (
      <Panel className="hx:w-fit hx:p-6">
        <Story />
      </Panel>
    ),
  ],
} satisfies Meta<typeof Toggle>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    children: (
      <>
        <Star /> Favorite
      </>
    ),
  },
};

export const Pressed: Story = {
  args: { ...Default.args, defaultPressed: true },
};

export const Variants: Story = {
  render: () => (
    <div className="hx:flex hx:flex-col hx:gap-4">
      {(['outline', 'subtle'] as const).map((variant) => (
        <div key={variant} className="hx:flex hx:items-center hx:gap-2">
          <Toggle variant={variant}>Off</Toggle>
          <Toggle variant={variant} defaultPressed>
            On
          </Toggle>
          <Toggle variant={variant} disabled>
            Disabled
          </Toggle>
          <Toggle variant={variant} disabled defaultPressed>
            Disabled on
          </Toggle>
        </div>
      ))}
    </div>
  ),
};

/** Heights 32 / 40 / 48, like `Button`. An icon-only toggle is square and needs an `aria-label`. */
export const Sizes: Story = {
  render: () => (
    <div className="hx:flex hx:items-center hx:gap-2">
      {(['sm', 'md', 'lg'] as const).map((size) => (
        <Toggle key={size} size={size} aria-label="Bold">
          <Bold />
        </Toggle>
      ))}
    </div>
  ),
};

/** One choice among several. */
export const Group: Story = {
  render: () => (
    <ToggleGroup defaultValue={['list']} aria-label="View">
      <Toggle value="list">
        <List /> List
      </Toggle>
      <Toggle value="grid">
        <LayoutGrid /> Grid
      </Toggle>
    </ToggleGroup>
  ),
};

/** `multiple`: several at once, such as text styles. */
export const Multiple: Story = {
  render: () => (
    <div className="hx:flex hx:gap-3">
      <ToggleGroup multiple defaultValue={['bold']} aria-label="Text style">
        <Toggle value="bold" aria-label="Bold">
          <Bold />
        </Toggle>
        <Toggle value="italic" aria-label="Italic">
          <Italic />
        </Toggle>
        <Toggle value="underline" aria-label="Underline">
          <Underline />
        </Toggle>
      </ToggleGroup>
      <ToggleGroup defaultValue={['left']} aria-label="Alignment">
        <Toggle value="left" aria-label="Align left">
          <AlignLeft />
        </Toggle>
        <Toggle value="center" aria-label="Center">
          <AlignCenter />
        </Toggle>
        <Toggle value="right" aria-label="Align right">
          <AlignRight />
        </Toggle>
      </ToggleGroup>
    </div>
  ),
};

export const Toggles: Story = {
  tags: ['!autodocs'],
  render: () => (
    <ToggleGroup defaultValue={['list']} aria-label="View">
      <Toggle value="list">List</Toggle>
      <Toggle value="grid">Grid</Toggle>
    </ToggleGroup>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const list = canvas.getByRole('button', { name: 'List' });
    const grid = canvas.getByRole('button', { name: 'Grid' });
    await expect(list).toHaveAttribute('aria-pressed', 'true');
    await userEvent.click(grid);
    await expect(grid).toHaveAttribute('aria-pressed', 'true');
    await expect(list).toHaveAttribute('aria-pressed', 'false');
  },
};
