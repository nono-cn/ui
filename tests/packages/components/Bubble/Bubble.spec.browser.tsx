import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import type { VNodeChild } from 'vue'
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
import { attrsTests, uiTests } from '@test/shared/ui'

type Slots = Record<string, () => VNodeChild>
type Case = [name: string, options: { props?: Record<string, unknown>; slots?: Slots }]

const text = 'Message'
const reactions = () => '👍'

const viewBubble = (props: Record<string, unknown> = {}) => (
  <Bubble text={text} {...props}>
    {{ reactions }}
  </Bubble>
)

const snapshots = (cases: Case[]) =>
  it.each(cases)('%s', (_, { props, slots }) => {
    expect(mount(Bubble, { props: { text, ...props }, slots }).html()).toMatchSnapshot()
  })

describe('Bubble', () => {
  describe('snapshots', () => {
    describe('text', () => {
      snapshots([['text', {}]])
    })

    describe('variant', () => {
      snapshots([
        ...bubbleVariantNames.map((variant): Case => [variant, { props: { variant } }]),
        ['unknown', { props: { variant: 'ghost' } }],
      ])
    })

    describe('color', () => {
      snapshots([
        ...themeColors.map((color): Case => [color, { props: { color } }]),
        ['custom token', { props: { color: 'custom' } }],
        ['not a token', { props: { color: '#db2777' } }],
      ])
    })

    describe('align', () => {
      snapshots([
        ...bubbleAligns.map((align): Case => [align, { props: { align } }]),
        ['unknown', { props: { align: 'center' } }],
      ])
    })

    describe('reactionsSide', () => {
      snapshots([
        ...bubbleReactionsSides.map((reactionsSide): Case => [
          reactionsSide,
          { props: { reactionsSide }, slots: { reactions } },
        ]),
        ['unknown', { props: { reactionsSide: 'left' }, slots: { reactions } }],
      ])
    })

    describe('reactionsAlign', () => {
      snapshots([
        ...bubbleReactionsAligns.map((reactionsAlign): Case => [
          reactionsAlign,
          { props: { reactionsAlign }, slots: { reactions } },
        ]),
        ['unknown', { props: { reactionsAlign: 'center' }, slots: { reactions } }],
      ])
    })

    describe('as', () => {
      snapshots([
        ['button', { props: { as: 'button', type: 'button' } }],
        ['link', { props: { as: 'a', href: '#docs' } }],
      ])
    })

    describe('slots', () => {
      snapshots([
        ['default', { props: { text: undefined }, slots: { default: () => 'Slot' } }],
        ['reactions', { slots: { reactions } }],
      ])
    })
  })

  describe('behavior', () => {
    describe('props', () => {
      describe('ui', () => {
        uiTests({
          name: 'bubble',
          nodes: ['root', 'content', 'reactions'],
          render: viewBubble,
          kept: { root: bubbleRootAttrsExclude, reactions: bubbleReactionsAttrsExclude },
        })
      })
    })

    describe('attrs', () => {
      attrsTests({ name: 'bubble', node: 'content', render: viewBubble })
    })
  })
})
