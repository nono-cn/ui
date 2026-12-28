import { cva } from 'class-variance-authority'
import { fieldDefaults } from '@/components/Field/constants'
import type { FieldSize } from '@/components/Field/types'

const textSizes = {
  xs: 'text-xs',
  sm: 'text-xs',
  md: 'text-sm',
  lg: 'text-sm',
  xl: 'text-base',
} satisfies Record<FieldSize, string>

export const fieldVariants = cva('grid w-full gap-1.5')

export const fieldHeaderVariants = cva('flex items-center gap-2')

export const fieldLabelVariants = cva(
  'flex items-center gap-2 font-semibold text-foreground select-none',
  {
    variants: { size: textSizes },
    defaultVariants: { size: fieldDefaults.size },
  },
)

export const fieldHintVariants = cva('ms-auto text-muted-foreground', {
  variants: { size: textSizes },
  defaultVariants: { size: fieldDefaults.size },
})

export const fieldDescriptionVariants = cva('text-muted-foreground', {
  variants: { size: textSizes },
  defaultVariants: { size: fieldDefaults.size },
})

export const fieldContainerVariants = cva('relative')

export const fieldErrorVariants = cva('text-error empty:hidden', {
  variants: { size: textSizes },
  defaultVariants: { size: fieldDefaults.size },
})
