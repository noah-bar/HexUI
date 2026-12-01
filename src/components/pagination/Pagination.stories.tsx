import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { useArgs } from 'storybook/preview-api';
import { expect, userEvent, within } from 'storybook/test';
import { formatAmount } from '../../lib/swiss';
import { Panel } from '../panel/Panel';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../table/Table';
import { Pagination } from './Pagination';

const meta = {
  title: 'Components/Pagination',
  component: Pagination,
  tags: ['autodocs'],
  args: { page: 1, totalPages: 12, maxVisible: 7, onPageChange: () => {} },
  argTypes: {
    page: { control: { type: 'number', min: 1 } },
    totalPages: { control: { type: 'number', min: 0 } },
    maxVisible: { control: { type: 'number', min: 5, max: 11, step: 2 } },
  },
  decorators: [
    // `bare` stories bring their own Panel.
    (Story, { parameters }) =>
      parameters.bare ? (
        <Story />
      ) : (
        <Panel className="hx:max-w-xl hx:p-3">
          <Story />
        </Panel>
      ),
  ],
  // The current page lives in the story args, so clicking a page updates the `page` control too.
  render: function Render(args) {
    const [, updateArgs] = useArgs();
    return <Pagination {...args} onPageChange={(page) => updateArgs({ page })} />;
  },
} satisfies Meta<typeof Pagination>;

export default meta;
type Story = StoryObj<typeof meta>;

/** 12 pages: an ellipsis on the right. */
export const Default: Story = {};

/** Current page in the middle: ellipses on both sides. */
export const MiddlePage: Story = {
  args: { page: 7 },
};

/** Last page: the "next" arrow is disabled. */
export const LastPage: Story = {
  args: { page: 12 },
};

/** Few pages: every page is shown, no ellipsis. */
export const FewPages: Story = {
  args: { totalPages: 4 },
};

/** `maxVisible={5}` for narrow spaces: in the middle, only the current page between the ellipses. */
export const FewerVisiblePages: Story = {
  args: { page: 7, maxVisible: 5 },
};

/** More page buttons for wide layouts. */
export const MoreVisiblePages: Story = {
  args: { page: 21, totalPages: 50, maxVisible: 9 },
};

/** Localized labels for the arrows and page numbers (screen readers), here in French. */
export const CustomLabels: Story = {
  args: {
    page: 3,
    previousLabel: 'Page précédente',
    nextLabel: 'Page suivante',
    pageLabel: (page: number) => `Aller à la page ${page}`,
  },
};

/** The arrows and the numbers move the current page; the first page disables "previous". */
export const Navigation: Story = {
  tags: ['!autodocs'],
  render: function NavigationStory(args) {
    const [page, setPage] = useState(1);
    return <Pagination {...args} page={page} onPageChange={setPage} />;
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByRole('button', { name: 'Previous page' })).toBeDisabled();
    await userEvent.click(canvas.getByRole('button', { name: 'Next page' }));
    await expect(canvas.getByRole('button', { name: 'Page 2' })).toHaveAttribute('aria-current', 'page');
    await userEvent.click(canvas.getByRole('button', { name: 'Page 12' }));
    await expect(canvas.getByRole('button', { name: 'Next page' })).toBeDisabled();
  },
};

const PAGE_SIZE = 10;
const TOTAL = 124;

/** Under a table, with the range shown on the left: the usual footer of a business list. */
export const UnderATable: Story = {
  parameters: { bare: true },
  render: function UnderATableStory() {
    const [page, setPage] = useState(1);
    const totalPages = Math.ceil(TOTAL / PAGE_SIZE);
    const first = (page - 1) * PAGE_SIZE + 1;
    const last = Math.min(page * PAGE_SIZE, TOTAL);
    return (
      <Panel className="hx:max-w-3xl hx:p-0">
        <Table density="compact">
          <TableHeader>
            <TableRow>
              <TableHead>No.</TableHead>
              <TableHead>Client</TableHead>
              <TableHead align="right">Amount (CHF)</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {Array.from({ length: last - first + 1 }, (_, i) => first + i).map((n) => (
              <TableRow key={n}>
                <TableCell className="hx:type-data">F-2026-{String(1000 + n)}</TableCell>
                <TableCell className="hx:font-medium">Client {n}</TableCell>
                <TableCell align="right" className="hx:type-data">
                  {formatAmount(((n * 7919) % 20000) + 250.5, { currency: null })}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
        <div className="hx:flex hx:items-center hx:justify-between hx:gap-4 hx:border-t hx:border-border hx:px-4 hx:py-2">
          <span className="hx:text-13 hx:text-fg-muted">
            <span className="hx:type-data">
              {first}–{last}
            </span>{' '}
            of <span className="hx:type-data">{TOTAL}</span> invoices
          </span>
          <Pagination page={page} totalPages={totalPages} onPageChange={setPage} />
        </div>
      </Panel>
    );
  },
};
