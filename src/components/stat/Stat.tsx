import type { ComponentProps, ReactNode } from 'react';
import { cn } from '../../lib/cn';
import { Panel } from '../panel/Panel';

export type StatProps = Omit<ComponentProps<'div'>, 'children'> & {
  label: ReactNode;
  value: ReactNode;
  /** A line under the value, such as a comparison with the previous period. */
  description?: ReactNode;
  icon?: ReactNode;
};

/** A key figure on a `Panel`: the value in IBM Plex Mono, at the h2 size. */
export function Stat({ label, value, description, icon, className, ...props }: StatProps) {
  return (
    <Panel className={cn('hx:flex hx:flex-col hx:gap-1 hx:p-4', className)} {...props}>
      <div className="hx:flex hx:items-center hx:justify-between hx:gap-2 hx:text-14 hx:text-fg-muted hx:[&_svg]:size-4 hx:[&_svg]:shrink-0">
        <span className="hx:min-w-0 hx:truncate">{label}</span>
        {icon}
      </div>
      <div className="hx:type-data hx:text-h2 hx:font-medium hx:tracking-tight hx:text-fg">{value}</div>
      {description && <div className="hx:text-12 hx:text-fg-muted">{description}</div>}
    </Panel>
  );
}
