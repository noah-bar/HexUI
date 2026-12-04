import { Children, createContext, isValidElement, useContext, type ComponentProps, type ReactNode } from 'react';
import { cn } from '../../lib/cn';
import { CheckIcon, XIcon } from '../../lib/icons';

export type StepStatus = 'complete' | 'current' | 'upcoming' | 'error';
type StepValue = string | number;

type StepperContextValue = {
  orientation: 'horizontal' | 'vertical';
  onValueChange?: (value: StepValue) => void;
};

const StepperContext = createContext<StepperContextValue>({ orientation: 'horizontal' });
const StepContext = createContext<{ index: number; status: StepStatus; last: boolean }>({
  index: 0,
  status: 'upcoming',
  last: true,
});

export type StepperProps = Omit<ComponentProps<'ol'>, 'onChange'> & {
  value: StepValue;
  onValueChange?: (value: StepValue) => void;
  orientation?: 'horizontal' | 'vertical';
  complete?: boolean;
};

export function Stepper({
  value,
  onValueChange,
  orientation = 'horizontal',
  complete = false,
  className,
  children,
  ...props
}: StepperProps) {
  const items = Children.toArray(children).filter(isValidElement<StepperItemProps>);
  const currentIndex = items.findIndex((item) => item.props.value === value);

  return (
    <StepperContext value={{ orientation, onValueChange }}>
      <div className={cn(orientation === 'horizontal' && 'hx:@container', 'hx:w-full')}>
        <ol
          data-orientation={orientation}
          className={cn(
            'hx:m-0 hx:flex hx:list-none hx:p-0 hx:text-14',
            orientation === 'horizontal' ? 'hx:items-start hx:gap-2' : 'hx:flex-col',
            className,
          )}
          {...props}
        >
          {items.map((item, index) => {
            const status: StepStatus =
              item.props.status ??
              (complete || index < currentIndex ? 'complete' : index === currentIndex ? 'current' : 'upcoming');
            return (
              <StepContext key={item.key ?? index} value={{ index, status, last: index === items.length - 1 }}>
                {item}
              </StepContext>
            );
          })}
        </ol>
      </div>
    </StepperContext>
  );
}

export type StepperItemProps = Omit<ComponentProps<'li'>, 'title'> & {
  value: StepValue;
  title: ReactNode;
  description?: ReactNode;
  status?: StepStatus;
  disabled?: boolean;
  icon?: ReactNode;
};

// A flat-topped hexagon (like the logo) in a 24×24 box: 24 wide, 20.8 high.
const HEXAGON = 'M23.25 12 17.63 21.74H6.37L0.75 12 6.37 2.26H17.63Z';

const shapeClassNames: Record<StepStatus, string> = {
  complete: 'hx:fill-accent hx:stroke-accent',
  current: 'hx:fill-surface hx:stroke-accent hx:[stroke-width:2]',
  upcoming: 'hx:fill-surface hx:stroke-border-strong',
  error: 'hx:fill-danger hx:stroke-danger',
};

const markClassNames: Record<StepStatus, string> = {
  complete: 'hx:text-primary-fg',
  current: 'hx:text-fg hx:font-semibold',
  upcoming: 'hx:text-fg-muted',
  error: 'hx:text-danger-fg',
};

export function StepperItem({
  value,
  title,
  description,
  status: statusProp,
  disabled = false,
  icon,
  className,
  ...props
}: StepperItemProps) {
  const { orientation, onValueChange } = useContext(StepperContext);
  const step = useContext(StepContext);
  const { index, last } = step;
  const status = statusProp ?? step.status;
  const horizontal = orientation === 'horizontal';
  const interactive = !!onValueChange && !disabled && status !== 'current';

  // A hexagon, never a circle: Flame once done, outlined in Flame for the current step.
  const indicator = (
    <span className="hx:relative hx:z-[1] hx:flex hx:size-6 hx:shrink-0 hx:items-center hx:justify-center">
      <svg viewBox="0 0 24 24" aria-hidden="true" className="hx:absolute hx:inset-0 hx:size-6 hx:overflow-visible">
        <path
          d={HEXAGON}
          strokeLinejoin="round"
          className={cn('hx:transition-[fill,stroke] hx:duration-200', shapeClassNames[status])}
        />
      </svg>
      <span
        className={cn(
          'hx:relative hx:flex hx:items-center hx:justify-center hx:type-data hx:text-12 hx:transition-colors hx:duration-200',
          'hx:[&_svg]:size-3.5 hx:[&_svg]:[stroke-width:2.5]',
          markClassNames[status],
        )}
      >
        {status === 'complete' ? (
          // The check's path sits half a unit above its box's center: nudged down to sit in the middle of the hexagon.
          <CheckIcon className="hx:translate-y-[0.75px]" />
        ) : status === 'error' ? (
          <XIcon />
        ) : (
          (icon ?? index + 1)
        )}
      </span>
    </span>
  );

  const text = (
    <span
      className={cn(
        'hx:flex hx:min-w-0 hx:flex-col hx:gap-0.5 hx:pt-0.5',
        !horizontal && !last && 'hx:pb-5',
        horizontal && status !== 'current' && 'hx:@max-xl:sr-only',
      )}
    >
      <span
        className={cn(
          'hx:leading-5',
          horizontal && 'hx:truncate',
          status === 'current' && 'hx:font-medium hx:text-fg',
          status === 'complete' && 'hx:text-fg',
          status === 'upcoming' && 'hx:text-fg-muted',
          status === 'error' && 'hx:text-danger-text',
        )}
      >
        {title}
      </span>
      {description && (
        <span className={cn('hx:text-12 hx:text-fg-muted', horizontal && 'hx:truncate hx:@max-3xl:hidden')}>
          {description}
        </span>
      )}
    </span>
  );

  const connector = !last && (
    <span
      aria-hidden="true"
      className={cn(
        'hx:shrink-0 hx:transition-colors hx:duration-200',
        status === 'complete' ? 'hx:bg-accent' : 'hx:bg-border-strong',
        horizontal ? 'hx:mt-3 hx:h-px hx:min-w-4 hx:flex-1' : 'hx:absolute hx:top-7 hx:bottom-1 hx:left-3 hx:w-px',
      )}
    />
  );

  const content = (
    <>
      {indicator}
      {text}
    </>
  );
  const contentClassName = cn(
    'hx:flex hx:min-w-0 hx:items-start hx:gap-2 hx:rounded-xs hx:text-left',
    interactive && 'hx:-m-1 hx:p-1 hx:cursor-pointer hx:hover:bg-surface-hover hx:focus-ring',
  );

  return (
    <li
      aria-current={status === 'current' ? 'step' : undefined}
      className={cn(
        'hx:relative hx:flex hx:min-w-0',
        horizontal ? cn('hx:items-start hx:gap-2', !last && 'hx:flex-1') : 'hx:flex-col',
        className,
      )}
      {...props}
    >
      {interactive ? (
        <button type="button" onClick={() => onValueChange?.(value)} className={contentClassName}>
          {content}
        </button>
      ) : (
        <span className={contentClassName}>{content}</span>
      )}
      {connector}
    </li>
  );
}
