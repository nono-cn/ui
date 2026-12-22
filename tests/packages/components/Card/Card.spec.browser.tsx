import { beforeEach, describe, expect, it } from 'vitest'
import { render } from 'vitest-browser-vue'
import { defineComponent } from 'vue'
import { Card, type CardProps } from '@nono/ui'
import { one } from '@test/shared/dom'
import { attrsTests, uiTests } from '@test/shared/ui'

const ROOT = '[data-ui="card-root"]'
const MEDIA = '[data-ui="card-media"]'
const HEADER = '[data-ui="card-header"]'
const LABEL = '[data-ui="card-label"]'
const DESCRIPTION = '[data-ui="card-description"]'
const CONTENT = '[data-ui="card-content"]'
const FOOTER = '[data-ui="card-footer"]'

const label = 'Team plan'
const description = 'Billed monthly, cancel at any time.'

const viewCard = (props: Record<string, unknown> = {}) => (
  <Card label={label} description={description} {...props}>
    {{ default: () => 'Body', media: () => <img alt="" />, footer: () => 'Footer' }}
  </Card>
)

const Section = defineComponent((_, { slots }) => () => <section>{slots.default?.()}</section>)

describe('Card', () => {
  describe('Ui', () => {
    uiTests({
      name: 'card',
      nodes: ['root', 'media', 'header', 'label', 'description', 'content', 'footer'],
      render: viewCard,
    })
  })

  describe('Attrs', () => {
    attrsTests({ name: 'card', render: viewCard })
  })

  describe('Base', () => {
    describe('every card', () => {
      beforeEach(async () => {
        await render(Card)
      })

      it('it is a full-width column that clips its content', () => {
        expect(one(ROOT)).toHaveClass('flex', 'w-full', 'min-w-0', 'flex-col', 'overflow-hidden')
      })

      it('it has rounded corners, a border, the card background and text, and a light shadow', () => {
        expect(one(ROOT)).toHaveClass(
          'rounded-xl',
          'border',
          'border-border',
          'bg-card',
          'text-card-foreground',
          'shadow-xs',
        )
      })

      it('its parts are apart, and away from its top and bottom edges, by the card spacing', () => {
        expect(one(ROOT)).toHaveClass(
          '[--card-spacing:--spacing(6)]',
          'gap-(--card-spacing)',
          'py-(--card-spacing)',
        )
      })
    })
  })

  describe('Prop label', () => {
    describe('with label', () => {
      beforeEach(async () => {
        await render(Card, { props: { label } })
      })

      it('a header shows, a div column inset on the sides by the card spacing', () => {
        expect(one(HEADER)!.tagName).toBe('DIV')
        expect(one(HEADER)).toHaveClass('flex', 'flex-col', 'px-(--card-spacing)')
      })

      it('it holds Team plan as a heading', () => {
        expect(one(LABEL)!.tagName).toBe('H3')
        expect(one(LABEL)!.parentElement).toBe(one(HEADER))
        expect(one(LABEL)).toHaveTextContent(/^Team plan$/)
      })

      it('the heading is semibold, in the heading font and its text transform', () => {
        expect(one(LABEL)).toHaveClass(
          'text-base/snug',
          'font-semibold',
          'font-(family-name:--font-heading)',
          '[text-transform:var(--heading-transform)]',
        )
      })
    })

    describe('with label and description', () => {
      beforeEach(async () => {
        await render(Card, { props: { label, description } })
      })

      it('the label shows above the description, a small gap apart', () => {
        expect(one(LABEL)!.nextElementSibling).toBe(one(DESCRIPTION))
        expect(one(HEADER)).toHaveClass('gap-1.5')
      })
    })

    describe('with label empty', () => {
      it.each(['', undefined])('there is no heading with %j', async (value) => {
        await render(Card, { props: { label: value, description } })
        expect(one(LABEL)).toBeNull()
      })
    })

    describe('with label and description empty', () => {
      it.each(['', undefined])('there is no header with %j', async (value) => {
        await render(Card, { props: { label: value, description: value } })
        expect(one(HEADER)).toBeNull()
      })
    })
  })

  describe('Prop description', () => {
    describe('with description', () => {
      beforeEach(async () => {
        await render(Card, { props: { description } })
      })

      it('the header shows it in a div, in small muted text', () => {
        expect(one(DESCRIPTION)!.tagName).toBe('DIV')
        expect(one(DESCRIPTION)!.parentElement).toBe(one(HEADER))
        expect(one(DESCRIPTION)).toHaveTextContent(/^Billed monthly, cancel at any time\.$/)
        expect(one(DESCRIPTION)).toHaveClass('text-sm', 'text-muted-foreground')
      })
    })

    describe('with description empty', () => {
      it.each(['', undefined])('there is no description with %j', async (value) => {
        await render(Card, { props: { label, description: value } })
        expect(one(DESCRIPTION)).toBeNull()
      })
    })
  })

  describe('Prop as', () => {
    describe('with as', () => {
      it.each([
        { as: 'div', tag: 'DIV' },
        { as: 'article', tag: 'ARTICLE' },
        { as: 'section', tag: 'SECTION' },
        { as: 'li', tag: 'LI' },
        { as: 'button', tag: 'BUTTON' },
        { as: Section, tag: 'SECTION' },
      ])("the root is a $tag, with the card's parts inside it", async ({ as, tag }) => {
        await render(viewCard({ as }))
        expect(one(ROOT)!.tagName).toBe(tag)
        for (const part of [MEDIA, HEADER, CONTENT, FOOTER]) {
          expect(one(ROOT)).toContainElement(one(part) as HTMLElement)
        }
      })
    })

    describe('without as', () => {
      it('the root is a div', async () => {
        await render(viewCard())
        expect(one(ROOT)!.tagName).toBe('DIV')
      })
    })

    describe('with a pressable root', () => {
      describe.each([{ as: 'button' }, { as: 'a', href: '#team-plan' }])('with as $as', (props) => {
        beforeEach(async () => {
          await render(viewCard(props))
        })

        it('it shows a pointer and a muted background on hover, changing smoothly', () => {
          expect(one(ROOT)).toHaveClass(
            'pressable:cursor-pointer',
            'pressable:hover:bg-muted/50',
            'transition-[background-color,box-shadow]',
          )
          expect(getComputedStyle(one(ROOT)!).cursor).toBe('pointer')
        })

        it('focused from the keyboard, it shows a neutral ring at 30%', () => {
          expect(one(ROOT)).toHaveClass(
            'outline-none',
            'focus-visible:ring-[3px]',
            'focus-visible:ring-neutral/30',
          )
        })
      })
    })

    describe('with a root that cannot be pressed', () => {
      it.each([{ as: 'li' }, { as: 'a' }, { as: 'button', disabled: true }])(
        'it shows no pointer with %o',
        async (props) => {
          await render(viewCard(props))
          expect(getComputedStyle(one(ROOT)!).cursor).not.toBe('pointer')
        },
      )
    })
  })

  describe('Slot default', () => {
    describe('with default slot', () => {
      beforeEach(async () => {
        await render(() => <Card label={label}>{{ default: () => <b>Slot</b> }}</Card>)
      })

      it('the slot content shows under the header, in a div inset on the sides by the card spacing', () => {
        expect(one(CONTENT)!.tagName).toBe('DIV')
        expect(one(HEADER)!.nextElementSibling).toBe(one(CONTENT))
        expect(one(CONTENT)!.innerHTML).toBe('<b>Slot</b>')
        expect(one(CONTENT)).toHaveClass('min-w-0', 'px-(--card-spacing)')
      })
    })

    describe('without default slot', () => {
      it('there is no body', async () => {
        await render(Card, { props: { label } })
        expect(one(CONTENT)).toBeNull()
      })
    })
  })

  describe('Slot media', () => {
    describe('with media slot', () => {
      beforeEach(async () => {
        await render(() => <Card label={label}>{{ media: () => <b>Slot</b> }}</Card>)
      })

      it('the slot content shows above the header, in a div edge to edge, where an img fills the width', () => {
        expect(one(MEDIA)!.tagName).toBe('DIV')
        expect(one(MEDIA)!.nextElementSibling).toBe(one(HEADER))
        expect(one(MEDIA)!.innerHTML).toBe('<b>Slot</b>')
        expect(one(MEDIA)).toHaveClass(
          'min-w-0',
          '[&>img]:block',
          '[&>img]:w-full',
          '[&>img]:object-cover',
        )
        expect(one(MEDIA)!.getBoundingClientRect().width).toBe(one(ROOT)!.clientWidth)
      })

      it('the card has no top padding', () => {
        expect(one(ROOT)).toHaveClass('pt-0')
      })
    })

    describe('without media slot', () => {
      beforeEach(async () => {
        await render(Card, { props: { label } })
      })

      it('there is no media', () => {
        expect(one(MEDIA)).toBeNull()
      })

      it('the card keeps its top padding', () => {
        expect(one(ROOT)).not.toHaveClass('pt-0')
      })
    })
  })

  describe('Slot header', () => {
    describe('with header slot', () => {
      it.each<CardProps>([
        { label, description },
        { label: undefined, description: undefined },
      ])(
        'the slot content shows in the header, with no label or description, with label $label',
        async (props) => {
          await render(() => <Card {...props}>{{ header: () => <b>Slot</b> }}</Card>)
          expect(one(HEADER)!.innerHTML).toBe('<b>Slot</b>')
          expect(one(LABEL)).toBeNull()
          expect(one(DESCRIPTION)).toBeNull()
        },
      )
    })
  })

  describe('Slot label', () => {
    describe('with label slot', () => {
      it.each<CardProps>([{ label }, { label: undefined }])(
        'the slot content shows in the heading, in place of the label, with label $label',
        async (props) => {
          await render(() => <Card {...props}>{{ label: () => <b>Slot</b> }}</Card>)
          expect(one(LABEL)!.innerHTML).toBe('<b>Slot</b>')
        },
      )
    })
  })

  describe('Slot description', () => {
    describe('with description slot', () => {
      it.each<CardProps>([{ description }, { description: undefined }])(
        'the slot content shows in the description, in place of its text, with description $description',
        async (props) => {
          await render(() => <Card {...props}>{{ description: () => <b>Slot</b> }}</Card>)
          expect(one(DESCRIPTION)!.innerHTML).toBe('<b>Slot</b>')
        },
      )
    })
  })

  describe('Slot footer', () => {
    describe('with footer slot', () => {
      beforeEach(async () => {
        await render(() => <Card label={label}>{{ footer: () => <b>Slot</b> }}</Card>)
      })

      it('the slot content shows at the bottom, in a div row on a muted band with a top border, padded by the card spacing', () => {
        expect(one(FOOTER)!.tagName).toBe('DIV')
        expect(one(ROOT)!.lastElementChild).toBe(one(FOOTER))
        expect(one(FOOTER)!.innerHTML).toBe('<b>Slot</b>')
        expect(one(FOOTER)).toHaveClass(
          'flex',
          'items-center',
          'gap-2',
          'border-t',
          'border-border',
          'bg-muted/50',
          'p-(--card-spacing)',
        )
      })

      it('the card has no bottom padding', () => {
        expect(one(ROOT)).toHaveClass('pb-0')
      })
    })

    describe('without footer slot', () => {
      beforeEach(async () => {
        await render(Card, { props: { label } })
      })

      it('there is no footer', () => {
        expect(one(FOOTER)).toBeNull()
      })

      it('the card keeps its bottom padding', () => {
        expect(one(ROOT)).not.toHaveClass('pb-0')
      })
    })
  })
})
