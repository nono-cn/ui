import { describe } from 'vitest'
import {
  Bubble,
  bubbleAligns,
  bubbleReactionsAligns,
  bubbleReactionsAttrsExclude,
  bubbleReactionsSides,
  bubbleRootAttrsExclude,
  bubbleVariantNames,
  themeColors,
} from '@nono/ui'
import type { Showcase } from '@test/shared/showcases'
import { snapshotShowcases } from '@test/shared/snapshots'
import { slot } from '@test/shared/slots'
import { attrsTests, uiTests } from '@test/shared/ui'

const text = 'Can you send me the report?'
const reactions = { reactions: slot('reactions') }

const viewBubble = (props: Record<string, unknown> = {}) => (
  <Bubble text="Message" {...props}>
    {{ reactions: slot('reactions') }}
  </Bubble>
)

describe('Bubble', () => {
  describe('showcases', () => {
    snapshotShowcases(Bubble, [
      // Base
      ['every bubble', { props: { text } }],
      // Prop text
      ['with text', { props: { text } }],
      ['with text empty', {}],
      // Prop variant
      ...bubbleVariantNames.map((variant): Showcase => [
        `with variant ${variant}`,
        { props: { text, variant } },
      ]),
      ['with variant unknown', { props: { text, variant: 'ghost' } }],
      // Prop color
      ...themeColors.map((color): Showcase => [`with color ${color}`, { props: { text, color } }]),
      ['with color custom token', { props: { text, color: 'custom' } }],
      ['with color not a token', { props: { text, color: '#db2777' } }],
      // Prop align
      ...bubbleAligns.map((align): Showcase => [`with align ${align}`, { props: { text, align } }]),
      ['with align unknown', { props: { text, align: 'center' } }],
      // Prop reactionsSide
      ...bubbleReactionsSides.map((reactionsSide): Showcase => [
        `with reactionsSide ${reactionsSide}`,
        { props: { text, reactionsSide }, slots: reactions },
      ]),
      ['with reactionsSide unknown', { props: { text, reactionsSide: 'left' }, slots: reactions }],
      // Prop reactionsAlign
      ...bubbleReactionsAligns.map((reactionsAlign): Showcase => [
        `with reactionsAlign ${reactionsAlign}`,
        { props: { text, reactionsAlign }, slots: reactions },
      ]),
      [
        'with reactionsAlign unknown',
        { props: { text, reactionsAlign: 'center' }, slots: reactions },
      ],
      // Prop as
      ['with as button', { props: { text, as: 'button', type: 'button' } }],
      // Slot default
      ['with default slot', { props: { text }, slots: { default: slot('default') } }],
      // Slot reactions
      ['with reactions slot', { props: { text }, slots: reactions }],
    ])
  })

  describe('behaviors', () => {
    uiTests({
      name: 'bubble',
      nodes: ['root', 'content', 'reactions'],
      render: viewBubble,
      kept: { root: bubbleRootAttrsExclude, reactions: bubbleReactionsAttrsExclude },
    })
    attrsTests({ name: 'bubble', node: 'content', render: viewBubble })
  })
})
