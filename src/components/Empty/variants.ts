import { cva } from 'class-variance-authority'
import { emptyDefaults } from '@/components/Empty/constants'
import type { EmptySize, EmptyVariant } from '@/components/Empty/types'

export const emptyVariants = cva(
  'relative flex w-full min-w-0 flex-1 flex-col items-center justify-center rounded-xl border border-transparent text-center',
  {
    variants: {
      variant: {
        plain: '',
        outline: 'border-dashed border-border',
        soft: 'bg-muted/50',
        subtle: 'border-border bg-muted/50',
      } satisfies Record<EmptyVariant, string>,
      size: {
        xs: 'gap-3 p-4',
        sm: 'gap-4 p-6',
        md: 'gap-5 p-8',
        lg: 'gap-6 p-10',
        xl: 'gap-6 p-12',
      } satisfies Record<EmptySize, string>,
    },
    defaultVariants: { variant: emptyDefaults.variant, size: emptyDefaults.size },
  },
)

export const emptyHeaderVariants = cva('flex max-w-sm flex-col items-center gap-2 text-center')

export const emptyMediaVariants = cva('mb-2 flex shrink-0 items-center justify-center', {
  variants: {
    icon: {
      true: 'rounded-lg text-foreground',
      false: '',
    },
    variant: {
      plain: '',
      outline: '',
      soft: '',
      subtle: '',
    } satisfies Record<EmptyVariant, string>,
    size: {
      xs: '',
      sm: '',
      md: '',
      lg: '',
      xl: '',
    } satisfies Record<EmptySize, string>,
  },
  compoundVariants: [
    { icon: true, variant: ['plain', 'outline'], class: 'bg-muted' },
    { icon: true, variant: ['soft', 'subtle'], class: 'bg-background' },
    ...(
      [
        ['xs', 'size-8 [&_svg]:size-4'],
        ['sm', 'size-9 [&_svg]:size-4.5'],
        ['md', 'size-10 [&_svg]:size-5'],
        ['lg', 'size-11 [&_svg]:size-5.5'],
        ['xl', 'size-12 [&_svg]:size-6'],
      ] satisfies [EmptySize, string][]
    ).map(([size, sizeClass]) => ({ icon: true, size, class: sizeClass })),
  ],
  defaultVariants: { icon: false, variant: emptyDefaults.variant, size: emptyDefaults.size },
})

export const emptyLabelVariants = cva('font-medium text-pretty text-foreground', {
  variants: {
    size: {
      xs: 'text-sm',
      sm: 'text-sm',
      md: 'text-base',
      lg: 'text-base',
      xl: 'text-lg',
    } satisfies Record<EmptySize, string>,
  },
  defaultVariants: { size: emptyDefaults.size },
})

export const emptyDescriptionVariants = cva(
  'text-center text-balance text-muted-foreground [&_a]:underline [&_a]:underline-offset-4 [&_a:hover]:text-foreground',
  {
    variants: {
      size: {
        xs: 'text-xs',
        sm: 'text-xs',
        md: 'text-sm',
        lg: 'text-sm',
        xl: 'text-base',
      } satisfies Record<EmptySize, string>,
    },
    defaultVariants: { size: emptyDefaults.size },
  },
)

export const emptyContentVariants = cva(
  'flex w-full max-w-sm min-w-0 flex-wrap items-center justify-center gap-2',
)
