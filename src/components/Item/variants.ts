import { cva } from 'class-variance-authority'
import { itemDefaults } from '@/components/Item/constants'
import type { ItemSize, ItemVariant } from '@/components/Item/types'

export const itemVariants = cva(
  [
    'relative flex w-full min-w-0 items-center rounded-md border border-transparent text-start break-words text-foreground outline-none transition-[background-color,box-shadow]',
    'focus-visible:ring-[3px] focus-visible:ring-neutral/30',
    'disabled:cursor-not-allowed disabled:opacity-50 aria-disabled:cursor-not-allowed aria-disabled:opacity-50',
    'pressable:cursor-pointer',
  ],
  {
    variants: {
      variant: {
        plain: '',
        outline: 'border-border',
        soft: 'bg-muted/50',
        subtle: 'border-border bg-muted/50',
      } satisfies Record<ItemVariant, string>,
      size: {
        xs: 'gap-2 px-2.5 py-1.5 text-xs',
        sm: 'gap-2.5 px-3 py-2 text-sm',
        md: 'gap-3 px-4 py-3 text-sm',
        lg: 'gap-4 p-4 text-base',
        xl: 'gap-4 p-5 text-lg',
      } satisfies Record<ItemSize, string>,
    },
    compoundVariants: [
      { variant: ['plain', 'outline'], class: 'pressable:hover:bg-muted/50' },
      { variant: ['soft', 'subtle'], class: 'pressable:hover:bg-muted' },
    ],
    defaultVariants: {
      variant: itemDefaults.variant,
      size: itemDefaults.size,
    },
  },
)

export const itemMediaVariants = cva('flex shrink-0 items-center justify-center', {
  variants: {
    icon: {
      true: 'rounded-md border border-border bg-muted text-foreground',
      false: '',
    },
    size: {
      xs: '',
      sm: '',
      md: '',
      lg: '',
      xl: '',
    } satisfies Record<ItemSize, string>,
    top: {
      true: 'self-start',
      false: '',
    },
  },
  compoundVariants: (
    [
      ['xs', 'size-6'],
      ['sm', 'size-7'],
      ['md', 'size-8'],
      ['lg', 'size-10'],
      ['xl', 'size-12'],
    ] satisfies [ItemSize, string][]
  ).map(([size, sizeClass]) => ({ icon: true, size, class: sizeClass })),
  defaultVariants: { icon: false, size: itemDefaults.size, top: false },
})

export const itemIconVariants = cva('', {
  variants: {
    size: {
      xs: 'size-3.5',
      sm: 'size-4',
      md: 'size-4',
      lg: 'size-5',
      xl: 'size-6',
    } satisfies Record<ItemSize, string>,
  },
  defaultVariants: { size: itemDefaults.size },
})

export const itemContentVariants = cva('flex min-w-0 flex-1 flex-col gap-0.5')

export const itemLabelVariants = cva('leading-snug font-medium')

export const itemDescriptionVariants = cva('line-clamp-2 text-muted-foreground text-pretty')

export const itemActionsVariants = cva('flex shrink-0 items-center gap-2')
