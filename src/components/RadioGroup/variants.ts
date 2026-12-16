import { cva } from 'class-variance-authority'
import { radioGroupDefaults } from '@/components/RadioGroup/constants'
import type {
  RadioGroupIndicator,
  RadioGroupOrientation,
  RadioGroupSize,
  RadioGroupVariant,
} from '@/components/RadioGroup/types'

const boxed: RadioGroupVariant[] = ['card', 'table']

export const radioGroupVariants = cva('group/radio-group flex', {
  variants: {
    orientation: {
      horizontal: '',
      vertical: 'flex-col',
    } satisfies Record<RadioGroupOrientation, string>,
    variant: {
      list: 'gap-x-4 gap-y-2',
      card: 'gap-2',
      table: 'isolate',
    } satisfies Record<RadioGroupVariant, string>,
  },
  compoundVariants: [{ orientation: 'horizontal', variant: ['list', 'card'], class: 'flex-wrap' }],
  defaultVariants: {
    orientation: radioGroupDefaults.orientation,
    variant: radioGroupDefaults.variant,
  },
})

export const radioGroupItemVariants = cva(
  [
    'relative flex cursor-pointer text-foreground',
    'transition-[color,background-color,border-color,box-shadow]',
    'has-data-readonly:cursor-default has-data-disabled:cursor-not-allowed has-data-disabled:opacity-50',
  ],
  {
    variants: {
      orientation: {
        horizontal: '',
        vertical: '',
      } satisfies Record<RadioGroupOrientation, string>,
      variant: {
        list: '',
        card: 'rounded-lg',
        table: 'has-focus-visible:z-1 has-data-checked:z-1',
      } satisfies Record<RadioGroupVariant, string>,
      indicator: {
        start: 'items-start',
        end: 'items-start',
        hidden: [
          'flex-col items-center text-center',
          'has-focus-visible:ring-[3px] has-focus-visible:ring-(--radio-group-color-text)/30',
        ],
      } satisfies Record<RadioGroupIndicator, string | string[]>,
      size: {
        xs: 'gap-2 text-xs',
        sm: 'gap-2 text-xs',
        md: 'gap-2 text-sm',
        lg: 'gap-2.5 text-sm',
        xl: 'gap-3 text-base',
      } satisfies Record<RadioGroupSize, string>,
    },
    compoundVariants: [
      {
        variant: 'list',
        indicator: 'hidden',
        class: 'rounded-sm text-muted-foreground has-data-checked:text-(--radio-group-color-text)',
      },
      {
        variant: boxed,
        class: [
          'border border-border group-aria-invalid/radio-group:border-error',
          'has-data-checked:border-(--radio-group-color-text) has-data-checked:bg-(--radio-group-color)/10',
          'not-has-data-checked:not-has-data-disabled:not-has-data-readonly:hover:bg-muted/50',
        ],
      },
      {
        orientation: 'horizontal',
        variant: 'table',
        class: 'not-first:-ms-px first:rounded-s-lg last:rounded-e-lg',
      },
      {
        orientation: 'vertical',
        variant: 'table',
        class: 'not-first:-mt-px first:rounded-t-lg last:rounded-b-lg',
      },
      { variant: boxed, size: 'xs', class: 'p-2.5' },
      { variant: boxed, size: 'sm', class: 'p-3' },
      { variant: boxed, size: 'md', class: 'p-3.5' },
      { variant: boxed, size: 'lg', class: 'p-4' },
      { variant: boxed, size: 'xl', class: 'p-4.5' },
    ],
    defaultVariants: {
      orientation: radioGroupDefaults.orientation,
      variant: radioGroupDefaults.variant,
      indicator: radioGroupDefaults.indicator,
      size: radioGroupDefaults.size,
    },
  },
)

export const radioGroupContainerVariants = cva('', {
  variants: {
    indicator: {
      start: 'flex h-lh shrink-0 items-center',
      end: 'order-last flex h-lh shrink-0 items-center',
      hidden: 'sr-only',
    } satisfies Record<RadioGroupIndicator, string>,
  },
  defaultVariants: { indicator: radioGroupDefaults.indicator },
})

export const radioGroupRadioVariants = cva(
  [
    'relative inline-flex shrink-0 cursor-[inherit] items-center justify-center',
    'rounded-full border border-input bg-background shadow-xs',
    'transition-[background-color,border-color,box-shadow] outline-none',
    'data-checked:border-(--radio-group-color) data-checked:bg-(--radio-group-color)',
    'focus-visible:border-(--radio-group-color-text) focus-visible:ring-[3px] focus-visible:ring-(--radio-group-color-text)/30',
    'group-aria-invalid/radio-group:border-error group-aria-invalid/radio-group:focus-visible:ring-error/30',
  ],
  {
    variants: {
      size: {
        xs: 'size-3',
        sm: 'size-3.5',
        md: 'size-4',
        lg: 'size-4.5',
        xl: 'size-5',
      } satisfies Record<RadioGroupSize, string>,
    },
    defaultVariants: { size: radioGroupDefaults.size },
  },
)

export const radioGroupIndicatorVariants = cva(
  [
    'pointer-events-none rounded-full bg-(--radio-group-color-foreground)',
    'transition-[opacity,scale] duration-150',
    'data-starting-style:scale-50 data-starting-style:opacity-0',
    'data-ending-style:scale-50 data-ending-style:opacity-0',
  ],
  {
    variants: {
      size: {
        xs: 'size-1',
        sm: 'size-1',
        md: 'size-1.5',
        lg: 'size-1.5',
        xl: 'size-2',
      } satisfies Record<RadioGroupSize, string>,
    },
    defaultVariants: { size: radioGroupDefaults.size },
  },
)

export const radioGroupIconVariants = cva('size-[1lh] shrink-0')

export const radioGroupContentVariants = cva('flex min-w-0 flex-1 flex-col')

export const radioGroupLabelVariants = cva('font-medium')

export const radioGroupDescriptionVariants = cva('text-muted-foreground')
