import type { Meta, StoryObj } from '@storybook/react-vite';
import { Panel } from './Panel';

const meta = {
  title: 'Components/Panel',
  component: Panel,
  tags: ['autodocs'],
} satisfies Meta<typeof Panel>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: (args) => (
    <Panel {...args} className="hx:max-w-md hx:p-6 hx:text-14">
      A white card with no imposed layout: put whatever you want in it.
    </Panel>
  ),
};

const rows = [
  { name: 'Client portal', owner: 'Web team', amount: "12'450.00", due: '15.10.2026' },
  { name: 'Mobile app', owner: 'Mobile team', amount: "38'900.00", due: '30.11.2026' },
  { name: 'ERP migration', owner: 'Data team', amount: "64'200.00", due: '20.01.2027' },
  { name: 'Billing redesign', owner: 'Finance team', amount: "8'750.00", due: '01.09.2026' },
];

/** `hx:p-0`: the table runs edge to edge, and the corners still clip it. Amounts and dates in Geist Mono. */
export const Table: Story = {
  render: (args) => (
    <Panel {...args} className="hx:max-w-2xl hx:p-0">
      <table className="hx:w-full hx:border-collapse hx:text-start hx:text-14">
        <thead className="hx:border-b hx:border-border-strong">
          <tr>
            {['Project', 'Owner', 'Amount (CHF)', 'Due date'].map((h, i) => (
              <th
                key={h}
                className={`hx:px-4 hx:py-2.5 hx:type-label hx:font-medium hx:text-fg-muted ${i === 2 ? 'hx:text-end' : 'hx:text-start'}`}
              >
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr
              key={row.name}
              className="hx:border-t hx:border-border hx:first:border-t-0 hx:transition-colors hx:hover:bg-surface-hover"
            >
              <td className="hx:px-4 hx:py-3 hx:font-medium">{row.name}</td>
              <td className="hx:px-4 hx:py-3 hx:text-fg-secondary">{row.owner}</td>
              <td className="hx:px-4 hx:py-3 hx:text-end hx:type-data">{row.amount}</td>
              <td className="hx:px-4 hx:py-3 hx:type-data">{row.due}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </Panel>
  ),
};

/** `render` changes the element while keeping the styles, here a semantic `<aside>`. */
export const AsAside: Story = {
  render: (args) => (
    <Panel {...args} render={<aside aria-label="Navigation" />} className="hx:w-56 hx:p-2">
      <nav className="hx:flex hx:flex-col hx:gap-0.5 hx:text-14">
        {['Dashboard', 'Projects', 'Clients', 'Billing', 'Settings'].map((item, i) => (
          <a
            key={item}
            href="#"
            aria-current={i === 0 ? 'page' : undefined}
            className="hx:rounded-sm hx:px-3 hx:py-2 hx:text-fg-secondary hx:no-underline hx:hover:bg-surface-hover hx:hover:text-fg hx:focus-ring hx:aria-[current=page]:bg-surface-selected hx:aria-[current=page]:font-semibold hx:aria-[current=page]:text-fg"
          >
            {item}
          </a>
        ))}
      </nav>
    </Panel>
  ),
};
