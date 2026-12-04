import type { Meta, StoryObj } from '@storybook/react-vite';
import { FileText, Plus, SearchX } from 'lucide-react';
import { Button } from '../button/Button';
import { Panel } from '../panel/Panel';
import { EmptyState } from './EmptyState';

const meta = {
  title: 'Components/EmptyState',
  component: EmptyState,
  tags: ['autodocs'],
  decorators: [
    (Story) => (
      <Panel className="hx:max-w-2xl">
        <Story />
      </Panel>
    ),
  ],
} satisfies Meta<typeof EmptyState>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Nothing yet: say what will show here, and how to start. */
export const Default: Story = {
  args: {
    icon: <FileText />,
    title: 'No invoices yet',
    description: 'Your invoices show here once you create the first one.',
    action: <Button startIcon={<Plus />}>Create an invoice</Button>,
  },
};

/** Nothing matches: offer to clear the search rather than to create something. */
export const NoResults: Story = {
  args: {
    icon: <SearchX />,
    title: 'No invoice matches “Rossier 2025”',
    description: 'Check the spelling, or search by reference.',
    action: <Button variant="outline">Clear the search</Button>,
  },
};

export const TitleOnly: Story = {
  args: { title: 'No payments this month' },
};
