import { beforeEach, describe, expect, it } from 'vitest'
import { render } from 'vitest-browser-vue'
import { defineComponent } from 'vue'
import { Card, type CardProps } from '@nono/ui'
import {
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardMedia,
  CardRoot,
  CardTitle,
} from '@/components/Card/anatomy'
import { one } from '@test/shared/dom'
import { received } from '@test/shared/received'
import {
  alpha,
  color,
  expectFullWidth,
  expectStyle,
  font,
  headingTransform,
  leading,
  radius,
  shadow,
  spacing,
  text,
  weight,
} from '@test/shared/styles'
import { attrsTests, uiTests } from '@test/shared/ui'

const ROOT = '[data-ui="card-root"]'
const MEDIA = '[data-ui="card-media"]'
const HEADER = '[data-ui="card-header"]'
const LABEL = '[data-ui="card-label"]'
const DESCRIPTION = '[data-ui="card-description"]'
const CONTENT = '[data-ui="card-content"]'
const FOOTER = '[data-ui="card-footer"]'
const IMAGE = `${MEDIA} > img`

const PHOTO = `data:image/svg+xml,${encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" width="20" height="10"/>',
)}`

const label = 'Team plan'
const description = 'Billed monthly, cancel at any time.'

const viewCard = (props: Record<string, unknown> = {}) => (
  <Card label={label} description={description} {...props}>
    {{
      default: () => 'Five seats',
      media: () => <img src={PHOTO} alt="" />,
      footer: () => <button type="button">Upgrade</button>,
    }}
  </Card>
)

