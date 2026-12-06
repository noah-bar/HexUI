import { Field as BaseField } from '@base-ui/react/field';
import { Children, type ComponentProps, type CSSProperties, type ReactNode } from 'react';
import { cn, mergeClassName } from '../../lib/cn';
import { useFormRowPlacement, type FormRowPlacement } from '../../lib/formRowPlacement';
import { Label } from '../label/Label';

/**
 * A control with its label, help text and error, linked for screen readers. The control inside (`Input`, `Select`,
 * `Checkbox`…) picks up the field's `invalid` and `disabled` states.
 */
export function Field({ className, ...props }: ComponentProps<typeof BaseField.Root>) {
  return <BaseField.Root className={mergeClassName('hx:flex hx:flex-col hx:gap-1.5', className)} {...props} />;
}

export type FieldLabelProps = ComponentProps<typeof BaseField.Label> & {
  /** Adds a red asterisk, like `Label`. Also set `required` on the control. */
  required?: boolean;
};

/** The `Label` component, linked to the field's control. */
export function FieldLabel({ required, className, ...props }: FieldLabelProps) {
  return (
    <BaseField.Label
      className={mergeClassName('hx:self-start hx:data-disabled:text-fg-disabled', className)}
      render={<Label required={required} />}
      {...props}
    />
  );
}

/** Help text under the control: 13px, muted. */
export function FieldDescription({ className, ...props }: ComponentProps<typeof BaseField.Description>) {
  return (
    <BaseField.Description
      className={mergeClassName('hx:text-13 hx:text-fg-muted hx:data-disabled:text-fg-disabled', className)}
      {...props}
    />
  );
}

/** Error under the control, in red. Shown when the field is invalid (or always, with `match`). */
export function FieldError({ className, ...props }: ComponentProps<typeof BaseField.Error>) {
  return <BaseField.Error className={mergeClassName('hx:text-13 hx:text-error-text', className)} {...props} />;
}

export type FormFieldProps = FormRowPlacement & {
  label: ReactNode;
  error?: string;
  children: ReactNode;
};

/** A labeled control with an optional validation message supplied by the application. */
export function FormField({ label, error, children, span, start }: FormFieldProps) {
  const placement = useFormRowPlacement({ span, start });
  return (
    <Field invalid={Boolean(error)} style={placement}>
      <FieldLabel>{label}</FieldLabel>
      {children}
      {error && <FieldError match>{error}</FieldError>}
    </Field>
  );
}

/** One option of a group (a checkbox or a radio with its label) inside a field. */
export function FieldItem({ className, ...props }: ComponentProps<typeof BaseField.Item>) {
  return <BaseField.Item className={mergeClassName('hx:flex hx:items-center hx:gap-2', className)} {...props} />;
}

const stackBelowClassNames = {
  sm: 'hx:@sm:grid-cols-(--hx-field-cols)',
  md: 'hx:@md:grid-cols-(--hx-field-cols)',
  lg: 'hx:@lg:grid-cols-(--hx-field-cols)',
  xl: 'hx:@xl:grid-cols-(--hx-field-cols)',
} as const;

export type FieldRowProps = ComponentProps<'div'> & {
  /** A column count (`3`) or a CSS grid template (`"1fr 3fr"`). Defaults to one column per field. */
  columns?: number | string;
  /** Row width under which fields stack: `sm` 24rem · `md` 28rem · `lg` 32rem · `xl` 36rem. Measured on the row (container query). */
  stackBelow?: keyof typeof stackBelowClassNames;
};

/** Fields side by side (postal code and city, first and last name), stacked when the row gets narrow. */
export function FieldRow({ columns, stackBelow = 'lg', className, style, children, ...props }: FieldRowProps) {
  const count = Children.toArray(children).length;
  const template = typeof columns === 'string' ? columns : `repeat(${columns ?? Math.max(count, 1)}, minmax(0, 1fr))`;

  return (
    <div className="hx:@container">
      <div
        className={cn(
          // items-start keeps labels and controls aligned when only one field shows a help text or an error.
          'hx:grid hx:grid-cols-1 hx:items-start hx:gap-x-4 hx:gap-y-5',
          stackBelowClassNames[stackBelow],
          className,
        )}
        style={{ '--hx-field-cols': template, ...style } as CSSProperties}
        {...props}
      >
        {children}
      </div>
    </div>
  );
}
