import type { Meta, StoryObj } from '@storybook/react-vite';
import { ChevronDown, Download, Plus, RefreshCw, Save, Send, Settings, Trash2 } from 'lucide-react';
import { useState } from 'react';
import { expect, fn, userEvent, within } from 'storybook/test';
import { Button } from './Button';

const meta = {
  title: 'Components/Button',
  component: Button,
  tags: ['autodocs'],
  args: { children: 'Create invoice' },
  argTypes: {
    variant: {
      control: 'select',
      options: ['primary', 'primary-outline', 'secondary', 'outline', 'ghost', 'danger', 'danger-solid', 'header'],
    },
    size: { control: 'inline-radio', options: ['sm', 'md', 'lg'] },
    iconOnly: { control: 'inline-radio', options: [false, true, 'mobile'] },
    startIcon: { control: false },
    endIcon: { control: false },
  },
} satisfies Meta<typeof Button>;

export default meta;
type Story = StoryObj<typeof meta>;

const row = 'hx:flex hx:flex-wrap hx:items-center hx:gap-3';

export const Primary: Story = {};

/** One Primary per view at most; Primary outline for repeated actions; Outline next to a Primary. */
export const Variants: Story = {
  render: (args) => (
    <div className={row}>
      <Button {...args} variant="primary">
        Create invoice
      </Button>
      <Button {...args} variant="primary-outline">
        Send reminder
      </Button>
      <Button {...args} variant="secondary">
        Approve batch
      </Button>
      <Button {...args} variant="outline">
        Export
      </Button>
      <Button {...args} variant="ghost">
        Cancel
      </Button>
      <Button {...args} variant="danger">
        Delete
      </Button>
      <Button {...args} variant="danger-solid">
        Delete permanently
      </Button>
    </div>
  ),
};

/** sm 32 · md 40 · lg 48 (touch). */
export const Sizes: Story = {
  render: (args) => (
    <div className={row}>
      <Button {...args} size="sm" startIcon={<Plus />}>
        Add
      </Button>
      <Button {...args} size="md" startIcon={<Plus />}>
        Add
      </Button>
      <Button {...args} size="lg" startIcon={<Plus />}>
        Add
      </Button>
    </div>
  ),
};

export const WithIcons: Story = {
  render: (args) => (
    <div className={row}>
      <Button {...args} startIcon={<Plus />}>
        Create invoice
      </Button>
      <Button {...args} variant="outline" startIcon={<Download />}>
        Export
      </Button>
      <Button {...args} variant="outline" endIcon={<ChevronDown />}>
        More actions
      </Button>
      <Button {...args} variant="danger" startIcon={<Trash2 />}>
        Delete
      </Button>
    </div>
  ),
};

/** `iconOnly`: a square, the label read aloud. `"mobile"`: only below 640px — resize the canvas. */
export const IconOnly: Story = {
  render: (args) => (
    <div className={row}>
      {(['sm', 'md', 'lg'] as const).map((size) => (
        <Button key={size} {...args} size={size} variant="outline" iconOnly startIcon={<Settings />}>
          Settings
        </Button>
      ))}
      <Button {...args} iconOnly startIcon={<Plus />}>
        Add line
      </Button>
      <Button {...args} variant="ghost" iconOnly="mobile" startIcon={<RefreshCw />}>
        Refresh
      </Button>
    </div>
  ),
};

export const Disabled: Story = {
  render: (args) => (
    <div className={row}>
      {(['primary', 'primary-outline', 'secondary', 'outline', 'ghost', 'danger', 'danger-solid'] as const).map(
        (variant) => (
          <Button key={variant} {...args} variant={variant} disabled>
            {variant}
          </Button>
        ),
      )}
    </div>
  ),
};

/** `loading`: the spinner replaces the start icon; the button is disabled but keeps the focus. Click to try. */
export const Loading: Story = {
  render: function Render(args) {
    const [saving, setSaving] = useState(false);
    const save = () => {
      setSaving(true);
      setTimeout(() => setSaving(false), 2400);
    };
    return (
      <div className={row}>
        <Button {...args} startIcon={<Send />} loading={saving} onClick={save}>
          {saving ? 'Sending…' : 'Send invoice'}
        </Button>
        <Button {...args} variant="outline" startIcon={<Save />} loading={saving} onClick={save}>
          {saving ? 'Saving…' : 'Save'}
        </Button>
        <Button {...args} variant="secondary" loading>
          Approving…
        </Button>
      </div>
    );
  },
};

/** A loading button must not fire its action twice. */
export const LoadingIgnoresClicks: Story = {
  tags: ['!autodocs'],
  args: { loading: true, children: 'Sending…', onClick: fn() },
  play: async ({ args, canvasElement }) => {
    const button = within(canvasElement).getByRole('button');
    await expect(button).toHaveAttribute('aria-busy', 'true');
    await userEvent.click(button);
    await expect(args.onClick).not.toHaveBeenCalled();
  },
};

/** `header`: only on the Ink band of the `AppHeader`, where light text is needed. */
export const Header: Story = {
  render: (args) => (
    <div className="hx:flex hx:w-fit hx:items-center hx:gap-1 hx:bg-header hx:p-2">
      <Button {...args} variant="header" size="sm" startIcon={<Settings />} iconOnly>
        Settings
      </Button>
      <Button {...args} variant="header" size="sm">
        Help
      </Button>
      <Button {...args} variant="header" size="sm" disabled>
        Archive
      </Button>
    </div>
  ),
};
