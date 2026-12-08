import { cva } from 'class-variance-authority'
import { kbdDefaults } from '@/components/Kbd/constants'
import type { KbdSize, KbdVariant } from '@/components/Kbd/types'

export const kbdVariants = cva(
  'inline-flex w-fit items-center justify-center gap-1 rounded-sm border font-mono font-medium uppercase',
  {
    variants: {
      size: {
        sm: 'h-4 min-w-4 px-1 text-[10px]',
        md: 'h-5 min-w-5 px-1 text-[11px]',
        lg: 'h-6 min-w-6 px-1 text-xs',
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
