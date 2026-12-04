import { Progress as BaseProgress } from '@base-ui/react/progress';
import { useRef, useState, type ChangeEvent, type ComponentProps, type DragEvent, type ReactNode } from 'react';
import { cn } from '../../lib/cn';
import { FileIcon, UploadIcon, XIcon } from '../../lib/icons';
import { inputGroupButtonClassName } from '../../lib/popupStyles';

export type FileRejection = {
  file: File;
  reason: 'type' | 'size' | 'count';
};

/** Whether a file matches an `accept` list: extensions (`.pdf`), MIME types (`image/png`) or groups (`image/*`). */
export function matchesAccept(file: File, accept: string | undefined) {
  if (!accept) return true;
  const name = file.name.toLowerCase();
  const type = file.type.toLowerCase();
  return accept
    .split(',')
    .map((rule) => rule.trim().toLowerCase())
    .filter(Boolean)
    .some((rule) =>
      rule.startsWith('.')
        ? name.endsWith(rule)
        : rule.endsWith('/*')
          ? type.startsWith(rule.slice(0, -1))
          : type === rule,
    );
}

/** `1_572_864` → `1.5 MB`: binary steps, the language's units, whole kilobytes. */
export function formatFileSize(bytes: number, locale?: string) {
  const units = ['byte', 'kilobyte', 'megabyte', 'gigabyte'] as const;
  let size = bytes;
  let unit = 0;
  while (size >= 1024 && unit < units.length - 1) {
    size /= 1024;
    unit += 1;
  }
  return new Intl.NumberFormat(locale, {
    style: 'unit',
    unit: units[unit],
    unitDisplay: unit === 0 ? 'long' : 'short',
    maximumFractionDigits: unit < 2 ? 0 : 1,
  }).format(size);
}

export type FileDropzoneProps = Omit<ComponentProps<'label'>, 'title' | 'onDrop'> & {
  accept?: string;
  multiple?: boolean;
  /** In bytes. Larger files are rejected with the reason `size`. */
  maxSize?: number;
  /** Files beyond this count are rejected with the reason `count`. */
  maxFiles?: number;
  disabled?: boolean;
  /** Called with the accepted files and the rejected ones, with their reason; the app keeps the list. */
  onFilesSelected?: (files: File[], rejected: FileRejection[]) => void;
  title?: ReactNode;
  browseLabel?: ReactNode;
  /** Under the title: accepted types and the maximum size. */
  description?: ReactNode;
  /** One line, for a dialog or a table row. */
  compact?: boolean;
  /** Of the file input inside, so a `Label` can point to it. */
  id?: string;
  name?: string;
};

/**
 * An area to drop files on, or to click to browse. A dashed field frame that turns Flame while files are dragged over
 * it; the icon sits in a hexagon. It is a `<label>` around a hidden file input: keyboard users reach the input.
 */
export function FileDropzone({
  accept,
  multiple = false,
  maxSize,
  maxFiles,
  disabled = false,
  onFilesSelected,
  title = 'Drop files here or',
  browseLabel = 'browse',
  description,
  compact = false,
  id,
  name,
  className,
  ...props
}: FileDropzoneProps) {
  const [dragging, setDragging] = useState(false);
  // dragenter and dragleave also fire on the children: a depth counter tells when the pointer really leaves.
  const depth = useRef(0);

  function select(list: FileList | null) {
    const files = Array.from(list ?? []);
    if (!files.length) return;
    const accepted: File[] = [];
    const rejected: FileRejection[] = [];
    for (const file of multiple ? files : files.slice(0, 1)) {
      if (!matchesAccept(file, accept)) rejected.push({ file, reason: 'type' });
      else if (maxSize !== undefined && file.size > maxSize) rejected.push({ file, reason: 'size' });
      else if (maxFiles !== undefined && accepted.length >= maxFiles) rejected.push({ file, reason: 'count' });
      else accepted.push(file);
    }
    onFilesSelected?.(accepted, rejected);
  }

  function handleDrag(event: DragEvent<HTMLLabelElement>, change: 1 | -1 | 0) {
    if (disabled || !event.dataTransfer.types.includes('Files')) return;
    event.preventDefault();
    depth.current = Math.max(0, depth.current + change);
    setDragging(depth.current > 0);
  }

  return (
    <label
      data-dragging={dragging || undefined}
      data-disabled={disabled || undefined}
      onDragEnter={(event) => handleDrag(event, 1)}
      onDragLeave={(event) => handleDrag(event, -1)}
      onDragOver={(event) => handleDrag(event, 0)}
      onDrop={(event) => {
        if (disabled) return;
        event.preventDefault();
        depth.current = 0;
        setDragging(false);
        select(event.dataTransfer.files);
      }}
      className={cn(
        'hx:group hx:flex hx:w-full hx:cursor-pointer hx:rounded-sm hx:border hx:border-dashed hx:border-field-border hx:bg-field hx:text-14 hx:text-fg',
        'hx:transition-[background-color,border-color,box-shadow] hx:duration-100',
        'hx:hover:border-field-border-hover hx:hover:bg-surface-muted',
        // The hidden input has the focus: the frame shows the field's focus look.
        'hx:outline-2 hx:outline-transparent hx:has-focus-visible:border-solid hx:has-focus-visible:border-field-border-focus',
        'hx:has-focus-visible:shadow-[inset_0_0_0_0.5px_var(--hx-field-border-focus),0_0_0_3px_var(--hx-field-halo)]',
        'hx:data-dragging:border-solid hx:data-dragging:border-accent hx:data-dragging:bg-primary-soft',
        'hx:data-disabled:cursor-not-allowed hx:data-disabled:border-border-disabled hx:data-disabled:bg-surface-disabled hx:data-disabled:text-fg-disabled',
        compact
          ? 'hx:items-center hx:gap-3 hx:px-3 hx:py-2'
          : 'hx:flex-col hx:items-center hx:gap-2 hx:px-4 hx:py-6 hx:text-center',
        className,
      )}
      {...props}
    >
      <input
        id={id}
        name={name}
        type="file"
        accept={accept}
        multiple={multiple}
        disabled={disabled}
        className="hx:sr-only"
        onChange={(event: ChangeEvent<HTMLInputElement>) => {
          select(event.target.files);
          // Lets the same file be picked again after it was removed.
          event.target.value = '';
        }}
      />
      {/* A hexagon, never a circle. */}
      <span
        className={cn(
          'hx:flex hx:shrink-0 hx:items-center hx:justify-center hx:shape-hex hx:aspect-hex hx:bg-surface-hover hx:text-fg-muted',
          'hx:group-data-dragging:bg-primary hx:group-data-dragging:text-primary-fg hx:group-data-disabled:text-fg-disabled',
          compact ? 'hx:w-9 hx:[&_svg]:size-4' : 'hx:w-12 hx:[&_svg]:size-5',
        )}
      >
        <UploadIcon />
      </span>
      <span className="hx:flex hx:min-w-0 hx:flex-col hx:gap-0.5">
        <span>
          {title}{' '}
          <span className="hx:font-semibold hx:text-link hx:underline hx:underline-offset-2 hx:group-data-disabled:text-fg-disabled">
            {browseLabel}
          </span>
        </span>
        {description && (
          <span className="hx:text-13 hx:text-fg-muted hx:group-data-disabled:text-fg-disabled">{description}</span>
        )}
      </span>
    </label>
  );
}

