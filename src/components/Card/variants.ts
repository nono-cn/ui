import { cva } from 'class-variance-authority'

export const cardVariants = cva(
  'flex w-full min-w-0 flex-col divide-y divide-border overflow-hidden rounded-xl border border-border bg-card text-card-foreground shadow-xs',
)

export const cardHeaderVariants = cva('grid auto-rows-min items-start gap-y-1.5 p-6', {
  variants: {
    actions: {
      true: 'grid-cols-[1fr_auto] gap-x-4',
      false: 'grid-cols-1',
    },
  },
  defaultVariants: { actions: false },
})

export const cardLabelVariants = cva(
  'col-start-1 text-base leading-none font-semibold font-(family-name:--font-heading) [text-transform:var(--heading-transform)]',
)

export const cardDescriptionVariants = cva('col-start-1 text-sm text-muted-foreground')

export const cardActionsVariants = cva(
  'col-start-2 row-span-2 row-start-1 flex items-center gap-2 self-start justify-self-end',
)

export const cardBodyVariants = cva('min-w-0 p-6')

export const cardFooterVariants = cva('flex items-center gap-2 bg-muted/50 px-6 py-4')
