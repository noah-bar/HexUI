import { clsx, type ClassValue } from 'clsx';
import { extendTailwindMerge } from 'tailwind-merge';

// tailwind-merge must know hex-ui's own scale names, or `hx:text-h1` would be read as a color and drop `hx:text-fg`.
const twMerge = extendTailwindMerge<'type'>({
  prefix: 'hx',
  extend: {
    theme: {
      text: ['display', 'h1', 'h2', 'h3', 'body-lg', 'body', 'small', 'label', '12', '13', '14'],
      radius: ['xs', 'button', 'sm', 'md', 'lg', 'pill'],
      shadow: ['e1', 'e2', 'e3', 'focus'],
    },
    classGroups: {
      type: ['type-label', 'type-data'],
    },
  },
});

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

type ClassNameProp<State> = string | ((state: State) => string | undefined) | undefined;

/** Merges with a Base UI `className`, which may be a function of the component state. */
export function mergeClassName<State>(
  base: string,
  className: ClassNameProp<State>,
): string | ((state: State) => string) {
  if (typeof className === 'function') {
    return (state) => cn(base, className(state));
  }
  return cn(base, className);
}