export function FileList({ className, ...props }: ComponentProps<'ul'>) {
  return <ul className={cn('hx:flex hx:list-none hx:flex-col hx:gap-1.5', className)} {...props} />;
}

export type FileListItemProps = Omit<ComponentProps<'li'>, 'title'> & {
  name: ReactNode;
  /** In bytes, shown in IBM Plex Mono. */
  size?: number;
  status?: 'uploading' | 'complete' | 'error';
  /** 0–100 while uploading; `null` for an upload of unknown length. */
  progress?: number | null;
  /** Shown in bordeaux when `status="error"`. */
  error?: ReactNode;
  /** An image URL shown in place of the file icon. */
  preview?: string;
  /** Makes the name a link (download, open). */
  href?: string;
  /** Shows a × button. */
  onRemove?: () => void;
  removeLabel?: string;
  /** More buttons before the ×, such as Retry. */
  actions?: ReactNode;
  locale?: string;
};

/** A file in the list: icon or preview, name, size, a Flame progress bar while uploading, an error. */
export function FileListItem({
  name,
  size,
  status = 'complete',
  progress = null,
  error,
  preview,
  href,
  onRemove,
  removeLabel = 'Remove',
  actions,
  locale,
  className,
  ...props
}: FileListItemProps) {
  const failed = status === 'error';
  return (
    <li
      data-status={status}
      className={cn(
        'hx:flex hx:items-center hx:gap-3 hx:rounded-sm hx:border hx:border-border hx:bg-surface hx:px-3 hx:py-2 hx:text-14',
        failed && 'hx:border-danger-border',
        className,
      )}
      {...props}
    >
      <span
        className={cn(
          'hx:flex hx:size-8 hx:shrink-0 hx:items-center hx:justify-center hx:overflow-clip hx:rounded-xs hx:bg-surface-hover',
          failed ? 'hx:text-error-text' : 'hx:text-fg-muted',
        )}
      >
        {preview ? <img src={preview} alt="" className="hx:size-full hx:object-cover" /> : <FileIcon />}
      </span>
      <span className="hx:flex hx:min-w-0 hx:flex-1 hx:flex-col hx:gap-1">
        <span className="hx:flex hx:min-w-0 hx:items-baseline hx:gap-2">
          {href ? (
            <a
              href={href}
              className="hx:truncate hx:rounded-xs hx:text-link hx:underline-offset-2 hx:hover:text-link-hover hx:hover:underline hx:focus-ring"
            >
              {name}
            </a>
          ) : (
            <span className="hx:truncate">{name}</span>
          )}
          {size !== undefined && (
            <span className="hx:shrink-0 hx:type-data hx:text-12 hx:text-fg-muted">{formatFileSize(size, locale)}</span>
          )}
        </span>
        {status === 'uploading' && (
          <BaseProgress.Root value={progress} aria-label={typeof name === 'string' ? name : undefined}>
            <BaseProgress.Track className="hx:h-1 hx:overflow-hidden hx:rounded-xs hx:bg-surface-pressed">
              <BaseProgress.Indicator
                className={cn(
                  'hx:block hx:h-full hx:bg-accent hx:transition-[width] hx:duration-200',
                  progress === null && 'hx:w-1/3 hx:animate-pulse hx:motion-reduce:animate-none',
                )}
              />
            </BaseProgress.Track>
          </BaseProgress.Root>
        )}
        {failed && error && <span className="hx:text-13 hx:text-error-text">{error}</span>}
      </span>
      {actions}
      {onRemove && (
        <button type="button" aria-label={removeLabel} onClick={onRemove} className={inputGroupButtonClassName}>
          <XIcon />
        </button>
      )}
    </li>
  );
}