// Not the default one: a fixed padding of the same size, like px-6, would pass too.
const setSpacing = () => (one(ROOT) as HTMLElement).style.setProperty('--card-spacing', spacing(10))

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
        await render(Card, { props: { label } })
      })

      it('its root is CardRoot', () => {
        expect(received(ROOT, CardRoot)).toBeDefined()
      })

      it('it is a column', () => {
        expect(one(ROOT)).toHaveStyle({ display: 'flex', flexDirection: 'column' })
      })

      it('it is full width', () => {
        expectFullWidth(ROOT)
      })

      it('it has rounded corners', () => {
        expectStyle(ROOT, { borderRadius: radius('xl') })
      })

      it('it clips what crosses its corners', () => {
        expect(one(ROOT)).toHaveStyle({ overflow: 'hidden' })
      })

      it('it has a border in the border color', () => {
        expectStyle(ROOT, { border: `1px solid ${color('border')}` })
      })

      it('it has the card background and text', () => {
        expectStyle(ROOT, { backgroundColor: color('card'), color: color('card-foreground') })
      })

      it('it has a light shadow', () => {
        expectStyle(ROOT, { boxShadow: shadow('xs') })
      })

      it('its parts are apart by the card spacing', () => {
        expectStyle(ROOT, { rowGap: spacing(6) })
        setSpacing()
        expectStyle(ROOT, { rowGap: 'var(--card-spacing)' })
      })

      it('it has the card spacing above and below its parts', () => {
        setSpacing()
        expectStyle(ROOT, { paddingBlock: 'var(--card-spacing)' })
      })
    })
  })

  describe('Prop label', () => {
    describe('with label', () => {
      beforeEach(async () => {
        await render(Card, { props: { label } })
      })

      it('the header is CardHeader, a div that holds the label', () => {
        expect(received(HEADER, CardHeader)).toBeDefined()
        expect(one(HEADER)!.tagName).toBe('DIV')
        expect([...one(HEADER)!.children]).toEqual([one(LABEL)])
      })

      it('the label is CardTitle, an h3 that shows Team plan', () => {
        expect(received(LABEL, CardTitle)).toBeDefined()
        expect(one(LABEL)!.tagName).toBe('H3')
        expect(one(LABEL)!.textContent).toBe('Team plan')
      })

      it('the header has the card spacing at its sides', () => {
        setSpacing()
        expectStyle(HEADER, { paddingInline: 'var(--card-spacing)' })
      })

      it('the text of the label is base, with tight lines', () => {
        expectStyle(LABEL, { fontSize: text('base'), lineHeight: leading('snug') })
      })

      it('it is semibold', () => {
        expectStyle(LABEL, { fontWeight: weight('semibold') })
      })

      it('it is in the heading font of the theme', () => {
        expectStyle(LABEL, { fontFamily: font('heading') })
      })

      it("it has the text transform of the theme's headings", () => {
        expectStyle(LABEL, { textTransform: headingTransform })
      })
    })

    describe('with label and description', () => {
      beforeEach(async () => {
        await render(Card, { props: { label, description } })
      })

      it('the label is above the description, in a column', () => {
        expect([...one(HEADER)!.children]).toEqual([one(LABEL), one(DESCRIPTION)])
        expect(one(HEADER)).toHaveStyle({ display: 'flex', flexDirection: 'column' })
      })

      it('there is a small gap between them', () => {
        expectStyle(HEADER, { rowGap: spacing(1.5) })
      })
    })

    describe('with label empty', () => {
      it.each(['', undefined])('there is no heading with %j', async (empty) => {
        await render(Card, { props: { label: empty, description } })
        expect(one(HEADER)).not.toBeNull()
        expect(one(LABEL)).toBeNull()
      })
    })

    describe('with label and description empty', () => {
      it.each(['', undefined])('there is no header with %j', async (empty) => {
        await render(Card, { props: { label: empty, description: empty } })
        expect(one(ROOT)).not.toBeNull()
        expect(one(HEADER)).toBeNull()
      })
    })
  })

  describe('Prop description', () => {
    describe('with description', () => {
      beforeEach(async () => {
        await render(Card, { props: { description } })
      })

      it('the description is CardDescription, a div in the header that shows it', () => {
        expect(received(DESCRIPTION, CardDescription)).toBeDefined()
        expect(one(DESCRIPTION)!.tagName).toBe('DIV')
        expect(one(DESCRIPTION)!.parentElement).toBe(one(HEADER))
        expect(one(DESCRIPTION)!.textContent).toBe(description)
      })

      it('its text is small', () => {
        expectStyle(DESCRIPTION, { fontSize: text('sm') })
      })

      it('its text is muted', () => {
        expectStyle(DESCRIPTION, { color: color('muted-foreground') })
      })
    })

    describe('with description empty', () => {
      it.each(['', undefined])('there is no description with %j', async (empty) => {
        await render(Card, { props: { label, description: empty } })
        expect(one(HEADER)).not.toBeNull()
        expect(one(DESCRIPTION)).toBeNull()
      })
    })
  })

  describe('Prop as', () => {
    describe('with as', () => {
      it.each([
        { as: 'article', tag: 'ARTICLE' },
        { as: 'li', tag: 'LI' },
        { as: Section, tag: 'SECTION' },
      ])("the root is a $tag, with the card's parts inside it", async ({ as, tag }) => {
        await render(viewCard({ as }))
        expect(one(ROOT)!.tagName).toBe(tag)
        expect([...one(ROOT)!.children]).toEqual([
          one(MEDIA),
          one(HEADER),
          one(CONTENT),
          one(FOOTER),
        ])
      })
    })

    describe('without as', () => {
      it('the root is a div', async () => {
        await render(viewCard())
        expect(one(ROOT)!.tagName).toBe('DIV')
      })
    })
  })

  describe('Slot default', () => {
    describe('with default slot', () => {
      beforeEach(async () => {
        await render(() => <Card label={label}>{{ default: () => <b>Slot</b> }}</Card>)
      })

      it('the slot content shows in CardContent, a div under the header', () => {
        expect(received(CONTENT, CardContent)).toBeDefined()
        expect(one(CONTENT)!.tagName).toBe('DIV')
        expect(one(HEADER)!.nextElementSibling).toBe(one(CONTENT))
        expect(one(CONTENT)!.innerHTML).toBe('<b>Slot</b>')
      })

      it('it has the card spacing at its sides', () => {
        setSpacing()
        expectStyle(CONTENT, { paddingInline: 'var(--card-spacing)' })
      })
    })

    describe('without default slot', () => {
      it('there is no body', async () => {
        await render(Card, { props: { label } })
        expect(one(ROOT)).not.toBeNull()
        expect(one(CONTENT)).toBeNull()
      })
    })
  })

  describe('Slot media', () => {
    describe('with media slot', () => {
      beforeEach(async () => {
        await render(() => <Card label={label}>{{ media: () => <b>Slot</b> }}</Card>)
      })

      it('the slot content shows in CardMedia, a div above the header', () => {
        expect(received(MEDIA, CardMedia)).toBeDefined()
        expect(one(MEDIA)!.tagName).toBe('DIV')
        expect(one(MEDIA)!.nextElementSibling).toBe(one(HEADER))
        expect(one(MEDIA)!.innerHTML).toBe('<b>Slot</b>')
      })

      it('the card has no space above it', () => {
        expect(one(ROOT)).toHaveStyle({ paddingTop: '0px' })
      })

      it('the media is as wide as the card, with no space at its sides', () => {
        expect(one(MEDIA)!.clientWidth).toBe(one(ROOT)!.clientWidth)
        expectStyle(MEDIA, { paddingInline: '0px' })
      })
    })

    describe('with media slot and an image', () => {
      beforeEach(async () => {
        await render(viewCard())
      })

      it('the image fills the width of the card', () => {
        expectStyle(IMAGE, { width: '100%' })
      })

      it('with a height of its own, it is cropped, not stretched', () => {
        expect(one(IMAGE)).toHaveStyle({ objectFit: 'cover' })
      })
    })

    describe('without media slot', () => {
      it('there is no media', async () => {
        await render(Card, { props: { label } })
        expect(one(ROOT)).not.toBeNull()
        expect(one(MEDIA)).toBeNull()
      })
    })
  })

  describe('Slot header', () => {
    describe('with header slot', () => {
      it.each<CardProps>([
        { label, description },
        { label: undefined, description: undefined },
      ])(
        'the slot content shows in the header, in place of the label and the description, with label $label',
        async (props) => {
          await render(() => <Card {...props}>{{ header: () => <b>Slot</b> }}</Card>)
          expect(one(HEADER)!.innerHTML).toBe('<b>Slot</b>')
        },
      )
    })
  })

  describe('Slot label', () => {
    describe('with label slot', () => {
      it.each<CardProps>([{ label }, { label: undefined }])(
        'the slot content shows in the heading, in place of its text, with label $label',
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
        await render(() => (
          <Card label={label}>{{ default: () => 'Five seats', footer: () => <b>Slot</b> }}</Card>
        ))
      })

      it('the slot content shows in CardFooter, a div after the other parts', () => {
        expect(received(FOOTER, CardFooter)).toBeDefined()
        expect(one(FOOTER)!.tagName).toBe('DIV')
        expect([...one(ROOT)!.children]).toEqual([one(HEADER), one(CONTENT), one(FOOTER)])
        expect(one(FOOTER)!.innerHTML).toBe('<b>Slot</b>')
      })

      it('the card has no space below it', () => {
        expect(one(ROOT)).toHaveStyle({ paddingBottom: '0px' })
      })

      it('it is as wide as the card, with no space beside it', () => {
        expect(one(FOOTER)!.clientWidth).toBe(one(ROOT)!.clientWidth)
      })

      it('it is a row with a small gap, centered vertically', () => {
        expect(one(FOOTER)).toHaveStyle({
          display: 'flex',
          flexDirection: 'row',
          alignItems: 'center',
        })
        expectStyle(FOOTER, { gap: spacing(2) })
      })

      it('it has a border on top, in the border color', () => {
        expectStyle(FOOTER, { borderTop: `1px solid ${color('border')}` })
      })

      it('its background is muted at 50%', () => {
        expectStyle(FOOTER, { backgroundColor: alpha('--muted', 50) })
      })

      it('it has the card spacing on every side', () => {
        setSpacing()
        expectStyle(FOOTER, { padding: 'var(--card-spacing)' })
      })
    })

    describe('without footer slot', () => {
      it('there is no footer', async () => {
        await render(Card, { props: { label } })
        expect(one(ROOT)).not.toBeNull()
        expect(one(FOOTER)).toBeNull()
      })
    })
  })
})
