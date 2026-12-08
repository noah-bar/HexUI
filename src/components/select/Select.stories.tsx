import type { Meta, StoryObj } from '@storybook/react-vite';
import { useId, type ReactNode } from 'react';
import { expect, userEvent, waitFor, within } from 'storybook/test';
import { Label } from '../label/Label';
import { Panel } from '../panel/Panel';
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectGroupLabel,
  SelectItem,
  SelectSeparator,
  SelectTrigger,
  SelectValue,
  type SelectTriggerProps,
} from './Select';

const roles = [
  { label: 'Administrator', value: 'admin' },
  { label: 'Accountant', value: 'accountant' },
  { label: 'Sales', value: 'sales' },
  { label: 'Read only', value: 'viewer' },
];

// `items` lets the trigger show the label of the chosen value, not the value itself.
const offices = [
  { label: 'Lausanne', value: 'lausanne' },
  { label: 'Geneva', value: 'geneve' },
  { label: 'Neuchâtel', value: 'neuchatel' },
  { label: 'Zurich', value: 'zurich' },
  { label: 'Bern (opening 2027)', value: 'bern' },
];

const meta = {
  title: 'Components/Select',
  component: Select,
  tags: ['autodocs'],
  parameters: { docs: { story: { inline: false, iframeHeight: 320 } } },
  // Selects sit on panels in real screens, so they are shown in a Panel.
  decorators: [
    (Story) => (
      <Panel className="hx:max-w-xs hx:p-5">
        <Story />
      </Panel>
    ),
  ],
} satisfies Meta<typeof Select>;

export default meta;
type Story = StoryObj<typeof meta>;

/** A Label above, linked with `htmlFor`; the placeholder is never the only label. */
function Field({
  label,
  required,
  children,
}: {
  label: string;
  required?: boolean;
  children: (id: string) => ReactNode;
}) {
  const id = useId();
  return (
    <div className="hx:flex hx:flex-col hx:gap-1.5">
      <Label htmlFor={id} required={required}>
        {label}
      </Label>
      {children(id)}
    </div>
  );
}

function RoleSelect({ id, ...props }: SelectTriggerProps & { id: string }) {
  return (
    <Select items={roles}>
      <SelectTrigger id={id} {...props}>
        <SelectValue placeholder="Choose a role" />
      </SelectTrigger>
      <SelectContent>
        {roles.map((role) => (
          <SelectItem key={role.value} value={role.value}>
            {role.label}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}

export const Default: Story = {
  render: () => <Field label="Role">{(id) => <RoleSelect id={id} />}</Field>,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const body = within(canvasElement.ownerDocument.body);
    const trigger = canvas.getByRole('combobox', { name: 'Role' });
    trigger.focus();
    await userEvent.keyboard('{ArrowDown}');
    await body.findByRole('listbox');
    await userEvent.click(body.getByRole('option', { name: 'Accountant' }));
    await waitFor(() => expect(trigger).toHaveTextContent('Accountant'));
  },
};

export const Ghost: Story = {
  render: () => <Field label="Role">{(id) => <RoleSelect id={id} size="sm" variant="ghost" />}</Field>,
  play: async ({ canvasElement }) => {
    const trigger = within(canvasElement).getByRole('combobox', { name: 'Role' });
    await expect(trigger).toHaveAttribute('data-variant', 'ghost');
  },
};

/** `size`: sm 32 / md 40 / lg 48, like `Input`. */
export const Sizes: Story = {
  render: () => (
    <div className="hx:flex hx:flex-col hx:gap-4">
      <Field label="Small">{(id) => <RoleSelect id={id} size="sm" />}</Field>
      <Field label="Medium">{(id) => <RoleSelect id={id} />}</Field>
      <Field label="Large">{(id) => <RoleSelect id={id} size="lg" />}</Field>
    </div>
  ),
};

export const Grouped: Story = {
  render: () => (
    <Field label="Office">
      {(id) => (
        <Select items={offices} defaultValue="lausanne">
          <SelectTrigger id={id}>
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectGroup>
              <SelectGroupLabel>Romandie</SelectGroupLabel>
              <SelectItem value="lausanne">Lausanne</SelectItem>
              <SelectItem value="geneve">Geneva</SelectItem>
              <SelectItem value="neuchatel">Neuchâtel</SelectItem>
            </SelectGroup>
            <SelectSeparator />
            <SelectGroup>
              <SelectGroupLabel>German-speaking</SelectGroupLabel>
              <SelectItem value="zurich">Zurich</SelectItem>
              <SelectItem value="bern" disabled>
                Bern (opening 2027)
              </SelectItem>
            </SelectGroup>
          </SelectContent>
        </Select>
      )}
    </Field>
  ),
};

/** `mobile="sheet"`: below 768px the list slides up from the bottom of the screen. Narrow the window to see it. */
export const MobileSheet: Story = {
  render: () => (
    <Field label="Role">
      {(id) => (
        <Select items={roles}>
          <SelectTrigger id={id}>
            <SelectValue placeholder="Choose a role" />
          </SelectTrigger>
          <SelectContent mobile="sheet" sheetTitle="Role">
            {roles.map((role) => (
              <SelectItem key={role.value} value={role.value}>
                {role.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      )}
    </Field>
  ),
};

export const Invalid: Story = {
  render: () => (
    <Field label="Role" required>
      {(id) => <RoleSelect id={id} aria-invalid />}
    </Field>
  ),
};

export const Disabled: Story = {
  render: () => (
    <Field label="Role">
      {(id) => (
        <Select disabled>
          <SelectTrigger id={id}>
            <SelectValue placeholder="Unavailable" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="x">—</SelectItem>
          </SelectContent>
        </Select>
      )}
    </Field>
  ),
};
