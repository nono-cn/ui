import { cva } from 'class-variance-authority'

export const labelVariants = cva(
  'inline-flex w-fit items-center gap-2 text-sm font-semibold text-foreground [baseline-source:last]',
)
