import type { ComponentProps } from 'react';
import { cn } from '../../lib/cn';
import { formRowPlacement, type FormRowPlacement } from '../../lib/formRowPlacement';
import { FieldRow } from '../field/Field';
import { Panel } from '../panel/Panel';

export type FormContentProps = Omit<ComponentProps<'div'>, 'className' | 'style'>;

/** The panel containing a form's rows and sections. Place it inside the application's form. */
export function FormContent(props: FormContentProps) {
  return <Panel {...props} className="hx:flex hx:flex-col hx:gap-6 hx:p-6" />;
}

export type FormRowProps = ComponentProps<'div'>;

/** A three-column row that stacks below 32rem of available width. Direct children span the full row. */
export function FormRow({ className, ...props }: FormRowProps) {
  return (
    <FieldRow
      {...props}
      columns={3}
      className={cn(
        'hx:[--hx-form-row-column:initial] hx:[&>*]:min-w-0',
        'hx:@lg:[&>*]:[grid-column:var(--hx-form-row-column,1_/_-1)]',
        className,
      )}
    />
  );
}

export type FormRowItemProps = ComponentProps<'div'> & FormRowPlacement;

/** Positions a custom control or group in a FormRow. Place items in reading order. */
export function FormRowItem({ span, start, style, ...props }: FormRowItemProps) {
  return <div {...props} style={{ ...style, ...formRowPlacement({ span, start }) }} />;
}
