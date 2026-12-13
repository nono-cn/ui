import {
  Bubble,
  bubbleAligns,
  bubbleReactionsAligns,
  bubbleReactionsSides,
  bubbleVariantNames,
  themeColors,
  type BubbleAlign,
  type BubbleReactionsAlign,
  type BubbleReactionsSide,
  type BubbleVariant,
} from '@nono/ui'
import { defineShowcases, type Showcase } from '@test/shared/showcases'
import { slot } from '@test/shared/slots'

const text = 'Can you send me the report?'
const reactions = { reactions: slot('reactions') }

const variantExpected: Record<BubbleVariant, string[]> = {
  solid: [
    'rounded and padded (rounded-2xl px-3 py-2)',
    'no visible border',
    'filled with the color (bg-(--bubble-color))',
    'text in the foreground color (--bubble-color-foreground)',
    'up to 80% of the row wide (max-w-[80%])',
  ],
  outline: [
    'rounded and padded (rounded-2xl px-3 py-2)',
    'border in the color at 40% (border-(--bubble-color-text)/40)',
    'no background',
    'text in the color (--bubble-color-text)',
    'up to 80% of the row wide (max-w-[80%])',
  ],
  subtle: [
    'rounded and padded (rounded-2xl px-3 py-2)',
    'border in the color at 20% (border-(--bubble-color-text)/20)',
    'background in the color at 10% (bg-(--bubble-color)/10)',
    'text in the color (--bubble-color-text)',
    'up to 80% of the row wide (max-w-[80%])',
  ],
  soft: [
    'rounded and padded (rounded-2xl px-3 py-2)',
    'no visible border',
    'background in the color at 10% (bg-(--bubble-color)/10)',
    'text in the color (--bubble-color-text)',
    'up to 80% of the row wide (max-w-[80%])',
  ],
  plain: [
    'square corners and no padding (rounded-none p-0)',
    'no visible border',
    'no background',
    'text in the color (--bubble-color-text)',
    'up to the full row wide (max-w-full)',
  ],
}

const alignExpected: Record<BubbleAlign, string[]> = {
  start: ['at the start of the row (me-auto)', 'marked as start (data-align="start")'],
  end: ['at the end of the row (ms-auto)', 'marked as end (data-align="end")'],
}

const reactionsSideExpected: Record<BubbleReactionsSide, string[]> = {
  top: [
    'room for the reactions above the content (pt-4)',
    'reactions overlap the top edge (bottom-[calc(100%-1.5rem)])',
    'marked as top (data-side="top")',
  ],
  bottom: [
    'room for the reactions below the content (pb-4)',
    'reactions overlap the bottom edge (top-[calc(100%-1.5rem)])',
    'marked as bottom (data-side="bottom")',
  ],
}

const reactionsAlignExpected: Record<BubbleReactionsAlign, string[]> = {
  start: ['reactions near the start corner (start-3)', 'marked as start (data-align="start")'],
  end: ['reactions near the end corner (end-3)', 'marked as end (data-align="end")'],
}

export default defineShowcases(Bubble, [
  // Default
  [
    'default',
    { props: { text } },
    [
      'the text in a div',
      'soft variant',
      'primary color',
      'start align',
      'no reactions node and no room for them',
      'long words wrap (break-words)',
    ],
  ],
  // Variant
  ...bubbleVariantNames.map((variant): Showcase => [
    `with variant ${variant}`,
    { props: { text, variant } },
    variantExpected[variant],
  ]),
  ['with variant unknown', { props: { text, variant: 'ghost' } }, ['falls back to soft']],
  // Color
  ...themeColors.map((color): Showcase => [
    `with color ${color}`,
    { props: { text, color } },
    [`bubble in ${color} (--${color})`],
  ]),
  [
    'with color custom token',
    { props: { text, color: 'custom' } },
    [
      'bubble in your own token (--custom, --custom-foreground, --custom-text)',
      'primary where the token is not defined',
    ],
  ],
  ['with color not a token', { props: { text, color: '#db2777' } }, ['falls back to primary']],
  // Align
  ...bubbleAligns.map((align): Showcase => [
    `with align ${align}`,
    { props: { text, align } },
    alignExpected[align],
  ]),
  ['with align unknown', { props: { text, align: 'center' } }, ['falls back to start']],
  // ReactionsSide
  ...bubbleReactionsSides.map((reactionsSide): Showcase => [
    `with reactionsSide ${reactionsSide}`,
    { props: { text, reactionsSide }, slots: reactions },
    reactionsSideExpected[reactionsSide],
  ]),
  [
    'with reactionsSide unknown',
    { props: { text, reactionsSide: 'left' }, slots: reactions },
    ['falls back to bottom'],
  ],
  // ReactionsAlign
  ...bubbleReactionsAligns.map((reactionsAlign): Showcase => [
    `with reactionsAlign ${reactionsAlign}`,
    { props: { text, reactionsAlign }, slots: reactions },
    reactionsAlignExpected[reactionsAlign],
  ]),
  [
    'with reactionsAlign unknown',
    { props: { text, reactionsAlign: 'center' }, slots: reactions },
    ['falls back to end'],
  ],
  // As
  [
    'with as button',
    { props: { text, as: 'button', type: 'button' } },
    [
      'the bubble is a button',
      'attrs reach it (type="button")',
      'pressable: pointer cursor and a stronger background on hover and press (pressable:)',
      'focus ring in the color at 30% (ring-(--bubble-color-text)/30)',
    ],
  ],
  // Slots
  [
    'with default slot (text prop is ignored)',
    { props: { text }, slots: { default: slot('default') } },
    ['slot content in place of the text'],
  ],
  [
    'with default slot',
    { slots: { default: slot('default') } },
    ['slot content in place of the text'],
  ],
  [
    'with reactions slot',
    { props: { text }, slots: reactions },
    ['slot content in a pill on the bottom end edge of the bubble'],
  ],
])
