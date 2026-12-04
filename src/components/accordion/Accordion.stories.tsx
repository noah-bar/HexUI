import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, userEvent, within } from 'storybook/test';
import { Panel } from '../panel/Panel';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from './Accordion';

const meta = {
  title: 'Components/Accordion',
  component: Accordion,
  tags: ['autodocs'],
  decorators: [
    (Story) => (
      <Panel className="hx:max-w-xl hx:px-4 hx:py-2">
        <Story />
      </Panel>
    ),
  ],
} satisfies Meta<typeof Accordion>;

export default meta;
type Story = StoryObj<typeof meta>;

const sections = [
  {
    value: 'terms',
    title: 'Payment terms',
    body: 'Invoices are due 30 days after their date. A reminder is sent 5 days after the due date.',
  },
  {
    value: 'qr',
    title: 'QR-bill',
    body: 'Each invoice carries a Swiss QR-bill with the IBAN and a QR reference, read by every banking app.',
  },
  {
    value: 'vat',
    title: 'VAT',
    body: 'The standard rate of 8.1% applies unless a line sets the reduced rate of 2.6%.',
  },
];

export const Default: Story = {
  render: () => (
    <Accordion defaultValue={['terms']}>
      {sections.map((section) => (
        <AccordionItem key={section.value} value={section.value}>
          <AccordionTrigger>{section.title}</AccordionTrigger>
          <AccordionContent>{section.body}</AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  ),
};

/** `multiple`: several sections stay open. */
export const Multiple: Story = {
  render: () => (
    <Accordion multiple defaultValue={['terms', 'vat']}>
      {sections.map((section) => (
        <AccordionItem key={section.value} value={section.value}>
          <AccordionTrigger>{section.title}</AccordionTrigger>
          <AccordionContent>{section.body}</AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  ),
};

export const OneAtATime: Story = {
  tags: ['!autodocs'],
  render: Default.render,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const terms = canvas.getByRole('button', { name: 'Payment terms' });
    const qr = canvas.getByRole('button', { name: 'QR-bill' });
    await userEvent.click(qr);
    await expect(qr).toHaveAttribute('aria-expanded', 'true');
    await expect(terms).toHaveAttribute('aria-expanded', 'false');
  },
};
