import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { expect, userEvent, within } from 'storybook/test';
import { Button } from '../button/Button';
import { Panel } from '../panel/Panel';
import { MessageBar, MessageBarActions, MessageBarBody, MessageBarTitle } from './MessageBar';

const meta = {
  title: 'Components/MessageBar',
  component: MessageBar,
  tags: ['autodocs'],
  decorators: [
    (Story) => (
      <Panel className="hx:max-w-2xl hx:p-6">
        <Story />
      </Panel>
    ),
  ],
} satisfies Meta<typeof MessageBar>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    children: (
      <MessageBarBody>
        <MessageBarTitle>New VAT rates.</MessageBarTitle>
        Invoices dated from January 1st use 8.1%.
      </MessageBarBody>
    ),
  },
};

/** The four status colors; never the orange, which stays for actions. */
export const Intents: Story = {
  render: () => (
    <div className="hx:flex hx:flex-col hx:gap-3">
      <MessageBar intent="info">
        <MessageBarBody>
          <MessageBarTitle>Bank sync.</MessageBarTitle>
          Payments are imported every night at 2:00.
        </MessageBarBody>
      </MessageBar>
      <MessageBar intent="success">
        <MessageBarBody>
          <MessageBarTitle>Invoice sent.</MessageBarTitle>
          INV-2026-0142 was emailed to Atelier Rossier SA.
        </MessageBarBody>
      </MessageBar>
      <MessageBar intent="warning">
        <MessageBarBody>
          <MessageBarTitle>Overdue.</MessageBarTitle>
          Three invoices are past their due date.
        </MessageBarBody>
      </MessageBar>
      <MessageBar intent="danger">
        <MessageBarBody>
          <MessageBarTitle>Export failed.</MessageBarTitle>
          The server did not respond.
        </MessageBarBody>
      </MessageBar>
    </div>
  ),
};

/** Buttons after the text, and a close button with `onDismiss`. */
export const WithActions: Story = {
  render: () => (
    <MessageBar intent="danger" role="alert" onDismiss={() => {}}>
      <MessageBarBody>
        <MessageBarTitle>Export failed.</MessageBarTitle>
        The server did not respond.
      </MessageBarBody>
      <MessageBarActions>
        <Button variant="outline" size="sm">
          Retry
        </Button>
      </MessageBarActions>
    </MessageBar>
  ),
};

export const WithoutIcon: Story = {
  args: { icon: null, children: <MessageBarBody>Drafts are kept for 90 days.</MessageBarBody> },
};

function Dismissible() {
  const [open, setOpen] = useState(true);
  return open ? (
    <MessageBar intent="success" onDismiss={() => setOpen(false)}>
      <MessageBarBody>Settings saved.</MessageBarBody>
    </MessageBar>
  ) : (
    <p className="hx:text-14 hx:text-fg-muted">Dismissed.</p>
  );
}

export const Dismisses: Story = {
  tags: ['!autodocs'],
  render: () => <Dismissible />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole('button', { name: 'Dismiss' }));
    await expect(canvas.getByText('Dismissed.')).toBeVisible();
  },
};
