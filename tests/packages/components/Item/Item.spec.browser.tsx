import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import { h, type VNodeChild } from 'vue'
import { iconAttrsExclude, Item, itemSizes, itemVariantNames } from '@nono/ui'
import { attrsTests, uiTests } from '@test/shared/ui'

type Slots = Record<string, () => VNodeChild>
type Case = [
  name: string,
  options: { props?: Record<string, unknown>; slots?: Slots },
  expects?: string,
]

const text = { label: 'Quarterly report', description: 'Updated two hours ago.' }
const icon = 'fileText'

const media = () => (
  <span
    style={{
      display: 'block',
      width: '2.5rem',
      height: '2.5rem',
      borderRadius: '50%',
      background: 'gray',
    }}
  />
)
const actions = () => h('button', { type: 'button' }, 'Share')
const link = () => h('a', { href: '#security', class: 'own-class' }, 'Ignored text')

const viewItem = (props: Record<string, unknown> = {}) => (
  <Item icon={icon} {...text} {...props}>
    {{ actions }}
  </Item>
)

const snapshots = (cases: Case[]) =>
  it.each(cases)('%s', (_, { props, slots }) => {
    expect(mount(Item, { props, slots }).html()).toMatchSnapshot()
  })

describe('Item', () => {
  describe('snapshots', () => {
    describe('content', () => {
      snapshots([
        ['none', {}, 'only the root: no media, content or actions'],
        ['label', { props: { label: text.label } }, 'content with only the label'],
        [
          'description',
          { props: { description: text.description } },
          'content with only the description',
        ],
        ['label and description', { props: text }, 'content with label and description; no media'],
        ['icon', { props: { icon } }, 'media tile with the icon, without self-start; no content'],
        [
          'icon and label',
          { props: { icon, label: text.label } },
          'media tile without self-start, since there is no description',
        ],
        [
          'icon and description',
          { props: { icon, ...text } },
          'media tile with self-start, since there is a description',
        ],
        ['empty strings', { props: { label: '', description: '' } }, 'no content node, like none'],
      ])
    })

    describe('variant', () => {
      snapshots([
        ...itemVariantNames.map((variant): Case => [variant, { props: { ...text, variant } }]),
        [
          'unknown',
          { props: { ...text, variant: 'ghost' } },
          'falls back to subtle: border-border bg-muted/50',
        ],
      ])
    })

    describe('size', () => {
      snapshots([
        ...itemSizes.map((size): Case => [size, { props: { icon, ...text, size } }]),
        [
          'unknown',
          { props: { icon, ...text, size: 'xxl' } },
          'falls back to md: px-4 py-3 on the root, size-8 on the media',
        ],
      ])
    })

    describe('as', () => {
      snapshots([
        ['li', { props: { ...text, as: 'li' } }, 'root is an li'],
        [
          'a',
          { props: { ...text, as: 'a', href: '#security' } },
          'root is an a with the href passed as an attr',
        ],
      ])
    })

    describe('asChild', () => {
      snapshots([
        [
          'link',
          { props: { icon, ...text, asChild: true }, slots: { default: link, actions } },
          "the slot's a is the root: keeps href and own-class, gets the item classes and data-ui, and holds media, content and actions instead of its own text",
        ],
        [
          'wins over as',
          { props: { ...text, as: 'li', asChild: true }, slots: { default: link } },
          "root is the slot's a, not an li",
        ],
        [
          'no default',
          { props: { ...text, asChild: true } },
          'renders nothing without an element to be the root',
        ],
      ])
    })

    describe('slots', () => {
      snapshots([
        ['default', { slots: { default: () => 'Extra' } }, 'content holds only the default slot'],
        [
          'default with text',
          { props: text, slots: { default: () => 'Extra' } },
          'the default slot goes after the description, inside content',
        ],
        [
          'media',
          { props: text, slots: { media } },
          'media holds the slot content without the tile classes; self-start because of the description',
        ],
        [
          'media and icon',
          { props: { icon, ...text }, slots: { media } },
          'the media slot replaces the icon: slot content and no tile classes',
        ],
        [
          'label',
          { slots: { label: () => 'Slot label' } },
          'the label node renders without the label prop',
        ],
        [
          'description',
          { slots: { description: () => 'Slot description' } },
          'the description node renders without the description prop',
        ],
        [
          'icon and description',
          { props: { icon }, slots: { description: () => 'Slot text' } },
          'a description slot also moves the media to self-start',
        ],
        ['actions', { slots: { actions } }, 'actions with the button; no content'],
        ['actions with text', { props: text, slots: { actions } }, 'actions after content'],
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
          kept: { icon: iconAttrsExclude },
        })
      })
    })

    describe('attrs', () => {
      attrsTests({ name: 'item', render: viewItem })
    })
  })
})
