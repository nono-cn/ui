import { cva } from 'class-variance-authority'

export const checkboxVariants = cva([
  'inline-flex w-fit cursor-pointer items-center align-middle',
  'transition-[background-color,border-color,box-shadow]',
])

export const checkboxControlVariants = cva([
  'size-4 cursor-[inherit]',
  'rounded-sm border border-input bg-background',
  'transition-[background-color,border-color,box-shadow] outline-none',
  'data-checked:border-(--checkbox-color) data-checked:bg-(--checkbox-color)',
  'data-indeterminate:border-(--checkbox-color) data-indeterminate:bg-(--checkbox-color)',
  'focus-visible:border-(--checkbox-color-text) focus-visible:ring-[3px] focus-visible:ring-(--checkbox-color-text)/30',
])

export const checkboxIndicatorVariants = cva([
  'flex size-full items-center justify-center text-(--checkbox-color-foreground)',
  'transition-[opacity,scale]',
  'data-starting-style:scale-50 data-starting-style:opacity-0',
  'data-ending-style:scale-50 data-ending-style:opacity-0',
])

export const checkboxIconVariants = cva('size-[85%]')
