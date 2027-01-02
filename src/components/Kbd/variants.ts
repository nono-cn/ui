import { cva } from 'class-variance-authority'
import { kbdDefaults } from '@/components/Kbd/constants'
import type { KbdSize, KbdVariant } from '@/components/Kbd/types'

export const kbdVariants = cva(
  'inline-flex w-fit shrink-0 items-center justify-center gap-1 rounded-md border px-1 align-middle font-mono font-medium whitespace-nowrap uppercase',
  {
    variants: {
      size: {
        sm: 'h-4 min-w-4 text-[0.625rem] [&_svg]:size-3',
        md: 'h-5 min-w-5 text-[0.6875rem] [&_svg]:size-3.5',
        lg: 'h-6 min-w-6 text-xs [&_svg]:size-4',
      } satisfies Record<KbdSize, string>,
      variant: {
        solid: 'border-transparent bg-(--kbd-color) text-(--kbd-color-foreground)',
        outline: 'border-(--kbd-color-text)/40 bg-transparent text-(--kbd-color-text)',
        soft: 'border-transparent bg-(--kbd-color)/10 text-(--kbd-color-text)',
        subtle: 'border-(--kbd-color-text)/20 bg-(--kbd-color)/10 text-(--kbd-color-text)',
      } satisfies Record<KbdVariant, string>,
    },
    defaultVariants: {
      size: kbdDefaults.size,
      variant: kbdDefaults.variant,
    },
  },
)
