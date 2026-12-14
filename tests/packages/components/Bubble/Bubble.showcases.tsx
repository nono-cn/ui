import {
  Bubble,
  bubbleAligns,
  bubbleReactionsAligns,
  bubbleReactionsSides,
  bubbleVariantNames,
  themeColors,
} from '@nono/ui'
import { defineShowcases, type Showcase } from '@test/shared/showcases'
import { slot } from '@test/shared/slots'

const text = 'Can you send me the report?'
const reactions = { reactions: slot('reactions') }

export default defineShowcases(Bubble, [
  // Default
  ['default', { props: { text } }],
  // Variant
  ...bubbleVariantNames.map((variant): Showcase => [
    `with variant ${variant}`,
    { props: { text, variant } },
  ]),
  ['with variant unknown', { props: { text, variant: 'ghost' } }],
  // Color
  ...themeColors.map((color): Showcase => [`with color ${color}`, { props: { text, color } }]),
  ['with color custom token', { props: { text, color: 'custom' } }],
  ['with color not a token', { props: { text, color: '#db2777' } }],
  // Align
  ...bubbleAligns.map((align): Showcase => [`with align ${align}`, { props: { text, align } }]),
  ['with align unknown', { props: { text, align: 'center' } }],
  // ReactionsSide
  ...bubbleReactionsSides.map((reactionsSide): Showcase => [
    `with reactionsSide ${reactionsSide}`,
    { props: { text, reactionsSide }, slots: reactions },
  ]),
  ['with reactionsSide unknown', { props: { text, reactionsSide: 'left' }, slots: reactions }],
  // ReactionsAlign
  ...bubbleReactionsAligns.map((reactionsAlign): Showcase => [
    `with reactionsAlign ${reactionsAlign}`,
    { props: { text, reactionsAlign }, slots: reactions },
  ]),
  ['with reactionsAlign unknown', { props: { text, reactionsAlign: 'center' }, slots: reactions }],
  // As
  ['with as button', { props: { text, as: 'button', type: 'button' } }],
  // Slots
  [
    'with default slot (text prop is ignored)',
    { props: { text }, slots: { default: slot('default') } },
  ],
  ['with default slot', { slots: { default: slot('default') } }],
  ['with reactions slot', { props: { text }, slots: reactions }],
])
