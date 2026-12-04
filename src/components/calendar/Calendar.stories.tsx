import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState, type ComponentType } from 'react';
import { expect, userEvent, within } from 'storybook/test';
import { formatShortDate, type DateRange } from '../../lib/date';
import { Panel } from '../panel/Panel';
import { Calendar, type CalendarSingleProps } from './Calendar';

// Storybook's args cannot follow the single / range union: the controls show the single-date props.
const meta = {
  title: 'Components/Calendar',
  component: Calendar as ComponentType<CalendarSingleProps>,
  tags: ['autodocs'],
  decorators: [
    (Story) => (
      <Panel className="hx:w-fit hx:p-4">
        <Story />
      </Panel>
    ),
  ],
} satisfies Meta<CalendarSingleProps>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: { defaultValue: '2026-12-04' },
};

/** Month and weekday names follow `locale`; weeks start on Monday. */
export const French: Story = {
  args: {
    defaultValue: '2026-12-04',
    locale: 'fr-CH',
    previousMonthLabel: 'Mois précédent',
    nextMonthLabel: 'Mois suivant',
  },
};

/** `min`, `max` and `isDateDisabled`: here, weekends and days before December 2nd. */
export const DisabledDays: Story = {
  args: {
    defaultMonth: '2026-12-01',
    min: '2026-12-02',
    isDateDisabled: (date: string) => [0, 6].includes(new Date(`${date}T00:00:00Z`).getUTCDay()),
  },
};

function RangeCalendar() {
  const [range, setRange] = useState<DateRange>({ start: '2026-12-07', end: '2026-12-18' });
  return (
    <div className="hx:flex hx:flex-col hx:gap-3">
      <Calendar mode="range" numberOfMonths={2} value={range} onValueChange={setRange} />
      <p className="hx:type-data hx:text-13 hx:text-fg-muted">
        {range.start ? formatShortDate(range.start) : '…'} – {range.end ? formatShortDate(range.end) : '…'}
      </p>
    </div>
  );
}

/** `mode="range"`: a first click sets the start, a second the end; the hovered day previews it. */
export const Range: Story = {
  render: () => <RangeCalendar />,
};

export const Keyboard: Story = {
  tags: ['!autodocs'],
  args: { defaultValue: '2026-12-04', locale: 'en-GB' },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole('button', { name: /\b4 December 2026/ }));
    await userEvent.keyboard('{ArrowRight}{ArrowDown}');
    await expect(canvas.getByRole('button', { name: /\b12 December 2026/ })).toHaveFocus();
    await userEvent.keyboard('{PageDown}');
    await expect(canvas.getByRole('button', { name: /\b12 January 2027/ })).toHaveFocus();
    await userEvent.keyboard('{Enter}');
    await expect(canvas.getByRole('gridcell', { selected: true })).toHaveTextContent('12');
  },
};
