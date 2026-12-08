import { cva } from 'class-variance-authority'
import { bubbleDefaults } from '@/components/Bubble/constants'
import type {
  BubbleAlign,
  BubbleReactionsAlign,
  BubbleReactionsSide,
  BubbleVariant,
} from '@/components/Bubble/types'

export const bubbleVariants = cva('relative flex w-fit min-w-0 flex-col', {
  variants: {
    variant: {
      solid: 'max-w-[80%]',
      outline: 'max-w-[80%]',
      subtle: 'max-w-[80%]',
      soft: 'max-w-[80%]',
      plain: 'max-w-full',
    } satisfies Record<BubbleVariant, string>,
    align: {
      start: 'me-auto',
      end: 'ms-auto',
    } satisfies Record<BubbleAlign, string>,
    reactions: {
      none: '',
      top: 'pt-4',
      bottom: 'pb-4',
    } satisfies Record<BubbleReactionsSide | 'none', string>,
  },
  defaultVariants: {
    variant: bubbleDefaults.variant,
    align: bubbleDefaults.align,
    reactions: 'none',
  },
})

export const bubbleContentVariants = cva(
  'rounded-2xl border px-3 py-2 text-start text-sm break-words',
  {
    variants: {
      variant: {
        solid: 'border-transparent bg-(--bubble-color) text-(--bubble-color-foreground)',
        outline: 'border-(--bubble-color-text)/40 bg-transparent text-(--bubble-color-text)',
        subtle: 'border-(--bubble-color-text)/20 bg-(--bubble-color)/10 text-(--bubble-color-text)',
        soft: 'border-transparent bg-(--bubble-color)/10 text-(--bubble-color-text)',
        plain: 'rounded-none border-transparent bg-transparent p-0 text-(--bubble-color-text)',
      } satisfies Record<BubbleVariant, string>,
      interactive: {
        true: [
          'cursor-pointer transition-[color,background-color,border-color,box-shadow] outline-none',
          'focus-visible:border-(--bubble-color-text) focus-visible:ring-[3px] focus-visible:ring-(--bubble-color-text)/30',
        ],
        false: '',
      },
    },
    compoundVariants: [
      {
        variant: 'solid',
        interactive: true,
        class: 'hover:bg-(--bubble-color)/90 active:bg-(--bubble-color)/80',
      },
      {
        variant: 'outline',
        interactive: true,
        class: 'hover:bg-(--bubble-color)/10 active:bg-(--bubble-color)/20',
      },
      {
        variant: 'subtle',
        interactive: true,
        class: 'hover:bg-(--bubble-color)/15 active:bg-(--bubble-color)/25',
      },
      {
        variant: 'soft',
        interactive: true,
        class: 'hover:bg-(--bubble-color)/20 active:bg-(--bubble-color)/30',
      },
      {
        variant: 'plain',
        interactive: true,
        class: 'hover:bg-(--bubble-color)/10 active:bg-(--bubble-color)/20',
      },
    ],
    defaultVariants: {
      variant: bubbleDefaults.variant,
      interactive: false,
    },
  },
)

export const bubbleReactionsVariants = cva(
  [
    'absolute z-10 inline-flex min-h-6 items-center gap-1 rounded-full border border-border bg-card px-2 text-xs whitespace-nowrap text-card-foreground shadow-xs ring-2 ring-card',
    'has-[button]:p-0',
  ],
  {
    variants: {
      /* The root pads 1rem for the reactions, so they overlap the content by 0.5rem at any height. */
      side: {
        top: 'bottom-[calc(100%-1.5rem)]',
        bottom: 'top-[calc(100%-1.5rem)]',
      } satisfies Record<BubbleReactionsSide, string>,
      align: {
        start: 'start-3',
        end: 'end-3',
      } satisfies Record<BubbleReactionsAlign, string>,
    },
    defaultVariants: {
      side: bubbleDefaults.reactionsSide,
      align: bubbleDefaults.reactionsAlign,
    },
  },
)
