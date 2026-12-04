import type { Meta, StoryObj } from '@storybook/react-vite';
import { RotateCw } from 'lucide-react';
import { useState } from 'react';
import { expect, userEvent, within } from 'storybook/test';
import { Button } from '../button/Button';
import { Label } from '../label/Label';
import { Panel } from '../panel/Panel';
import { FileDropzone, FileList, FileListItem, formatFileSize, type FileRejection } from './FileUpload';

const meta = {
  title: 'Components/FileUpload',
  component: FileDropzone,
  tags: ['autodocs'],
  decorators: [
    (Story) => (
      <Panel className="hx:max-w-lg hx:p-6">
        <Story />
      </Panel>
    ),
  ],
} satisfies Meta<typeof FileDropzone>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: { description: 'PDF, JPG or PNG, up to 10 MB', accept: '.pdf,image/jpeg,image/png', multiple: true },
};

/** One line, for a dialog or a table row. */
export const Compact: Story = {
  args: { compact: true, title: 'Drop the receipt here or', description: 'PDF, up to 5 MB', accept: '.pdf' },
};

export const Disabled: Story = {
  args: { description: 'PDF, up to 10 MB', disabled: true },
};

/** The list shows uploads in progress, finished files (with a link) and errors (with a retry). */
export const List: Story = {
  render: () => (
    <FileList>
      <FileListItem name="invoice-2026-0142.pdf" size={248_320} href="#invoice" onRemove={() => {}} />
      <FileListItem name="receipt-garage.jpg" size={1_830_400} status="uploading" progress={64} onRemove={() => {}} />
      <FileListItem name="contract-signed.pdf" size={512_000} status="uploading" onRemove={() => {}} />
      <FileListItem
        name="bank-statement.xlsx"
        size={14_680_064}
        status="error"
        error="Larger than 10 MB."
        actions={
          <Button variant="ghost" size="sm" iconOnly startIcon={<RotateCw />}>
            Retry
          </Button>
        }
        onRemove={() => {}}
      />
    </FileList>
  ),
};

const reasons: Record<FileRejection['reason'], string> = {
  type: 'This type of file is not accepted.',
  size: 'Larger than 1 MB.',
  count: 'Three files at most.',
};

/** The app keeps the list: accepted files are added, rejected ones show their reason. */
function UploadForm() {
  const [files, setFiles] = useState<{ file: File; error?: string }[]>([]);
  return (
    <div className="hx:flex hx:flex-col hx:gap-3">
      <Label htmlFor="attachments">Attachments</Label>
      <FileDropzone
        id="attachments"
        multiple
        accept=".pdf,image/*"
        maxSize={1024 * 1024}
        maxFiles={3}
        description="PDF or images, 1 MB each, 3 files at most"
        onFilesSelected={(accepted, rejected) =>
          setFiles((current) => [
            ...current,
            ...accepted.map((file) => ({ file })),
            ...rejected.map(({ file, reason }) => ({ file, error: reasons[reason] })),
          ])
        }
      />
      {files.length > 0 && (
        <FileList>
          {files.map(({ file, error }, index) => (
            <FileListItem
              key={`${index}-${file.name}`}
              name={file.name}
              size={file.size}
              status={error ? 'error' : 'complete'}
              error={error}
              onRemove={() => setFiles((current) => current.filter((_, i) => i !== index))}
            />
          ))}
        </FileList>
      )}
    </div>
  );
}

export const Selects: Story = {
  render: () => <UploadForm />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const input = canvas.getByLabelText('Attachments');
    await userEvent.upload(input, [
      new File(['%PDF'], 'invoice.pdf', { type: 'application/pdf' }),
      new File([new Uint8Array(2 * 1024 * 1024)], 'scan.pdf', { type: 'application/pdf' }),
    ]);
    await expect(canvas.getByText('invoice.pdf')).toBeVisible();
    await expect(canvas.getByText('Larger than 1 MB.')).toBeVisible();
    await userEvent.click(canvas.getAllByRole('button', { name: 'Remove' })[0]);
    await expect(canvas.queryByText('invoice.pdf')).toBeNull();
    await expect(formatFileSize(1_572_864, 'en')).toBe('1.5 MB');
  },
};
