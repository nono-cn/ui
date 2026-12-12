import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import { h, type VNodeChild } from 'vue'
import { Card } from '@nono/ui'
import { slot } from '@test/shared/slots'
import { attrsTests, uiTests } from '@test/shared/ui'

type Slots = Record<string, () => VNodeChild>
type Case = [
  name: string,
  options: { props?: Record<string, unknown>; slots?: Slots },
  expects?: string,
]

const text = { label: 'Team plan', description: 'Billed monthly, cancel at any time.' }

const media = () => (
  <span style={{ display: 'block', width: '100%', height: '6rem', background: 'gray' }} />
)
const body = () => 'Up to 10 members, shared projects and priority support.'
const footer = () => h('button', { type: 'button' }, 'Upgrade')

const complete = (slots: Slots = {}): Case[1] => ({
  props: text,
  slots: { media, default: body, footer, ...slots },
})

const viewCard = (props: Record<string, unknown> = {}) => (
  <Card {...text} {...props}>
    {{ default: body, media, footer }}
  </Card>
)

const snapshots = (cases: Case[]) =>
  it.each(cases)('%s', (_, { props, slots }) => {
    expect(mount(Card, { props, slots }).html()).toMatchSnapshot()
  })

describe('Card', () => {
  describe('snapshots', () => {
    describe('content', () => {
      snapshots([
        ['none', {}, 'only the root: no media, header, content or footer'],
        ['label', { props: { label: text.label } }, 'header with only the h3 label'],
        [
          'description',
          { props: { description: text.description } },
          'header with only the description',
        ],
        ['label and description', { props: text }, 'header with the h3 label and the description'],
        ['empty strings', { props: { label: '', description: '' } }, 'no header, like none'],
      ])
    })

    describe('as', () => {
      snapshots([
        ['article', { props: { ...text, as: 'article' } }, 'root is an article'],
        ['li', { props: { ...text, as: 'li' } }, 'root is an li'],
        [
          'a',
          { props: { ...text, as: 'a', href: '#team-plan' } },
          'root is an a with the href passed as an attr',
        ],
      ])
    })

    describe('slots', () => {
      snapshots([
        [
          'default',
          complete({ default: slot('default') }),
          'the slot fills the content node, between the header and the footer',
        ],
        [
          'media',
          complete({ media: slot('media') }),
          'the slot fills the media node, first; the root keeps pt-0',
        ],
        [
          'header',
          complete({ header: slot('header') }),
          'the slot replaces the label and the description',
        ],
        ['label', complete({ label: slot('label') }), 'the slot goes inside the h3 label'],
        [
          'description',
          complete({ description: slot('description') }),
          'the slot fills the description node, under the label',
        ],
        [
          'footer',
          complete({ footer: slot('footer') }),
          'the slot fills the footer node, last; the root keeps pb-0',
        ],
      ])
    })
  })

  describe('behavior', () => {
    describe('props', () => {
      describe('ui', () => {
        uiTests({
          name: 'card',
          nodes: ['root', 'media', 'header', 'label', 'description', 'content', 'footer'],
          render: viewCard,
        })
      })
    })

    describe('attrs', () => {
      attrsTests({ name: 'card', render: viewCard })
    })
  })
})
