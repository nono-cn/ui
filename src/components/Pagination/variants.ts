import { cva } from 'class-variance-authority'
import { paginationDefaults } from '@/components/Pagination/constants'
import type { ButtonSize } from '@/components/Button/types'

export const paginationListVariants = cva('flex flex-wrap items-center gap-1')

export const paginationLinkVariants = cva('tabular-nums', {
  variants: {
    size: {
      xs: 'min-w-7 px-1',
      sm: 'min-w-8 px-1.5',
      md: 'min-w-9 px-2',
      lg: 'min-w-10 px-2.5',
      xl: 'min-w-11 px-3',
    } satisfies Record<ButtonSize, string>,
  },
  defaultVariants: { size: paginationDefaults.size },
})

export const paginationEllipsisVariants = cva(
  'inline-flex shrink-0 items-center justify-center text-muted-foreground',
  {
    variants: {
      size: {
        xs: 'size-7',
        sm: 'size-8',
        md: 'size-9',
        lg: 'size-10',
        xl: 'size-11',
      } satisfies Record<ButtonSize, string>,
    },
    defaultVariants: { size: paginationDefaults.size },
  },
)

export const paginationIconVariants = cva('shrink-0', {
  variants: {
    size: {
      xs: 'size-3',
      sm: 'size-4',
      md: 'size-5',
      lg: 'size-6',
      xl: 'size-7',
    } satisfies Record<ButtonSize, string>,
    step: {
      true: 'rtl:-scale-x-100',
      false: '',
    },
  },
  defaultVariants: { size: paginationDefaults.size, step: false },
})
