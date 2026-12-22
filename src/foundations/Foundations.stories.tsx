import type { Meta, StoryObj } from '@storybook/react-vite';
import type { ReactNode } from 'react';
import { formatAmount, formatDate, formatIban, formatPhone } from '../lib/swiss';
import { contrast } from './contrast';

const meta = {
  title: 'Foundations',
  parameters: { layout: 'fullscreen' },
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

function Section({ title, children, note }: { title: string; children: ReactNode; note?: ReactNode }) {
  return (
    <section className="hx:flex hx:flex-col hx:gap-4">
      <h2 className="hx:text-h3 hx:text-fg">{title}</h2>
      {note && <p className="hx:max-w-2xl hx:text-small hx:text-fg-muted">{note}</p>}
      {children}
    </section>
  );
}

function Ratio({ fg, bg }: { fg: string; bg: string }) {
  const ratio = contrast(fg, bg);
  return (
    <span className="hx:type-data hx:text-12">
      {ratio.toFixed(2)}:1 {ratio >= 4.5 ? 'AA' : ratio >= 3 ? 'AA large / UI' : '—'}
    </span>
  );
}

const neutrals: [string, string][] = [
  ['0', '#FFFFFF'],
  ['50', '#F3F5F8'],
  ['100', '#E5E9EF'],
  ['200', '#D3D9E1'],
  ['300', '#C3CAD4'],
  ['400', '#8A95A3'],
  ['500', '#6F7886'],
  ['600', '#515A68'],
  ['700', '#3B4250'],
  ['800', '#1A2431'],
  ['900', '#10161F'],
];

const flames: [string, string][] = [
  ['50', '#FDF1EC'],
  ['100', '#FBE0D4'],
  ['200', '#F8C2A8'],
  ['300', '#FFAB88'],
  ['400', '#FF8A5C'],
  ['500', '#D4440B'],
  ['600', '#C4400C'],
  ['700', '#B23C10'],
  ['800', '#923212'],
  ['900', '#742A12'],
  ['950', '#401307'],
];

/** Swatch on top, its name below on the page: no caption has to fight a mid-tone for contrast. */
function Scale({ name, colors }: { name: string; colors: [string, string][] }) {
  return (
    <div className="hx:grid hx:grid-cols-11 hx:gap-2">
      {colors.map(([step, hex]) => (
        <div key={step} className="hx:flex hx:flex-col hx:gap-1">
          <div className="hx:h-16 hx:rounded-sm hx:shadow-e1" style={{ backgroundColor: hex }} />
          <span className="hx:text-12 hx:font-semibold hx:text-fg">
            {name} {step}
          </span>
          <span className="hx:type-data hx:text-12 hx:text-fg-muted">{hex}</span>
          <span className="hx:text-12 hx:text-fg-muted">
            Ink <Ratio fg="#18181B" bg={hex} />
          </span>
        </div>
      ))}
    </div>
  );
}

export const Colors: Story = {
  parameters: {
    // Light text on Flame is the Hex-Tech site's choice (the user's): 4.34:1, just under AA. Only that swatch is exempt.
    a11y: { context: { exclude: ['[data-swatch="Flame"]'] } },
  },
  render: () => (
    <div className="hx:flex hx:flex-col hx:gap-12">
      <Section
        title="Base colors"
        note="Proportions: Paper ~55%, Ink ~30%, Graphite ~10%, Flame ~5% only. Text on Flame is light, as on the Hex-Tech site."
      >
        <div className="hx:flex hx:h-40 hx:overflow-hidden hx:rounded-md hx:shadow-e1">
          {(
            [
              ['Paper', '#F3F5F8', '#18181B', 55],
              ['Ink', '#18181B', '#FAFAFA', 20],
              ['Ink blue', '#1B2B42', '#FAFAFA', 10],
              ['Graphite', '#3B4250', '#FAFAFA', 10],
              ['Flame', '#D4440B', '#FAFAFA', 5],
            ] as const
          ).map(([name, bg, fg, share]) => (
            <div
              key={name}
              data-swatch={name}
              className="hx:flex hx:min-w-24 hx:flex-col hx:justify-end hx:gap-0.5 hx:p-3"
              style={{ backgroundColor: bg, color: fg, flexGrow: share }}
            >
              <span className="hx:text-14 hx:font-semibold">{name}</span>
              <span className="hx:type-data hx:text-12">{bg}</span>
              <span className="hx:type-data hx:text-12">{share}%</span>
            </div>
          ))}
        </div>
      </Section>
      <Section title="Cool neutrals">
        <Scale name="Neutral" colors={neutrals} />
      </Section>
      <Section
        title="Flame"
        note="Never Flame 500 text on a light background: links use Flame 700 (800 on hover), and Flame 400 in dark."
      >
        <Scale name="Flame" colors={flames} />
        <p className="hx:text-body">
          A{' '}
          <a href="#links" className="hx:text-link hx:underline hx:underline-offset-2 hx:hover:text-link-hover">
            link in running text
          </a>{' '}
          — <Ratio fg="#B23C10" bg="#F3F5F8" /> on Paper.
        </p>
      </Section>
      <Section
        title="Statuses"
        note="Chosen never to be mistaken for the orange. A status always reads through a color and a label."
      >
        <div className="hx:grid hx:grid-cols-4 hx:gap-4">
          {(
            [
              ['Success', 'success', '#DCFCE7', '#166534'],
              ['Warning', 'warning', '#FFF9DB', '#6B5300'],
              ['Error', 'error', '#FEE2E2', '#991B1B'],
              ['Info', 'info', '#DBEAFE', '#1E40AF'],
            ] as const
          ).map(([label, key, bg, text]) => (
            <div
              key={key}
              className={`hx:flex hx:flex-col hx:gap-1 hx:rounded-md hx:p-4 hx:bg-${key}-bg hx:text-${key}-text`}
            >
              <span className="hx:text-14 hx:font-semibold">{label}</span>
              <span className="hx:type-data hx:text-12">
                {bg} / {text}
              </span>
              <span className="hx:hidden hx:dark:inline hx:type-data hx:text-12">dark theme</span>
              <span className="hx:dark:hidden">
                <Ratio fg={text} bg={bg} />
              </span>
            </div>
          ))}
        </div>
        {/* Static class list so Tailwind generates the status utilities used above. */}
        <span className="hx:hidden hx:bg-success-bg hx:bg-warning-bg hx:bg-error-bg hx:bg-info-bg hx:text-success-text hx:text-warning-text hx:text-error-text hx:text-info-text" />
      </Section>
    </div>
  ),
};

const typeScale = [
  ['display', '56 / 64 · 600 · −3.5 %', 'hx:text-display'],
  ['h1', '40 / 48 · 600 · −3 %', 'hx:text-h1'],
  ['h2', '28 / 36 · 600 · −2 %', 'hx:text-h2'],
  ['h3', '20 / 28 · 600 · −1 %', 'hx:text-h3'],
  ['body-lg', '17 / 28 · 400', 'hx:text-body-lg'],
  ['body', '15 / 24 · 400', 'hx:text-body'],
  ['small', '13 / 20 · 400', 'hx:text-small'],
  ['label', '12 / 16 · 500 · uppercase · +6 %', 'hx:type-label'],
] as const;

export const Typography: Story = {
  render: () => (
    <div className="hx:flex hx:flex-col hx:gap-12">
      <Section
        title="Scale"
        note="Public Sans for the interface. Utilities: hx:text-h1… and hx:type-label (which also uppercases)."
      >
        <div className="hx:flex hx:flex-col hx:divide-y hx:divide-border">
          {typeScale.map(([token, spec, className]) => (
            <div key={token} className="hx:grid hx:grid-cols-[8rem_16rem_1fr] hx:items-baseline hx:gap-6 hx:py-4">
              <code className="hx:type-data hx:text-13 hx:text-fg-muted">{token}</code>
              <span className="hx:type-data hx:text-12 hx:text-fg-muted">{spec}</span>
              <span className={`${className} hx:text-fg`}>Serious tools.</span>
            </div>
          ))}
        </div>
      </Section>
      <Section
        title="Data: IBM Plex Mono"
        note="Amounts, references, dates, IBAN, codes. Tabular figures (hx:type-data): columns line up."
      >
        <div className="hx:w-fit hx:rounded-md hx:bg-surface hx:p-4 hx:shadow-e1">
          {[
            ['F-2026-1042', '01.12.2026', "CHF 12'450.00"],
            ['F-2026-1043', '03.12.2026', 'CHF 980.50'],
            ['F-2026-1044', '11.12.2026', "CHF 1'111.10"],
          ].map((cells) => (
            <div
              key={cells[0]}
              className="hx:grid hx:grid-cols-[9rem_7rem_9rem] hx:gap-4 hx:py-1 hx:type-data hx:text-14 hx:text-fg"
            >
              <span>{cells[0]}</span>
              <span>{cells[1]}</span>
              <span className="hx:text-end">{cells[2]}</span>
            </div>
          ))}
          <div className="hx:mt-2 hx:type-data hx:text-14 hx:text-fg">CH93 0076 2011 6238 5295 7</div>
        </div>
      </Section>
    </div>
  ),
};

export const ShapesAndElevation: Story = {
  name: 'Shapes and elevation',
  render: () => (
    <div className="hx:flex hx:flex-col hx:gap-12">
      <Section
        title="Radii"
        note="Tight corners. No circles: the hexagon replaces them. The pill is for switches only."
      >
        <div className="hx:flex hx:flex-wrap hx:items-end hx:gap-6">
          {(
            [
              ['none', '0', 'hx:rounded-none', 'Tables, sheets, bars on a screen edge'],
              ['xs', '2px', 'hx:rounded-xs', 'Badges, checkboxes, kbd'],
              ['button', '3px', 'hx:rounded-button', 'Buttons'],
              ['sm', '4px', 'hx:rounded-sm', 'Fields'],
              ['md', '6px', 'hx:rounded-md', 'Cards, dialogs, menus'],
              ['lg', '8px', 'hx:rounded-lg', 'Not used yet'],
            ] as const
          ).map(([name, value, className, use]) => (
            <div key={name} className="hx:flex hx:w-32 hx:flex-col hx:gap-2">
              <div className={`hx:h-20 hx:border hx:border-border-strong hx:bg-surface ${className}`} />
              <span className="hx:text-13 hx:font-medium hx:text-fg">
                {name} <span className="hx:type-data hx:text-fg-muted">{value}</span>
              </span>
              <span className="hx:text-12 hx:text-fg-muted">{use}</span>
            </div>
          ))}
          <div className="hx:flex hx:w-32 hx:flex-col hx:gap-2">
            <div className="hx:flex hx:h-20 hx:items-center hx:justify-center">
              <div className="hx:w-24 hx:shape-hex hx:aspect-hex hx:bg-fg" />
            </div>
            <span className="hx:text-13 hx:font-medium hx:text-fg">hex</span>
            <span className="hx:text-12 hx:text-fg-muted">Avatars, dots, radios</span>
          </div>
          <div className="hx:flex hx:w-32 hx:flex-col hx:gap-2">
            <div className="hx:flex hx:h-20 hx:items-center">
              <div className="hx:h-6 hx:w-11 hx:rounded-pill hx:bg-primary" />
            </div>
            <span className="hx:text-13 hx:font-medium hx:text-fg">
              pill <span className="hx:type-data hx:text-fg-muted">999px</span>
            </span>
            <span className="hx:text-12 hx:text-fg-muted">Switches only</span>
          </div>
        </div>
      </Section>
      <Section title="Elevation" note="Panels sit flat with a hairline; menus and dialogs float on cool shadows (ink-blue, never black).">
        <div className="hx:flex hx:flex-wrap hx:gap-8">
          {(
            [
              ['e1', 'Panels: a hairline, no shadow', 'hx:shadow-e1 hx:rounded-md'],
              ['e2', 'Menus', 'hx:shadow-e2 hx:rounded-md'],
              ['e3', 'Dialogs, sheets', 'hx:shadow-e3 hx:rounded-md'],
            ] as const
          ).map(([name, use, className]) => (
            <div
              key={name}
              className={`hx:flex hx:h-32 hx:w-48 hx:flex-col hx:justify-end hx:bg-surface hx:p-4 ${className}`}
            >
              <span className="hx:text-14 hx:font-semibold hx:text-fg">{name}</span>
              <span className="hx:text-12 hx:text-fg-muted">{use}</span>
            </div>
          ))}
        </div>
      </Section>
      <Section title="Spacing" note="4px base. Steps in use: 4, 8, 12, 16, 24, 32, 48, 64 (hx:gap-1 … hx:gap-16).">
        <div className="hx:flex hx:flex-col hx:gap-2">
          {[
            [4, 'hx:w-1'],
            [8, 'hx:w-2'],
            [12, 'hx:w-3'],
            [16, 'hx:w-4'],
            [24, 'hx:w-6'],
            [32, 'hx:w-8'],
            [48, 'hx:w-12'],
            [64, 'hx:w-16'],
          ].map(([px, className]) => (
            <div key={px} className="hx:flex hx:items-center hx:gap-4">
              <span className="hx:w-10 hx:text-end hx:type-data hx:text-12 hx:text-fg-muted">{px}</span>
              <div className={`hx:h-4 hx:bg-primary ${className}`} />
            </div>
          ))}
        </div>
      </Section>
    </div>
  ),
};

/** Swiss data, built in: always in Geist Mono (`hx:type-data`), formatted by `src/lib/swiss.ts`. */
export const SwissFormats: Story = {
  render: () => (
    <dl className="hx:grid hx:w-fit hx:grid-cols-[10rem_1fr] hx:gap-x-8 hx:gap-y-3 hx:text-14">
      {[
        ['Amount', formatAmount(12450)],
        ['Difference', formatAmount(-80.5)],
        ['Date', formatDate(new Date(2026, 11, 1))],
        ['IBAN', formatIban('CH9300762011623852957')],
        ['Phone', formatPhone('0791234567', { withPrefix: true })],
        ['Postal code / locality', '1003 Lausanne'],
      ].map(([label, value]) => (
        <div key={label} className="hx:contents">
          <dt className="hx:text-fg-muted">{label}</dt>
          <dd className="hx:type-data hx:text-fg">{value}</dd>
        </div>
      ))}
    </dl>
  ),
};
