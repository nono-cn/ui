import { cva } from 'class-variance-authority'
import { emptyDefaults } from '@/components/Empty/constants'
import type { EmptySize, EmptyVariant } from '@/components/Empty/types'

export const emptyVariants = cva(
  'relative flex w-full min-w-0 flex-col items-center justify-center gap-4 rounded-xl border border-transparent p-4 text-center sm:p-6 lg:p-8',
  {
    variants: {
      variant: {
        solid: 'bg-foreground text-background',
        outline: 'border-border bg-background',
        soft: 'bg-muted/50',
        subtle: 'border-border bg-muted/50',
        plain: '',
      } satisfies Record<EmptyVariant, string>,
    },
    defaultVariants: { variant: emptyDefaults.variant },
  },
)

export const emptyHeaderVariants = cva('flex max-w-sm flex-col items-center gap-2 text-center')

export const emptyMediaVariants = cva(
  'mb-2 flex shrink-0 items-center justify-center overflow-hidden rounded-full border *:flex *:size-full *:items-center *:justify-center',
  {
    variants: {
      variant: {
        solid: 'border-background/20',
        outline: 'border-border',
        soft: 'border-border',
        subtle: 'border-border',
        plain: 'border-border',
      } satisfies Record<EmptyVariant, string>,
      size: {
        xs: 'size-8 [&_svg]:size-4',
        sm: 'size-9 [&_svg]:size-4.5',
        md: 'size-10 [&_svg]:size-5',
        lg: 'size-11 [&_svg]:size-5.5',
        xl: 'size-12 [&_svg]:size-6',
      } satisfies Record<EmptySize, string>,
    },
    defaultVariants: { variant: emptyDefaults.variant, size: emptyDefaults.size },
  },
)

export const emptyLabelVariants = cva('font-medium text-pretty', {
  variants: {
    variant: {
      solid: 'text-background',
      outline: 'text-foreground',
      soft: 'text-foreground',
      subtle: 'text-foreground',
      plain: 'text-foreground',
    } satisfies Record<EmptyVariant, string>,
    size: {
      xs: 'text-sm',
      sm: 'text-sm',
      md: 'text-base',
      lg: 'text-base',
      xl: 'text-lg',
    } satisfies Record<EmptySize, string>,
  },
  defaultVariants: { variant: emptyDefaults.variant, size: emptyDefaults.size },
})

export const emptyDescriptionVariants = cva('text-center text-balance', {
  variants: {
    variant: {
      solid: 'text-background/70',
      outline: 'text-muted-foreground',
      soft: 'text-muted-foreground',
      subtle: 'text-muted-foreground',
      plain: 'text-muted-foreground',
    } satisfies Record<EmptyVariant, string>,
    size: {
      xs: 'text-xs',
      sm: 'text-xs',
      md: 'text-sm',
      lg: 'text-sm',
      xl: 'text-base',
    } satisfies Record<EmptySize, string>,
  },
  defaultVariants: { variant: emptyDefaults.variant, size: emptyDefaults.size },
})

export const emptyContentVariants = cva(
  'flex w-full max-w-sm min-w-0 flex-wrap items-center justify-center gap-2',
)
