import './styles/index.css';

// Helpers
export { cn, mergeClassName } from './lib/cn';
export { preventInputZoom } from './lib/preventInputZoom';
export {
  formatAmount,
  formatDate,
  formatIban,
  formatPhone,
  groupThousands,
  isValidIban,
  isValidPostalCode,
  normalizeIban,
  parseAmount,
  parseDate,
  type FormatAmountOptions,
} from './lib/swiss';
export type { DateRange, IsoDate } from './lib/date';
export { useDebouncedValue } from './hooks/useDebouncedValue';
export { useMediaQuery } from './hooks/useMediaQuery';
export { themeScript, useTheme, type ResolvedTheme, type Theme, type UseThemeResult } from './hooks/useTheme';

// Components
export { Badge, badgeVariants, type BadgeProps } from './components/badge/Badge';
export {
  Button,
  buttonVariants,
  type ButtonProps,
  type ButtonSize,
  type ButtonVariant,
} from './components/button/Button';
export {
  Autocomplete,
  AutocompleteCollection,
  AutocompleteContent,
  AutocompleteEmpty,
  AutocompleteGroup,
  AutocompleteGroupLabel,
  AutocompleteInput,
  AutocompleteItem,
  AutocompleteList,
  AutocompleteSeparator,
  AutocompleteStatus,
  useAutocompleteFilter,
  type AutocompleteContentProps,
  type AutocompleteInputProps,
  type AutocompleteStatusProps,
} from './components/autocomplete/Autocomplete';
export {
  Select,
  SelectContent,
  SelectGroup,
  SelectGroupLabel,
  SelectItem,
  SelectSeparator,
  SelectTrigger,
  SelectValue,
  type SelectContentProps,
  type SelectTriggerProps,
} from './components/select/Select';
export {
  Menu,
  MenuCheckboxItem,
  MenuContent,
  MenuGroup,
  MenuGroupLabel,
  MenuItem,
  MenuLinkItem,
  MenuRadioGroup,
  MenuRadioItem,
  MenuSeparator,
  MenuShortcut,
  MenuSub,
  MenuSubContent,
  MenuSubTrigger,
  MenuTrigger,
  menuPopupClassName,
  type MenuContentProps,
  type MenuTriggerProps,
  type MenuItemProps,
} from './components/menu/Menu';
export {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuTrigger,
} from './components/dropdown-menu/DropdownMenu';
export type { PopupMobile, SheetPopupProps } from './lib/sheetPopup';
export {
  Sheet,
  SheetBody,
  SheetClose,
  SheetCloseButton,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
  sheetContentVariants,
  type SheetContentProps,
} from './components/sheet/Sheet';
export {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  dialogBackdropClassName,
  dialogPopupClassName,
  dialogSurfaceClassName,
  type DialogContentProps,
} from './components/dialog/Dialog';
export {
  DataTable,
  DataTableBody,
  DataTableCaption,
  DataTableCell,
  DataTableEmpty,
  DataTableFooter,
  DataTableHead,
  DataTableHeader,
  DataTableRow,
  DataTableSortableHead,
  nextSorting,
  resetDataTableColumnWidths,
  type DataTableBodyProps,
  type DataTableCellProps,
  type DataTableEmptyProps,
  type DataTableHeadProps,
  type DataTableDirection,
  type DataTablePage,
  type DataTableProps,
  type DataTableSorting,
  type DataTableRowProps,
  type DataTableSortableHeadProps,
} from './components/data-table/DataTable';
export { Input, type InputProps, type InputSize } from './components/input/Input';
export type { FieldVariant } from './lib/field';
export { Checkbox, type CheckboxProps } from './components/checkbox/Checkbox';
export { Label, type LabelProps } from './components/label/Label';
export { Panel, type PanelProps } from './components/panel/Panel';
export { Pagination, getVisiblePages, type PaginationProps } from './components/pagination/Pagination';
export { Radio, RadioGroup, type RadioProps } from './components/radio/Radio';
export {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableEmpty,
  TableFooter,
  TableHead,
  TableHeader,
  TableRow,
  type SortDirection,
  type TableCellProps,
  type TableEmptyProps,
  type TableHeadProps,
  type TableProps,
  type TableRowProps,
} from './components/table/Table';
export { Textarea, type TextareaProps } from './components/textarea/Textarea';
export { InputNumber, type InputNumberProps, type InputNumberSize } from './components/input-number/InputNumber';
export { Skeleton, type SkeletonProps } from './components/skeleton/Skeleton';
export { Spinner, spinnerVariants, type SpinnerProps } from './components/spinner/Spinner';
export { ButtonGroup, buttonGroupVariants, type ButtonGroupProps } from './components/button-group/ButtonGroup';
export {
  Field,
  FieldDescription,
  FieldError,
  FieldItem,
  FieldLabel,
  FieldRow,
  FormField,
  type FormFieldProps,
  type FieldLabelProps,
  type FieldRowProps,
} from './components/field/Field';
export {
  FormContent,
  FormRow,
  FormRowItem,
  type FormContentProps,
  type FormRowProps,
  type FormRowItemProps,
} from './components/form-content/FormContent';
export { FormSection, type FormSectionProps } from './components/form-section/FormSection';
export { Switch, type SwitchProps } from './components/switch/Switch';
export { Slider, type SliderProps } from './components/slider/Slider';
export {
  Toggle,
  ToggleGroup,
  toggleVariants,
  type ToggleGroupProps,
  type ToggleProps,
} from './components/toggle/Toggle';
export {
  Combobox,
  ComboboxChips,
  ComboboxCollection,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxGroup,
  ComboboxGroupLabel,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
  ComboboxSearch,
  ComboboxSeparator,
  ComboboxStatus,
  ComboboxTrigger,
  ComboboxValue,
  createComboboxItems,
  useComboboxFilter,
  type ComboboxChipsProps,
  type ComboboxContentProps,
  type ComboboxInputProps,
  type ComboboxStatusProps,
  type ComboboxTriggerProps,
} from './components/combobox/Combobox';
export {
  Calendar,
  type CalendarProps,
  type CalendarRangeProps,
  type CalendarSingleProps,
} from './components/calendar/Calendar';
export { DatePicker, type DatePickerProps } from './components/date-picker/DatePicker';
export {
  DateRangePicker,
  type DateRangePickerProps,
  type DateRangePreset,
} from './components/date-picker/DateRangePicker';
export {
  FileDropzone,
  FileList,
  FileListItem,
  formatFileSize,
  matchesAccept,
  type FileDropzoneProps,
  type FileListItemProps,
  type FileRejection,
} from './components/file-upload/FileUpload';
export {
  MessageBar,
  MessageBarActions,
  MessageBarBody,
  MessageBarTitle,
  messageBarVariants,
  type MessageBarProps,
} from './components/message-bar/MessageBar';
export {
  ToastProvider,
  createToastManager,
  useToast,
  type ToastProviderProps,
  type ToastType,
} from './components/toast/Toast';
export {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
  type TooltipContentProps,
} from './components/tooltip/Tooltip';
export { Progress, type ProgressProps } from './components/progress/Progress';
export { EmptyState, type EmptyStateProps } from './components/empty-state/EmptyState';
export {
  AlertDialog,
  AlertDialogClose,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
  type AlertDialogContentProps,
} from './components/alert-dialog/AlertDialog';
export {
  Popover,
  PopoverClose,
  PopoverContent,
  PopoverDescription,
  PopoverTitle,
  PopoverTrigger,
  type PopoverContentProps,
} from './components/popover/Popover';
export {
  ContextMenu,
  ContextMenuCheckboxItem,
  ContextMenuContent,
  ContextMenuGroup,
  ContextMenuItem,
  ContextMenuLabel,
  ContextMenuRadioGroup,
  ContextMenuRadioItem,
  ContextMenuSeparator,
  ContextMenuShortcut,
  ContextMenuSub,
  ContextMenuSubContent,
  ContextMenuSubTrigger,
  ContextMenuTrigger,
} from './components/context-menu/ContextMenu';
export {
  Menubar,
  MenubarCheckboxItem,
  MenubarContent,
  MenubarGroup,
  MenubarItem,
  MenubarLabel,
  MenubarMenu,
  MenubarRadioGroup,
  MenubarRadioItem,
  MenubarSeparator,
  MenubarShortcut,
  MenubarSub,
  MenubarSubContent,
  MenubarSubTrigger,
  MenubarTrigger,
  menubarVariants,
  type MenubarProps,
} from './components/menubar/Menubar';
export {
  Command,
  CommandCollection,
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandGroupLabel,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
  CommandShortcut,
  type CommandDialogProps,
  type CommandProps,
} from './components/command/Command';
export {
  useSidebar,
  SidebarProvider,
  Sidebar,
  SidebarTrigger,
  SidebarRail,
  SidebarInset,
  SidebarInsetHeader,
  SidebarBrand,
  SidebarHeader,
  SidebarFooter,
  SidebarSeparator,
  SidebarContent,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarGroupAction,
  SidebarGroupContent,
  SidebarMenu,
  SidebarMenuItem,
  sidebarMenuButtonVariants,
  SidebarMenuButton,
  SidebarMenuAction,
  SidebarMenuBadge,
  SidebarMenuSkeleton,
  SidebarMenuSub,
  SidebarMenuSubItem,
  SidebarMenuSubButton,
  SidebarMenuCollapsible,
  SidebarMenuCollapsibleTrigger,
  SidebarMenuCollapsibleContent,
  type SidebarProviderProps,
  type SidebarProps,
  type SidebarTriggerProps,
  type SidebarMenuButtonProps,
  type SidebarMenuActionProps,
  type SidebarMenuSubButtonProps,
} from './components/sidebar/Sidebar';
export { Page, PageContent, useInPage, type PageProps, type PageContentProps } from './components/page/Page';
export {
  PageHeader,
  PageHeaderHeading,
  PageHeaderTitle,
  PageHeaderDescription,
  PageHeaderActions,
  PageHeaderActionSeparator,
  type PageHeaderProps,
} from './components/page-header/PageHeader';
export {
  Breadcrumb,
  BreadcrumbList,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbPage,
  BreadcrumbSeparator,
  BreadcrumbEllipsis,
  type BreadcrumbProps,
  type BreadcrumbLinkProps,
} from './components/breadcrumb/Breadcrumb';
export { Tabs, TabsList, TabsTab, TabsPanel } from './components/tabs/Tabs';
export {
  Stepper,
  StepperItem,
  type StepStatus,
  type StepperProps,
  type StepperItemProps,
} from './components/stepper/Stepper';
export { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from './components/accordion/Accordion';
export {
  Collapsible,
  CollapsibleTrigger,
  CollapsibleChevron,
  CollapsibleContent,
} from './components/collapsible/Collapsible';
export { Separator } from './components/separator/Separator';
export { SafeArea, type SafeAreaProps } from './components/safe-area/SafeArea';
export {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardAction,
  CardContent,
  CardFooter,
} from './components/card/Card';
export {
  DetailView,
  DetailViewHeader,
  DetailViewImage,
  DetailViewHeading,
  DetailViewTitle,
  DetailViewDescription,
  DetailViewMeta,
  DetailViewActions,
  DetailViewContent,
  DetailViewTabs,
  DetailViewTabsList,
  DetailViewTabsPanel,
  DetailSection,
  type DetailSectionProps,
  DetailList,
  DetailItem,
  type DetailViewImageProps,
  type DetailListProps,
  type DetailItemProps,
} from './components/detail-view/DetailView';
export { Stat, type StatProps } from './components/stat/Stat';
export { FilterMenu, type FilterMenuProps } from './components/filter-menu/FilterMenu';
export {
  OverflowActions,
  OverflowAction,
  OverflowSeparator,
  type OverflowActionsProps,
  type OverflowActionProps,
} from './components/overflow-actions/OverflowActions';
export {
  ActionBar,
  ActionBarAction,
  type ActionBarProps,
  type ActionBarActionProps,
} from './components/action-bar/ActionBar';
export {
  avatarVariants,
  Avatar,
  AvatarImage,
  AvatarFallback,
  AvatarGroup,
  type AvatarProps,
} from './components/avatar/Avatar';
