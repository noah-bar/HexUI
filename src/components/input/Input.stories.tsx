import type { Meta, StoryObj } from '@storybook/react-vite';
import { Eye, Mail, Search } from 'lucide-react';
import { cloneElement, useId, type ReactElement } from 'react';
import { Label } from '../label/Label';
import { Input } from './Input';
import { Panel } from '../panel/Panel';

const meta = {
  title: 'Components/Input',
  component: Input,
  tags: ['autodocs'],
  args: { placeholder: 'name@company.ch', 'aria-label': 'Email address' },
  argTypes: {
    size: { control: 'inline-radio', options: ['sm', 'md', 'lg'] },
    startIcon: { control: false },
    endIcon: { control: false },
  },
  // Fields sit on cards in real screens.
  decorators: [
    (Story) => (
      <Panel className="hx:max-w-sm hx:p-6">
        <Story />
      </Panel>
    ),
  ],
} satisfies Meta<typeof Input>;

export default meta;
type Story = StoryObj<typeof meta>;

/** An explicit label and optional hint for the control examples. */
function ExampleField({
  label,
  hint,
  error,
  children,
}: {
  label: string;
  hint?: string;
  error?: string;
  children: ReactElement<{ id?: string }>;
}) {
  const id = useId();
  return (
    <div className="hx:flex hx:flex-col hx:gap-1.5">
      <Label htmlFor={id}>{label}</Label>
      {cloneElement(children, { id })}
      {hint && <span className="hx:text-12 hx:text-fg-muted">{hint}</span>}
      {error && <span className="hx:text-12 hx:text-error-text">{error}</span>}
    </div>
  );
}

export const Default: Story = {};

export const WithLabel: Story = {
  render: (args) => (
    <ExampleField label="Email address">
      <Input {...args} aria-label={undefined} type="email" />
    </ExampleField>
  ),
};

/** Error: 1.5px red border, and the message under the field. */
export const Invalid: Story = {
  args: { 'aria-invalid': true, defaultValue: 'invalid-address' },
  render: (args) => (
    <ExampleField label="Email address" error="Enter a valid email address.">
      <Input {...args} aria-label={undefined} type="email" />
    </ExampleField>
  ),
};

export const WithIcons: Story = {
  render: () => (
    <div className="hx:flex hx:flex-col hx:gap-4">
      <Input startIcon={<Search />} placeholder="Search clients" aria-label="Search clients" type="search" />
      <Input endIcon={<Mail />} placeholder="name@company.ch" aria-label="Email" type="email" />
      <Input startIcon={<Search />} endIcon={<Eye />} placeholder="Both sides" aria-label="Both sides" />
      <Input startIcon={<Search />} aria-label="Invalid" aria-invalid defaultValue="pump 12" />
      <Input startIcon={<Search />} placeholder="Disabled" aria-label="Disabled" disabled />
    </div>
  ),
};

/**
 * `ghost`: no frame at rest, a gray fill on hover, the full field (border and halo) once focused. Only for a search
 * or a filter in a command bar among ghost buttons (see `PageHeader`); a form field keeps its frame.
 */
export const Ghost: Story = {
  render: () => (
    <div className="hx:flex hx:flex-col hx:gap-4">
      <Input
        variant="ghost"
        size="sm"
        type="search"
        startIcon={<Search />}
        placeholder="Search…"
        aria-label="Search invoices"
      />
      <Input variant="ghost" size="sm" type="search" placeholder="Filter…" aria-label="Filter" />
    </div>
  ),
};

export const Disabled: Story = {
  args: { disabled: true, defaultValue: 'contact@hex-tech.ch' },
};

/** Read-only: Paper fill, dashed border, a lock. */
export const ReadOnly: Story = {
  render: () => (
    <ExampleField label="UID number" hint="Taken from the commercial register.">
      <Input readOnly defaultValue="CHE-123.456.789" className="hx:type-data" />
    </ExampleField>
  ),
};

/** sm 32 · md 40 · lg 48 (touch). */
export const Sizes: Story = {
  render: () => (
    <div className="hx:flex hx:flex-col hx:gap-3">
      <Input size="sm" aria-label="Small" placeholder="sm · 32" />
      <Input aria-label="Medium" placeholder="md · 40" />
      <Input size="lg" aria-label="Large" placeholder="lg · 48" />
    </div>
  ),
};

export const Types: Story = {
  render: () => (
    <div className="hx:flex hx:flex-col hx:gap-4">
      <ExampleField label="Password">
        <Input type="password" defaultValue="secret-password" />
      </ExampleField>
      <ExampleField label="Quantity">
        <Input type="number" defaultValue={12} className="hx:type-data" />
      </ExampleField>
      <ExampleField label="Due date">
        <Input type="date" defaultValue="2026-11-30" className="hx:type-data" />
      </ExampleField>
      <ExampleField label="Attachment">
        <Input type="file" />
      </ExampleField>
    </div>
  ),
};
