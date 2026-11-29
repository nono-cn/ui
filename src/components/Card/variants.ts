import { cva } from 'class-variance-authority'
import { cardDefaults } from '@/components/Card/constants'
import type { CardVariant } from '@/components/Card/types'

export const cardVariants = cva(
  'flex w-full min-w-0 flex-col divide-y divide-border rounded-xl border border-transparent text-card-foreground',
  {
    variants: {
      variant: {
        solid: 'bg-muted',
        soft: 'bg-muted/50',
        subtle: 'border-border bg-muted/50',
        outline: 'border-border bg-background',
      } satisfies Record<CardVariant, string>,
    },
    defaultVariants: { variant: cardDefaults.variant },
  },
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

export const cardLabelVariants = cva('col-start-1 text-base font-semibold tracking-tight')

export const cardDescriptionVariants = cva('col-start-1 text-sm text-muted-foreground')

export const cardActionsVariants = cva(
  'col-start-2 row-span-2 row-start-1 flex items-center gap-2 self-start justify-self-end',
)

export const cardBodyVariants = cva('min-w-0 p-6')

export const cardFooterVariants = cva('flex items-center gap-2 p-6')
