import { cva } from 'class-variance-authority'

export const cardVariants = cva(
  '[--card-spacing:--spacing(6)] flex w-full flex-col gap-(--card-spacing) overflow-hidden rounded-xl border border-border bg-card py-(--card-spacing) text-card-foreground shadow-xs',
  {
    variants: {
      media: {
        true: 'pt-0',
        false: '',
      },
      footer: {
        true: 'pb-0',
        false: '',
      },
    },
    defaultVariants: { media: false, footer: false },
  },
)

export const cardMediaVariants = cva('[&>img]:w-full [&>img]:object-cover')

export const cardHeaderVariants = cva('flex flex-col gap-1.5 px-(--card-spacing)')

export const cardLabelVariants = cva(
  'text-base/snug font-semibold font-(family-name:--font-heading) [text-transform:var(--heading-transform)]',
)

export const cardDescriptionVariants = cva('text-sm text-muted-foreground')

export const cardContentVariants = cva('px-(--card-spacing)')

export const cardFooterVariants = cva(
  'flex items-center gap-2 border-t border-border bg-muted/50 p-(--card-spacing)',
)
