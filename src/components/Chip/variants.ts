import { cva } from 'class-variance-authority'
import { chipDefaults } from '@/components/Chip/constants'
import type { ChipPosition, ChipSize } from '@/components/Chip/types'

/* size-fit: stretched by a flex or grid container, its corners would leave the content's. */
export const chipVariants = cva('relative inline-flex size-fit')

export const chipContentVariants = cva('isolate inline-flex items-center')

/* It overlaps the content by half a dot, with or without text, so a long text grows outwards. */
export const chipIndicatorVariants = cva(
  'pointer-events-none absolute rounded-full bg-(--chip-color) ring-2 ring-background [--chip-offset:calc(100%-var(--chip-dot-size)/2)]',
  {
    variants: {
      size: {
        '3xs': '[--chip-dot-size:--spacing(1)]',
        '2xs': '[--chip-dot-size:--spacing(1.25)]',
        xs: '[--chip-dot-size:--spacing(1.5)]',
        sm: '[--chip-dot-size:--spacing(1.75)]',
        md: '[--chip-dot-size:--spacing(2)]',
        lg: '[--chip-dot-size:--spacing(2.25)]',
        xl: '[--chip-dot-size:--spacing(2.5)]',
        '2xl': '[--chip-dot-size:--spacing(2.75)]',
        '3xl': '[--chip-dot-size:--spacing(3)]',
      } satisfies Record<ChipSize, string>,
      position: {
        'top-right': '',
        'bottom-right': '',
        'top-left': '',
        'bottom-left': '',
      } satisfies Record<ChipPosition, string>,
      inset: {
        true: '',
        false: '',
      },
    },
    compoundVariants: [
      { position: 'top-right', inset: true, class: 'top-0 right-0' },
      { position: 'bottom-right', inset: true, class: 'right-0 bottom-0' },
      { position: 'top-left', inset: true, class: 'top-0 left-0' },
      { position: 'bottom-left', inset: true, class: 'bottom-0 left-0' },
      { position: 'top-right', inset: false, class: 'bottom-(--chip-offset) left-(--chip-offset)' },
      { position: 'bottom-right', inset: false, class: 'top-(--chip-offset) left-(--chip-offset)' },
      { position: 'top-left', inset: false, class: 'right-(--chip-offset) bottom-(--chip-offset)' },
      { position: 'bottom-left', inset: false, class: 'top-(--chip-offset) right-(--chip-offset)' },
    ],
    defaultVariants: {
      size: chipDefaults.size,
      position: chipDefaults.position,
      inset: chipDefaults.inset,
    },
  },
)

export const chipDotVariants = cva('size-(--chip-dot-size)')

/* 0.5rem taller than the dot, so a number stays readable. */
export const chipBadgeVariants = cva(
  'inline-flex h-[calc(var(--chip-dot-size)+0.5rem)] min-w-[calc(var(--chip-dot-size)+0.5rem)] items-center justify-center font-medium whitespace-nowrap text-(--chip-color-foreground) tabular-nums',
  {
    variants: {
      size: {
        '3xs': 'px-0.5 text-[0.5rem]',
        '2xs': 'px-0.5 text-[0.5rem]',
        xs: 'px-0.75 text-[0.5625rem]',
        sm: 'px-0.75 text-[0.5625rem]',
        md: 'px-1 text-[0.625rem]',
        lg: 'px-1 text-[0.625rem]',
        xl: 'px-1 text-[0.6875rem]',
        '2xl': 'px-1 text-[0.6875rem]',
        '3xl': 'px-1 text-xs',
      } satisfies Record<ChipSize, string>,
    },
    defaultVariants: { size: chipDefaults.size },
  },
)
