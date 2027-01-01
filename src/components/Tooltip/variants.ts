import { cva } from 'class-variance-authority'

export const tooltipContentVariants = cva([
  'flex max-w-[min(16rem,var(--available-width))] items-center gap-1.5 rounded-md',
  'border border-border bg-popover px-2 py-1 text-xs text-balance text-popover-foreground shadow-md',
])
