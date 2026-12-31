import { cva } from 'class-variance-authority'
import { checkboxDefaults } from '@/components/Checkbox/constants'
import type { CheckboxSize } from '@/components/Checkbox/types'

export const checkboxVariants = cva([
  'inline-flex w-fit cursor-pointer items-center align-middle',
  'transition-[background-color,border-color,box-shadow]',
])

export const checkboxControlVariants = cva(
  [
    'cursor-[inherit]',
    'rounded-sm border border-input bg-background',
    'transition-[background-color,border-color,box-shadow] outline-none',
    'data-checked:border-(--checkbox-color) data-checked:bg-(--checkbox-color)',
    'data-indeterminate:border-(--checkbox-color) data-indeterminate:bg-(--checkbox-color)',
    'focus-visible:border-(--checkbox-color-text) focus-visible:ring-[3px] focus-visible:ring-(--checkbox-color-text)/30',
  ],
  {
    variants: {
      size: {
        xs: 'size-3',
        sm: 'size-3.5',
        md: 'size-4',
        lg: 'size-4.5',
        xl: 'size-5',
      } satisfies Record<CheckboxSize, string>,
    },
    defaultVariants: { size: checkboxDefaults.size },
  },
)

export const checkboxIndicatorVariants = cva([
  'flex size-full items-center justify-center text-(--checkbox-color-foreground)',
  'transition-[opacity,scale]',
  'data-starting-style:scale-50 data-starting-style:opacity-0',
  'data-ending-style:scale-50 data-ending-style:opacity-0',
])

export const checkboxIconVariants = cva('size-[85%]')
