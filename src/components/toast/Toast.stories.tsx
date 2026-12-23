import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, userEvent, waitFor, within } from 'storybook/test';
import { Button } from '../button/Button';
import { ToastProvider, useToast } from './Toast';

const meta = {
  title: 'Components/Toast',
  component: ToastProvider,
  tags: ['autodocs'],
  decorators: [
    (Story) => (
      <ToastProvider>
        <Story />
      </ToastProvider>
    ),
  ],
  parameters: { docs: { story: { inline: false, iframeHeight: 420 } } },
} satisfies Meta<typeof ToastProvider>;

export default meta;
type Story = StoryObj<typeof meta>;

function TypeButtons() {
  const toast = useToast();
  return (
    <div className="hx:flex hx:flex-wrap hx:gap-3">
      <Button
        variant="outline"
        onClick={() =>
          toast.add({
            type: 'success',
            title: 'Invoice sent',
            description: 'INV-2026-0142 was emailed to Atelier Rossier SA.',
          })
        }
      >
        Success
      </Button>
      <Button
        variant="outline"
        onClick={() =>
          toast.add({ type: 'error', title: 'Export failed', description: 'The server did not respond. Try again.' })
        }
      >
        Error
      </Button>
      <Button
        variant="outline"
        onClick={() =>
          toast.add({ type: 'warning', title: 'Quota almost reached', description: '92% of the storage is used.' })
        }
      >
        Warning
      </Button>
      <Button variant="outline" onClick={() => toast.add({ type: 'info', title: 'A new version is available' })}>
        Info
      </Button>
    </div>
  );
}

/** One `ToastProvider` around the app; `useToast().add(…)` from anywhere under it. */
export const Default: Story = {
  args: { children: null },
  render: () => <TypeButtons />,
};

function UndoButton() {
  const toast = useToast();
  return (
    <Button
      variant="ghost-danger"
      onClick={() => {
        const id = toast.add({
          title: 'Invoice archived',
          description: 'INV-2026-0142 was moved to the archive.',
          actionProps: {
            children: 'Undo',
            onClick: () => {
              toast.close(id);
              toast.add({ type: 'success', title: 'Archiving undone' });
            },
          },
        });
      }}
    >
      Archive the invoice
    </Button>
  );
}

/** `actionProps` adds a button inside the toast, such as Undo. */
export const WithAction: Story = {
  args: { children: null },
  render: () => <UndoButton />,
};

function PromiseButton() {
  const toast = useToast();
  return (
    <Button
      onClick={() =>
        toast.promise(new globalThis.Promise((resolve) => setTimeout(resolve, 2000)), {
          loading: { type: 'loading', title: 'Generating the report…' },
          success: { type: 'success', title: 'Report ready', description: 'report-q4-2026.pdf was downloaded.' },
          error: { type: 'error', title: 'The report could not be generated' },
        })
      }
    >
      Generate the report
    </Button>
  );
}

/** `toast.promise` shows the Spinner while loading, then turns into a success or an error. */
export const Promise: Story = {
  args: { children: null },
  render: () => <PromiseButton />,
};

export const Shows: Story = {
  args: { children: null },
  tags: ['!autodocs'],
  render: () => <TypeButtons />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const body = within(canvasElement.ownerDocument.body);
    await userEvent.click(canvas.getByRole('button', { name: 'Success' }));
    const toast = await body.findByText('Invoice sent');
    await waitFor(() => expect(toast).toBeVisible());
    // Base UI hides the close button from screen readers (Escape or a swipe close the toast), so find it by its label.
    await userEvent.click(body.getByLabelText('Close'));
    await waitFor(() => expect(body.queryByText('Invoice sent')).toBeNull());
  },
};
