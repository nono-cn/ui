import { cva } from 'class-variance-authority'
import { progressDefaults } from '@/components/Progress/constants'
import type {
  ProgressAnimation,
  ProgressOrientation,
  ProgressSize,
} from '@/components/Progress/types'

export const progressVariants = cva('gap-y-1.5', {
  variants: {
    orientation: {
      horizontal: 'grid w-full grid-cols-[minmax(0,1fr)_auto] items-center',
      vertical: 'flex h-full flex-col items-center',
    } satisfies Record<ProgressOrientation, string>,
  },
  defaultVariants: { orientation: progressDefaults.orientation },
})

const textSizes = {
  xs: 'text-xs',
  sm: 'text-xs',
  md: 'text-sm',
  lg: 'text-sm',
  xl: 'text-base',
} satisfies Record<ProgressSize, string>

export const progressLabelVariants = cva('min-w-0 truncate font-medium text-foreground', {
  variants: { size: textSizes },
  defaultVariants: { size: progressDefaults.size },
})

export const progressValueVariants = cva('text-muted-foreground', {
  variants: {
    size: textSizes,
    orientation: {
      horizontal: 'col-start-2 ms-2 text-end',
      vertical: '',
    } satisfies Record<ProgressOrientation, string>,
  },
  defaultVariants: { size: progressDefaults.size, orientation: progressDefaults.orientation },
})

export const progressTrackVariants = cva('relative overflow-hidden rounded-full bg-input', {
  variants: {
    orientation: {
      horizontal: 'col-span-2 w-full',
      vertical: 'min-h-0 flex-1',
    } satisfies Record<ProgressOrientation, string>,
    size: {
      xs: '',
      sm: '',
      md: '',
      lg: '',
      xl: '',
    } satisfies Record<ProgressSize, string>,
  },
  compoundVariants: [
    { orientation: 'horizontal', size: 'xs', class: 'h-1' },
    { orientation: 'horizontal', size: 'sm', class: 'h-1.5' },
    { orientation: 'horizontal', size: 'md', class: 'h-2' },
    { orientation: 'horizontal', size: 'lg', class: 'h-3' },
    { orientation: 'horizontal', size: 'xl', class: 'h-4' },
    { orientation: 'vertical', size: 'xs', class: 'w-1' },
    { orientation: 'vertical', size: 'sm', class: 'w-1.5' },
    { orientation: 'vertical', size: 'md', class: 'w-2' },
    { orientation: 'vertical', size: 'lg', class: 'w-3' },
    { orientation: 'vertical', size: 'xl', class: 'w-4' },
  ],
  defaultVariants: {
    orientation: progressDefaults.orientation,
    size: progressDefaults.size,
  },
})

export const progressIndicatorVariants = cva(
  [
    'absolute rounded-full bg-(--progress-color)',
    'data-indeterminate:inset-0',
    'motion-reduce:data-indeterminate:animate-pulse',
  ],
  {
    variants: {
      orientation: {
        horizontal: 'inset-y-0',
        vertical: 'inset-x-0 h-(--progress-value) w-full!',
      } satisfies Record<ProgressOrientation, string>,
      inverted: { true: '', false: '' },
      animation: {
        carousel: '',
        'carousel-inverse': '',
        swing: '',
        elastic: '',
      } satisfies Record<ProgressAnimation, string>,
    },
    compoundVariants: [
      {
        orientation: 'horizontal',
        inverted: true,
        class: 'not-data-indeterminate:start-auto! end-0',
      },
      { orientation: 'vertical', inverted: false, class: 'bottom-0' },
      { orientation: 'vertical', inverted: true, class: 'top-0' },
      {
        orientation: 'horizontal',
        animation: ['carousel', 'carousel-inverse'],
        class: 'motion-safe:data-indeterminate:animate-progress-carousel-inline',
      },
      {
        orientation: 'vertical',
        animation: ['carousel', 'carousel-inverse'],
        class: 'motion-safe:data-indeterminate:animate-progress-carousel-block',
      },
      {
        inverted: true,
        animation: ['carousel', 'swing', 'elastic'],
        class: 'motion-safe:data-indeterminate:[animation-direction:reverse]',
      },
      {
        inverted: false,
        animation: 'carousel-inverse',
        class: 'motion-safe:data-indeterminate:[animation-direction:reverse]',
      },
      {
        orientation: 'horizontal',
        animation: 'swing',
        class: 'motion-safe:data-indeterminate:animate-progress-swing-inline',
      },
      {
        orientation: 'vertical',
        animation: 'swing',
        class: 'motion-safe:data-indeterminate:animate-progress-swing-block',
      },
      {
        orientation: 'horizontal',
        animation: 'elastic',
        class: 'motion-safe:data-indeterminate:animate-progress-elastic-inline',
      },
      {
        orientation: 'vertical',
        animation: 'elastic',
        class: 'motion-safe:data-indeterminate:animate-progress-elastic-block',
      },
    ],
    defaultVariants: {
      orientation: progressDefaults.orientation,
      inverted: false,
      animation: progressDefaults.animation,
    },
  },
)
