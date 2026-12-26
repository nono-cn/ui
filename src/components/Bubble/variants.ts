import { cva } from 'class-variance-authority'
import { bubbleDefaults } from '@/components/Bubble/constants'
import type {
  BubbleAlign,
  BubbleReactionsAlign,
  BubbleReactionsSide,
  BubbleVariant,
} from '@/components/Bubble/types'

export const bubbleVariants = cva('flex w-fit max-w-[80%] flex-col', {
  variants: {
    align: {
      start: 'me-auto items-start',
      end: 'ms-auto items-end',
    } satisfies Record<BubbleAlign, string>,
  },
  defaultVariants: { align: bubbleDefaults.align },
})

export const bubbleContentVariants = cva(
  [
    'max-w-full rounded-2xl border px-3 py-2 text-start text-sm break-words outline-none',
    'focus-visible:border-(--bubble-color-text) focus-visible:ring-[3px] focus-visible:ring-(--bubble-color-text)/30',
    'disabled:cursor-not-allowed disabled:opacity-50 aria-disabled:cursor-not-allowed aria-disabled:opacity-50',
    'pressable:cursor-pointer pressable:transition-[color,background-color,border-color,box-shadow]',
  ],
  {
    variants: {
      variant: {
        solid: [
          'border-transparent bg-(--bubble-color) text-(--bubble-color-foreground)',
          'pressable:hover:bg-(--bubble-color)/90 pressable:active:bg-(--bubble-color)/80',
        ],
        outline: [
          'border-(--bubble-color-text)/40 bg-transparent text-(--bubble-color-text)',
          'pressable:hover:bg-(--bubble-color)/10 pressable:active:bg-(--bubble-color)/20',
        ],
        subtle: [
          'border-(--bubble-color-text)/20 bg-(--bubble-color)/10 text-(--bubble-color-text)',
          'pressable:hover:bg-(--bubble-color)/15 pressable:active:bg-(--bubble-color)/25',
        ],
        soft: [
          'border-transparent bg-(--bubble-color)/10 text-(--bubble-color-text)',
          'pressable:hover:bg-(--bubble-color)/20 pressable:active:bg-(--bubble-color)/30',
        ],
        plain: [
          'rounded-none border-transparent bg-transparent p-0 text-(--bubble-color-text)',
          'pressable:hover:bg-(--bubble-color)/10 pressable:active:bg-(--bubble-color)/20',
        ],
      } satisfies Record<BubbleVariant, string[]>,
    },
    defaultVariants: { variant: bubbleDefaults.variant },
  },
)

export const bubbleReactionsVariants = cva(
  [
    'z-10 inline-flex min-h-6 items-center gap-1 rounded-full border border-border bg-card px-2 text-xs whitespace-nowrap text-card-foreground shadow-xs ring-2 ring-card',
    'has-[button]:p-0',
  ],
  {
    variants: {
      side: {
        top: 'order-first -mb-2',
        bottom: '-mt-2',
      } satisfies Record<BubbleReactionsSide, string>,
      align: {
        start: 'ms-3 self-start',
        end: 'me-3 self-end',
      } satisfies Record<BubbleReactionsAlign, string>,
      variant: {
        solid: '',
        outline: '',
        subtle: '',
        soft: '',
        plain: 'my-0',
      } satisfies Record<BubbleVariant, string>,
    },
    defaultVariants: {
      side: bubbleDefaults.reactionsSide,
      align: bubbleDefaults.reactionsAlign,
      variant: bubbleDefaults.variant,
    },
  },
)
