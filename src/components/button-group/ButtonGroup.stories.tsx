import { ChevronDown, ChevronLeft, ChevronRight, Copy, Download, Printer, Send } from 'lucide-react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { Button } from '../button/Button';
import { Panel } from '../panel/Panel';
import { ButtonGroup } from './ButtonGroup';

const meta = {
  title: 'Components/ButtonGroup',
  component: ButtonGroup,
  tags: ['autodocs'],
  decorators: [
    (Story) => (
      <Panel className="hx:w-fit hx:p-6">
        <Story />
      </Panel>
    ),
  ],
} satisfies Meta<typeof ButtonGroup>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Related actions, attached: only the outer corners are rounded, the borders merge. */
export const Default: Story = {
  args: {
    'aria-label': 'Invoice actions',
    children: (
      <>
        <Button variant="outline" startIcon={<Copy />}>
          Duplicate
        </Button>
        <Button variant="outline" startIcon={<Printer />}>
          Print
        </Button>
        <Button variant="outline" startIcon={<Download />}>
          Download
        </Button>
      </>
    ),
  },
};

/** A split button: the action, and a menu of its variants. A thin line separates two filled buttons. */
export const Split: Story = {
  render: () => (
    <div className="hx:flex hx:flex-col hx:items-start hx:gap-4">
      <ButtonGroup aria-label="Send the invoice">
        <Button startIcon={<Send />}>Send the invoice</Button>
        <Button iconOnly startIcon={<ChevronDown />}>
          More ways to send
        </Button>
      </ButtonGroup>
      <ButtonGroup aria-label="Export">
        <Button variant="secondary">Export</Button>
        <Button variant="secondary" iconOnly startIcon={<ChevronDown />}>
          Export formats
        </Button>
      </ButtonGroup>
    </div>
  ),
};

export const Pager: Story = {
  render: () => (
    <ButtonGroup aria-label="Invoice">
      <Button variant="outline" size="sm" iconOnly startIcon={<ChevronLeft />}>
        Previous invoice
      </Button>
      <Button variant="outline" size="sm" iconOnly startIcon={<ChevronRight />}>
        Next invoice
      </Button>
    </ButtonGroup>
  ),
};

export const Vertical: Story = {
  render: () => (
    <ButtonGroup orientation="vertical" aria-label="Document">
      <Button variant="outline">Preview</Button>
      <Button variant="outline">Print</Button>
      <Button variant="outline">Download</Button>
    </ButtonGroup>
  ),
};
