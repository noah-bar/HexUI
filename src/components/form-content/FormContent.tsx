import type { ComponentProps } from 'react';
import { cn } from '../../lib/cn';
import {
  FormRowColumnsContext,
  useFormRowPlacement,
  type FormRowColumns,
  type FormRowPlacement,
} from '../../lib/formRowPlacement';
import { FieldRow } from '../field/Field';
import { Panel } from '../panel/Panel';

export type FormContentProps = Omit<ComponentProps<'div'>, 'className' | 'style'>;

/** The panel containing a form's rows and sections. Place it inside the application's form. */
export function FormContent(props: FormContentProps) {
  return <Panel {...props} className="hx:flex hx:flex-col hx:gap-6 hx:p-4 hx:md:p-6" />;
}

export type FormRowProps = ComponentProps<'div'> & {
  /** Number of equal columns at 32rem of row width and above. Defaults to three. */
  columns?: FormRowColumns;
};

/** Direct children span the full row by default. Fields and groups stack on narrow rows. */
export function FormRow({ columns = 3, className, ...props }: FormRowProps) {
  return (
    <FormRowColumnsContext value={columns}>
      <FieldRow
        {...props}
        columns={columns}
        className={cn(
          'hx:[--hx-form-row-column:initial] hx:[&>*]:min-w-0',
          'hx:@lg:[&>*]:[grid-column:var(--hx-form-row-column,1_/_-1)]',
          className,
        )}
      />
    </FormRowColumnsContext>
  );
}

export type FormRowItemProps = ComponentProps<'div'> & FormRowPlacement;

/** Positions a custom control or group in a FormRow. Place items in reading order. */
export function FormRowItem({ span, start, style, ...props }: FormRowItemProps) {
  const placement = useFormRowPlacement({ span, start });
  return <div {...props} style={{ ...style, ...placement }} />;
}
