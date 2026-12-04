import type { Meta, StoryObj } from '@storybook/react-vite';
import { Copy, Download, Printer } from 'lucide-react';
import { expect, userEvent, waitFor, within } from 'storybook/test';
import { Button } from '../button/Button';
import { Panel } from '../panel/Panel';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from './Tooltip';

const meta = {
  title: 'Components/Tooltip',
  component: Tooltip,
  tags: ['autodocs'],
  parameters: { docs: { story: { inline: false, iframeHeight: 220 } } },
  decorators: [
    (Story) => (
      <Panel className="hx:w-fit hx:p-10 hx:pt-16">
        <Story />
      </Panel>
    ),
  ],
} satisfies Meta<typeof Tooltip>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Names an icon button. The trigger renders the `Button`, so there is one element to focus. */
export const Default: Story = {
  render: () => (
    <Tooltip>
      <TooltipTrigger
        render={
          <Button variant="outline" iconOnly startIcon={<Printer />}>
            Print
          </Button>
        }
      />
      <TooltipContent>Print</TooltipContent>
    </Tooltip>
  ),
};

/** In a `TooltipProvider`, moving from one trigger to the next shows the next tooltip at once. */
export const Toolbar: Story = {
  render: () => (
    <TooltipProvider>
      <div className="hx:flex hx:gap-2">
        {[
          [Copy, 'Duplicate', 'Ctrl D'],
          [Printer, 'Print', 'Ctrl P'],
          [Download, 'Download the PDF', null],
        ].map(([Icon, label, shortcut]) => {
          const IconComponent = Icon as typeof Copy;
          return (
            <Tooltip key={label as string}>
              <TooltipTrigger
                render={
                  <Button variant="ghost" iconOnly startIcon={<IconComponent />}>
                    {label as string}
                  </Button>
                }
              />
              <TooltipContent>
                {label as string}
                {shortcut && <span className="hx:ms-2 hx:type-data hx:opacity-70">{shortcut as string}</span>}
              </TooltipContent>
            </Tooltip>
          );
        })}
      </div>
    </TooltipProvider>
  ),
};

export const Sides: Story = {
  render: () => (
    <div className="hx:flex hx:gap-3">
      {(['top', 'right', 'bottom', 'left'] as const).map((side) => (
        <Tooltip key={side} defaultOpen={side === 'top'}>
          <TooltipTrigger render={<Button variant="outline" size="sm" />}>{side}</TooltipTrigger>
          <TooltipContent side={side}>On the {side}</TooltipContent>
        </Tooltip>
      ))}
    </div>
  ),
};

export const ShowsOnFocus: Story = {
  tags: ['!autodocs'],
  render: Default.render,
  play: async ({ canvasElement }) => {
    const body = within(canvasElement.ownerDocument.body);
    await userEvent.tab();
    // The button's own (hidden) label, then the tooltip.
    await waitFor(() => expect(body.getAllByText('Print')).toHaveLength(2), { timeout: 3000 });
  },
};
