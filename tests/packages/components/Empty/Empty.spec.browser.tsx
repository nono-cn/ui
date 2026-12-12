import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import { h, type VNodeChild } from 'vue'
import { Empty, emptySizes, emptyVariantNames, iconAttrsExclude, type EmptyVariant } from '@nono/ui'
import { attrsTests, uiTests } from '@test/shared/ui'

type Slots = Record<string, () => VNodeChild>
type Case = [
  name: string,
  options: { props?: Record<string, unknown>; slots?: Slots },
  expects?: string,
]

const text = {
  label: 'No projects yet',
  description: 'Create your first project to start organizing your work.',
}
const icon = 'folder'

const variantExpects: Record<EmptyVariant, string> = {
  plain: 'transparent border and no background; tile bg-muted',
  outline: 'border-dashed border-border; tile bg-muted',
  soft: 'bg-muted/50 and transparent border; tile bg-background to stand out',
  subtle: 'border-border bg-muted/50; tile bg-background to stand out',
}

const media = () => (
  <span
    style={{
      display: 'block',
      width: '3rem',
      height: '3rem',
      borderRadius: '50%',
      background: 'gray',
    }}
  />
)
const actions = () => h('button', { type: 'button' }, 'Create project')

const viewEmpty = (props: Record<string, unknown> = {}) => (
  <Empty icon={icon} {...text} {...props}>
    {actions()}
  </Empty>
)

const snapshots = (cases: Case[]) =>
  it.each(cases)('%s', (_, { props, slots }) => {
    expect(mount(Empty, { props, slots }).html()).toMatchSnapshot()
  })

describe('Empty', () => {
  describe('snapshots', () => {
    describe('content', () => {
      snapshots([
        ['none', {}, 'only the root: no header or content'],
        ['icon', { props: { icon } }, 'header with only the media tile and its icon'],
        ['label', { props: { label: text.label } }, 'header with only the label; no media'],
        [
          'description',
          { props: { description: text.description } },
          'header with only the description',
        ],
        ['label and description', { props: text }, 'header with label and description; no media'],
        [
          'icon and label',
          { props: { icon, label: text.label } },
          'header with the media tile and the label; no description',
        ],
        [
          'icon and description',
          { props: { icon, description: text.description } },
          'header with the media tile and the description; no label',
        ],
        [
          'icon, label and description',
          { props: { icon, ...text } },
          'header with the media tile, label and description; no content',
        ],
        ['empty strings', { props: { label: '', description: '' } }, 'no header, like none'],
      ])
    })

    describe('variant', () => {
      snapshots([
        ...emptyVariantNames.map((variant): Case => [
          variant,
          { props: { icon, ...text, variant } },
          variantExpects[variant],
        ]),
        [
          'unknown',
          { props: { icon, ...text, variant: 'solid' } },
          'the removed solid falls back to outline: border-dashed border-border, tile bg-muted',
        ],
      ])
    })

    describe('size', () => {
      snapshots([
        ...emptySizes.map((size): Case => [size, { props: { icon, ...text, size } }]),
        [
          'unknown',
          { props: { icon, ...text, size: 'xxl' } },
          'falls back to md: gap-5 p-8 on the root, size-10 on the media',
        ],
      ])
    })

    describe('slots', () => {
      snapshots([
        ['default', { slots: { default: actions } }, 'content with the button; no header'],
        [
          'default with text',
          { props: { icon, ...text }, slots: { default: actions } },
          'content after the header',
        ],
        [
          'media',
          { props: text, slots: { media } },
          'media holds the slot content without the tile classes',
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
      ])
    })
  })

  describe('behavior', () => {
    describe('props', () => {
      describe('ui', () => {
        uiTests({
          name: 'empty',
          nodes: ['root', 'header', 'media', 'icon', 'label', 'description', 'content'],
          render: viewEmpty,
          kept: { icon: iconAttrsExclude },
        })
      })
    })

    describe('attrs', () => {
      attrsTests({ name: 'empty', render: viewEmpty })
    })
  })
})
