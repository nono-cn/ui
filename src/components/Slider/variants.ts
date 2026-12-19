import { cva } from 'class-variance-authority'
import { sliderDefaults } from '@/components/Slider/constants'
import type { SliderOrientation, SliderSize } from '@/components/Slider/types'

export const sliderVariants = cva('flex flex-col data-disabled:opacity-50', {
  variants: {
    orientation: {
      horizontal: 'w-full',
      vertical: 'h-full items-center',
    } satisfies Record<SliderOrientation, string>,
  },
  defaultVariants: { orientation: sliderDefaults.orientation },
})

export const sliderControlVariants = cva(
  [
    'relative flex shrink-0 cursor-pointer touch-none items-center select-none',
    'data-disabled:cursor-not-allowed',
  ],
  {
    variants: {
      orientation: {
        horizontal: 'w-full',
        vertical: 'min-h-0 flex-1 flex-col justify-center',
      } satisfies Record<SliderOrientation, string>,
      size: {
        xs: '',
        sm: '',
        md: '',
        lg: '',
        xl: '',
      } satisfies Record<SliderSize, string>,
      inverted: {
        true: '',
        false: '',
      },
      readOnly: {
        true: 'cursor-default',
        false: '',
      },
    },
    compoundVariants: [
      { orientation: 'horizontal', size: 'xs', class: 'h-3' },
      { orientation: 'horizontal', size: 'sm', class: 'h-3.5' },
      { orientation: 'horizontal', size: 'md', class: 'h-4' },
      { orientation: 'horizontal', size: 'lg', class: 'h-4.5' },
      { orientation: 'horizontal', size: 'xl', class: 'h-5' },
      { orientation: 'vertical', size: 'xs', class: 'w-3' },
      { orientation: 'vertical', size: 'sm', class: 'w-3.5' },
      { orientation: 'vertical', size: 'md', class: 'w-4' },
      { orientation: 'vertical', size: 'lg', class: 'w-4.5' },
      { orientation: 'vertical', size: 'xl', class: 'w-5' },
      {
        orientation: 'horizontal',
        inverted: true,
        class: '[direction:rtl] rtl:[direction:ltr]',
      },
    ],
    defaultVariants: {
      orientation: sliderDefaults.orientation,
      size: sliderDefaults.size,
      inverted: false,
      readOnly: false,
    },
  },
)

export const sliderTrackVariants = cva('relative grow rounded-full bg-input', {
  variants: {
    orientation: {
      horizontal: 'w-full',
      vertical: 'h-full',
    } satisfies Record<SliderOrientation, string>,
    size: {
      xs: '',
      sm: '',
      md: '',
      lg: '',
      xl: '',
    } satisfies Record<SliderSize, string>,
  },
  compoundVariants: [
    { orientation: 'horizontal', size: 'xs', class: 'h-1' },
    { orientation: 'horizontal', size: 'sm', class: 'h-1' },
    { orientation: 'horizontal', size: 'md', class: 'h-1.5' },
    { orientation: 'horizontal', size: 'lg', class: 'h-1.5' },
    { orientation: 'horizontal', size: 'xl', class: 'h-2' },
    { orientation: 'vertical', size: 'xs', class: 'w-1' },
    { orientation: 'vertical', size: 'sm', class: 'w-1' },
    { orientation: 'vertical', size: 'md', class: 'w-1.5' },
    { orientation: 'vertical', size: 'lg', class: 'w-1.5' },
    { orientation: 'vertical', size: 'xl', class: 'w-2' },
  ],
  defaultVariants: { orientation: sliderDefaults.orientation, size: sliderDefaults.size },
})

export const sliderIndicatorVariants = cva('rounded-full bg-(--slider-color)')

export const sliderThumbVariants = cva(
  [
    'block rounded-full border-2 border-(--slider-color-text) bg-background shadow-sm',
    'transition-[box-shadow] outline-none',
    'has-focus-visible:ring-[3px] has-focus-visible:ring-(--slider-color-text)/30',
    'has-aria-invalid:border-error has-aria-invalid:has-focus-visible:ring-error/30',
  ],
  {
    variants: {
      size: {
        xs: 'size-3',
        sm: 'size-3.5',
        md: 'size-4',
        lg: 'size-4.5',
        xl: 'size-5',
      } satisfies Record<SliderSize, string>,
      readOnly: {
        true: '',
        false: [
          'not-data-disabled:hover:ring-[3px] not-data-disabled:hover:ring-(--slider-color-text)/30',
          'data-dragging:ring-[3px] data-dragging:ring-(--slider-color-text)/30',
          'has-aria-invalid:hover:ring-error/30 has-aria-invalid:data-dragging:ring-error/30',
        ],
      },
    },
    defaultVariants: { size: sliderDefaults.size, readOnly: false },
  },
)
