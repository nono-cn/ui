import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import { defineComponent, markRaw, type VNodeChild } from 'vue'
import { Item, itemSizes, itemVariantNames } from '@nono/ui'
import { attrsTests, uiTests } from '@test/shared/ui'

type Slots = Record<string, () => VNodeChild>
type Case = [name: string, options: { props?: Record<string, unknown>; slots?: Slots }]

const label = 'Quarterly report'
const description = 'Updated two hours ago.'
const icon = 'fileText'

const dot = () => (
  <span
    data-testid="dot"
    style={{
      display: 'inline-block',
      width: '2em',
      height: '2em',
      borderRadius: '50%',
      background: 'white',
    }}
  />
)

const actions = () => <button type="button">Share</button>

const Link = markRaw(
  defineComponent({
    setup:
      (_, { slots }) =>
      () => <a href="#link">{slots.default?.()}</a>,
  }),
)

const viewItem = (props: Record<string, unknown> = {}) => (
  <Item label={label} description={description} icon={icon} {...props}>
    {{ actions }}
  </Item>
)

const snapshots = (cases: Case[]) =>
  it.each(cases)('%s', (_, { props, slots }) => {
    expect(mount(Item, { props: { label, ...props }, slots }).html()).toMatchSnapshot()
  })

describe('Item', () => {
  describe('snapshots', () => {
    describe('label', () => {
      snapshots([
        ['label', {}],
        ['description', { props: { label: undefined, description } }],
        ['label and description', { props: { description } }],
        ['none', { props: { label: undefined } }],
      ])
    })

    describe('variant', () => {
      snapshots([
        ...itemVariantNames.map((variant): Case => [variant, { props: { variant } }]),
        ['unknown', { props: { variant: 'ghost' } }],
      ])
    })

    describe('size', () => {
      snapshots([
        ...itemSizes.map((size): Case => [size, { props: { icon, size } }]),
        ['unknown', { props: { icon, size: 'xxl' } }],
      ])
    })

    describe('icon', () => {
      snapshots([
        ['icon', { props: { icon } }],
        ['icon and description', { props: { icon, description } }],
      ])
    })

    describe('as', () => {
      snapshots([
        ['a', { props: { as: 'a', href: '#item' } }],
        ['button', { props: { as: 'button', type: 'button' } }],
        ['component', { props: { as: Link } }],
      ])
    })

    describe('asChild', () => {
      snapshots([
        ['element', { props: { asChild: true }, slots: { default: () => <a href="#child" /> } }],
        [
          'element with children',
          { props: { asChild: true }, slots: { default: () => <a href="#child">Own</a> } },
        ],
        [
          'element with attrs',
          {
            props: { asChild: true, id: 'item', class: 'item' },
            slots: { default: () => <a id="child" class="child" href="#child" /> },
          },
        ],
        ['component', { props: { asChild: true }, slots: { default: () => <Link /> } }],
        ['no child', { props: { asChild: true } }],
      ])
    })

    describe('slots', () => {
      snapshots([
        ['default', { props: { label: undefined }, slots: { default: () => 'Slot' } }],
        ['default and label', { slots: { default: () => 'Slot' } }],
        ['media', { slots: { media: dot } }],
        ['media and icon', { props: { icon }, slots: { media: dot } }],
        ['label', { props: { label: undefined }, slots: { label: () => 'Slot' } }],
        ['label and prop', { slots: { label: () => 'Slot' } }],
        ['description', { slots: { description: () => 'Slot' } }],
        ['description and prop', { props: { description }, slots: { description: () => 'Slot' } }],
        ['actions', { slots: { actions } }],
      ])
    })
  })

  describe('behavior', () => {
    describe('props', () => {
      describe('ui', () => {
        uiTests({
          name: 'item',
          nodes: ['root', 'media', 'icon', 'content', 'label', 'description', 'actions'],
          render: viewItem,
        })
      })
    })

    describe('attrs', () => {
      attrsTests({ name: 'item', render: viewItem })
    })
  })
})
