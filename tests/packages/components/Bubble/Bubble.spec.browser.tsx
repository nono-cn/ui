import { partAttrs } from '@ui-sdk/core/testing'
import { describe, expect, it } from 'vitest'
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
import { bubble } from '@/components/Bubble/anatomy'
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
      // Default
      ['every bubble', { props: { text } }],
      // Text
      ['with text', { props: { text } }],
      ['with text empty', {}],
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
      [
        'with reactionsAlign unknown',
        { props: { text, reactionsAlign: 'center' }, slots: reactions },
      ],
      // As
      ['with as button', { props: { text, as: 'button', type: 'button' } }],
      // Slots
      ['with default slot', { props: { text }, slots: { default: slot('default') } }],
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

  describe('anatomy', () => {
    it('root is at the start by default', () => {
      expect(partAttrs(bubble({ id: 'bubble' }).part('root', {}))['data-align']).toBe('start')
    })

    it('reactions are at the end of the bottom edge by default', () => {
      const attrs = partAttrs(bubble({ id: 'bubble' }).part('reactions', {}))

      expect(attrs['data-side']).toBe('bottom')
      expect(attrs['data-align']).toBe('end')
    })
  })
})
