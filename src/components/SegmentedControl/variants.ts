import { cva } from 'class-variance-authority'
import { segmentedControlDefaults } from '@/components/SegmentedControl/constants'
import type {
  SegmentedControlOrientation,
  SegmentedControlSize,
  SegmentedControlVariant,
} from '@/components/SegmentedControl/types'

export const segmentedControlVariants = cva(
  [
    'relative isolate inline-flex shrink-0 bg-muted p-1',
    'rounded-[min(calc(--theme(--radius-md)*9999),calc(--theme(--radius-md)+var(--spacing)))]',
  ],
  {
    variants: {
      orientation: {
        horizontal: 'items-center',
        vertical: 'flex-col',
      } satisfies Record<SegmentedControlOrientation, string>,
    },
    defaultVariants: { orientation: segmentedControlDefaults.orientation },
  },
)

export const segmentedControlIndicatorVariants = cva(
  [
    'absolute top-(--segmented-control-indicator-top) left-(--segmented-control-indicator-left)',
    'h-(--segmented-control-indicator-height) w-(--segmented-control-indicator-width) rounded-md',
    'transition-[top,left,width,height,background-color,opacity] duration-200 ease-out motion-reduce:transition-none',
  ],
  {
    variants: {
      variant: {
        solid: 'bg-(--segmented-control-color) shadow-xs',
        outline: 'border border-(--segmented-control-color-text)/20 bg-background shadow-xs',
        soft: 'bg-(--segmented-control-color)/10',
        subtle:
          'border border-(--segmented-control-color-text)/20 bg-(--segmented-control-color)/10',
      } satisfies Record<SegmentedControlVariant, string>,
      hidden: {
        true: 'invisible',
        false: '',
      },
      disabled: {
        true: 'opacity-50',
        false: '',
      },
    },
    defaultVariants: { variant: segmentedControlDefaults.variant, hidden: false, disabled: false },
  },
)

export const segmentedControlItemVariants = cva(
  [
    'relative z-1 inline-flex min-w-0 shrink-0 cursor-pointer items-center rounded-md font-medium whitespace-nowrap text-muted-foreground select-none',
    'transition-[color,box-shadow,opacity] outline-none',
    'interactive:not-data-checked:not-data-readonly:hover:text-foreground',
    'focus-visible:ring-[3px] focus-visible:ring-(--segmented-control-color-text)/30',
    'data-disabled:cursor-not-allowed data-disabled:opacity-50 data-readonly:cursor-default',
  ],
  {
    variants: {
      variant: {
        solid: 'data-checked:text-(--segmented-control-color-foreground)',
        outline: 'data-checked:text-(--segmented-control-color-text)',
        soft: 'data-checked:text-(--segmented-control-color-text)',
        subtle: 'data-checked:text-(--segmented-control-color-text)',
      } satisfies Record<SegmentedControlVariant, string>,
      orientation: {
        horizontal: 'grow justify-center',
        vertical: 'justify-start',
      } satisfies Record<SegmentedControlOrientation, string>,
      size: {
        xs: 'h-5 gap-1 text-xs',
        sm: 'h-6 gap-1.5 text-sm',
        md: 'h-7 gap-2 text-base',
        lg: 'h-8 gap-2 text-lg',
        xl: 'h-9 gap-2 text-xl',
      } satisfies Record<SegmentedControlSize, string>,
      square: {
        true: 'justify-center px-0',
        false: '',
      },
    },
    compoundVariants: (
      [
        ['xs', 'px-2', 'min-w-5'],
        ['sm', 'px-2.5', 'min-w-6'],
        ['md', 'px-3', 'min-w-7'],
        ['lg', 'px-4', 'min-w-8'],
        ['xl', 'px-5', 'min-w-9'],
      ] satisfies [SegmentedControlSize, string, string][]
    ).flatMap(([size, padding, width]) => [
      { size, square: false, class: padding },
      { size, square: true, class: width },
    ]),
    defaultVariants: {
      variant: segmentedControlDefaults.variant,
      orientation: segmentedControlDefaults.orientation,
      size: segmentedControlDefaults.size,
      square: false,
    },
  },
)

const slotSizes = {
  xs: 'size-3',
  sm: 'size-4',
  md: 'size-5',
  lg: 'size-6',
  xl: 'size-7',
} satisfies Record<SegmentedControlSize, string>

export const segmentedControlItemLeadingVariants = cva(
  'inline-flex shrink-0 items-center justify-center',
  {
    variants: { size: slotSizes },
    defaultVariants: { size: segmentedControlDefaults.size },
  },
)

export const segmentedControlItemTrailingVariants = cva(
  'inline-flex shrink-0 items-center justify-center',
  {
    variants: { size: slotSizes },
    defaultVariants: { size: segmentedControlDefaults.size },
  },
)

export const segmentedControlIconVariants = cva('size-full')
