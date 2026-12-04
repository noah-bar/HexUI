import type { Meta, StoryObj } from '@storybook/react-vite';
import { MoreHorizontal } from 'lucide-react';
import { Badge } from '../badge/Badge';
import { Button } from '../button/Button';
import { Card, CardAction, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from './Card';

const meta = {
  title: 'Components/Card',
  component: Card,
  tags: ['autodocs'],
} satisfies Meta<typeof Card>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: () => (
    <Card className="hx:max-w-md">
      <CardHeader>
        <CardTitle>Muller SA</CardTitle>
        <CardDescription>Customer since 2019, Lausanne.</CardDescription>
        <CardAction>
          <Button variant="ghost" size="sm" iconOnly startIcon={<MoreHorizontal />}>
            Customer actions
          </Button>
        </CardAction>
      </CardHeader>
      <CardContent className="hx:flex hx:items-baseline hx:justify-between">
        <span className="hx:text-fg-muted">Open balance</span>
        <span className="hx:type-data hx:font-semibold">CHF 12'450.50</span>
      </CardContent>
      <CardFooter className="hx:justify-between">
        <Badge variant="warning">1 overdue</Badge>
        <Button variant="outline" size="sm">
          Send a reminder
        </Button>
      </CardFooter>
    </Card>
  ),
};

/** Without action nor footer: a titled block of content. */
export const Simple: Story = {
  render: () => (
    <Card className="hx:max-w-md">
      <CardHeader>
        <CardTitle>Payment terms</CardTitle>
      </CardHeader>
      <CardContent className="hx:text-fg-secondary">
        30 days net. A reminder is sent 5 days after the due date.
      </CardContent>
    </Card>
  ),
};
