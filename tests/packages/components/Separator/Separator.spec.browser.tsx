import { beforeEach, describe, expect, it } from 'vitest'
import { render } from 'vitest-browser-vue'
import { Separator as SeparatorRoot } from '@ui-sdk/vue/separator'
import {
  Separator,
  separatorAttrsExclude,
  separatorTypes,
  themeColors,
  type SeparatorSize,
} from '@nono/ui'
import { customTokens, expectTokens } from '@test/shared/colors'
import { one } from '@test/shared/dom'
import { received } from '@test/shared/received'
import {
  color,
  expectCenteredRow,
  expectFullWidth,
  expectStyle,
  spacing,
  text,
  topmostAt,
} from '@test/shared/styles'
import { attrsTests, uiTests } from '@test/shared/ui'

const ROOT = '[data-ui="separator-root"]'
const LABEL = '[data-ui="separator-label"]'

const viewSeparator = (props: Record<string, unknown> = {}) => <Separator label="or" {...props} />

const viewInBox = (props: Record<string, unknown> = {}) => (
  <div style="width: 10rem; height: 10rem">{viewSeparator(props)}</div>
)

const sizes: { size: SeparatorSize; fact: string; thickness: string }[] = [
  { size: 'xs', fact: 'its line is the thinnest', thickness: '1px' },
  { size: 'sm', fact: 'its line is thin', thickness: '2px' },
  { size: 'md', fact: 'its line is medium', thickness: '3px' },
  { size: 'lg', fact: 'its line is thick', thickness: '4px' },
  { size: 'xl', fact: 'its line is the thickest', thickness: '5px' },
]

describe('Separator', () => {
  describe('Ui', () => {
    uiTests({
      name: 'separator',
      nodes: ['root', 'label'],
      render: viewSeparator,
      kept: { root: separatorAttrsExclude },
    })
  })

  describe('Attrs', () => {
    attrsTests({ name: 'separator', render: viewSeparator, kept: separatorAttrsExclude })
  })

  describe('Base', () => {
    describe('every separator', () => {
      it("its root is ui-sdk's Separator", async () => {
        await render(Separator)
        expect(received(ROOT, SeparatorRoot)).toBeDefined()
      })

      it('it centers what it holds across its line', async () => {
        await render(viewSeparator())
        expectCenteredRow(ROOT, [LABEL])
      })
    })
  })

  describe('Prop label', () => {
    describe('with label', () => {
      beforeEach(async () => {
        await render(viewSeparator())
      })

      it('the label is a span that shows or', () => {
        expect(one(LABEL)!.tagName).toBe('SPAN')
        expect(one(LABEL)).toHaveTextContent(/^or$/)
      })

      it('it covers the line behind it with the page background', () => {
        expect(topmostAt(ROOT)).toBe(one(LABEL))
        expectStyle(LABEL, { backgroundColor: color('background') })
      })

      it('it stays in front of what is next to the separator', () => {
        expect(one(LABEL)).toHaveStyle({ position: 'relative' })
      })

      it('it has some side padding', () => {
        expectStyle(LABEL, { paddingInline: spacing(2) })
      })

      it('it is small muted text', () => {
        expectStyle(LABEL, { fontSize: text('sm'), color: color('muted-foreground') })
      })

      it('it is on one line', () => {
        expect(one(LABEL)).toHaveStyle({ whiteSpace: 'nowrap' })
      })
    })

    describe('with label empty', () => {
      it.each(['', undefined])('there is no label with %j', async (label) => {
        await render(Separator, { props: { label } })
        expect(one(ROOT)).not.toBeNull()
        expect(one(LABEL)).toBeNull()
      })
    })
  })

  describe('Prop orientation', () => {
    describe('with orientation horizontal', () => {
      beforeEach(async () => {
        await render(Separator, { props: { orientation: 'horizontal' } })
      })

      it('it is as wide as its container', () => {
        expectFullWidth(ROOT)
      })

      it('its line is its top border', () => {
        expect(one(ROOT)).not.toHaveStyle({ borderTopWidth: '0px' })
        expect(one(ROOT)).toHaveStyle({
          borderRightWidth: '0px',
          borderBottomWidth: '0px',
          borderLeftWidth: '0px',
        })
      })
    })

    describe('with orientation vertical', () => {
      beforeEach(async () => {
        await render(Separator, { props: { orientation: 'vertical' } })
      })

      it("ui-sdk's Separator receives it", () => {
        expect(received(ROOT, SeparatorRoot)).toMatchObject({ props: { orientation: 'vertical' } })
      })

      it('it is as tall as its container', () => {
        expect(one(ROOT)).toHaveStyle({ minHeight: '100%' })
      })

      it('it is as tall as its row', () => {
        expect(one(ROOT)).toHaveStyle({ alignSelf: 'stretch' })
      })

      it('it is laid out as a column', () => {
        expect(one(ROOT)).toHaveStyle({ flexDirection: 'column' })
      })

      it('its line is its left border', () => {
        expect(one(ROOT)).not.toHaveStyle({ borderLeftWidth: '0px' })
        expect(one(ROOT)).toHaveStyle({
          borderTopWidth: '0px',
          borderRightWidth: '0px',
          borderBottomWidth: '0px',
        })
      })
    })

    describe.each(sizes)(
      'with orientation vertical and size $size',
      ({ size, fact, thickness }) => {
        beforeEach(async () => {
          await render(() => viewInBox({ orientation: 'vertical', size }))
        })

        it(fact, () => {
          expectStyle(ROOT, { width: thickness, borderLeftWidth: thickness })
        })

        it('its label is pulled back by that thickness, so it stays centered over the line', () => {
          expectCenteredRow(ROOT, [LABEL])
        })
      },
    )

    describe('with orientation unknown', () => {
      it.each(['diagonal', undefined])(
        "ui-sdk's Separator receives horizontal with %s",
        async (orientation) => {
          await render(viewSeparator({ orientation }))
          expect(received(ROOT, SeparatorRoot)).toMatchObject({
            props: { orientation: 'horizontal' },
          })
        },
      )

      it.each(['diagonal', undefined])('it looks like horizontal with %s', async (orientation) => {
        const unknown = (await render(viewSeparator({ orientation }))).container
        const horizontal = (await render(viewSeparator({ orientation: 'horizontal' }))).container
        expect(unknown.innerHTML).toBe(horizontal.innerHTML)
      })
    })
  })

  describe('Prop decorative', () => {
    describe('with decorative', () => {
      it.each([true, undefined])(
        "ui-sdk's Separator receives it as true with %s",
        async (decorative) => {
          await render(Separator, { props: { decorative, label: 'or' } })
          expect(received(ROOT, SeparatorRoot)).toMatchObject({ props: { decorative: true } })
        },
      )

      it.each([true, undefined])('it has no name with %s', async (decorative) => {
        await render(Separator, { props: { decorative, label: 'or' } })
        expect(one(ROOT)).not.toHaveAttribute('aria-label')
      })
    })

    describe('without decorative', () => {
      it("ui-sdk's Separator receives it", async () => {
        await render(Separator, { props: { decorative: false } })
        expect(received(ROOT, SeparatorRoot)).toMatchObject({ props: { decorative: false } })
      })
    })

    describe('without decorative and with label', () => {
      it('it is named by its label', async () => {
        await render(Separator, { props: { decorative: false, label: 'or' } })
        expect(one(ROOT)).toHaveAttribute('aria-label', 'or')
      })
    })

    describe('without decorative and with label empty', () => {
      it.each(['', undefined])('it has no name with %j', async (label) => {
        await render(Separator, { props: { decorative: false, label } })
        expect(one(ROOT)).not.toHaveAttribute('aria-label')
      })

      it.each(['', undefined])('it has no name with the default slot and %j', async (label) => {
        await render(() => (
          <Separator decorative={false} label={label}>
            {{ default: () => <b>Slot</b> }}
          </Separator>
        ))
        expect(one(LABEL)).not.toBeNull()
        expect(one(ROOT)).not.toHaveAttribute('aria-label')
      })
    })
  })

  describe('Prop type', () => {
    describe.each(separatorTypes)('with type %s', (type) => {
      it(`its line is ${type}`, async () => {
        await render(viewSeparator({ type }))
        expect(one(ROOT)).toHaveStyle({ borderTopStyle: type })
      })
    })

    describe('with type unknown', () => {
      it.each(['double', undefined])('it looks like solid with %s', async (type) => {
        const unknown = (await render(viewSeparator({ type }))).container
        const solid = (await render(viewSeparator({ type: 'solid' }))).container
        expect(unknown.innerHTML).toBe(solid.innerHTML)
      })
    })
  })

  describe('Prop size', () => {
    describe.each(sizes)('with size $size', ({ size, fact, thickness }) => {
      beforeEach(async () => {
        await render(() => viewInBox({ size }))
      })

      it(fact, () => {
        expectStyle(ROOT, { height: thickness, borderTopWidth: thickness })
      })

      it('its label is pulled back by that thickness, so it stays centered over the line', () => {
        expectCenteredRow(ROOT, [LABEL])
      })
    })

    describe('with size unknown', () => {
      it.each(['xxl', undefined])('it looks like sm with %s', async (size) => {
        const unknown = (await render(viewSeparator({ size }))).container
        const sm = (await render(viewSeparator({ size: 'sm' }))).container
        expect(unknown.innerHTML).toBe(sm.innerHTML)
      })
    })
  })

  describe('Prop color', () => {
    describe.each(themeColors)('with color %s', (color) => {
      beforeEach(async () => {
        await render(viewSeparator({ color }))
      })

      it(`its root sets the --${color} tokens`, () => {
        expectTokens(one(ROOT)!, 'separator', color)
      })

      it('its line is in their text tone', () => {
        expectStyle(ROOT, { borderTopColor: 'var(--separator-color-text)' })
      })
    })

    describe('with color custom token', () => {
      beforeEach(async () => {
        await render(() => <div style={customTokens}>{viewSeparator({ color: 'custom' })}</div>)
      })

      it('its root sets --custom, --custom-foreground and --custom-text', () => {
        expectTokens(one(ROOT)!, 'separator', 'custom')
      })

      it('its line is in their text tone', () => {
        expectStyle(ROOT, { borderTopColor: 'var(--separator-color-text)' })
      })
    })

    describe('with color unknown', () => {
      it.each([undefined, '', '  ', '#db2777', 'missing'])(
        'its line is in the border color with %j',
        async (unknown) => {
          await render(viewSeparator({ color: unknown }))
          expectStyle(ROOT, { borderTopColor: color('border') })
        },
      )
    })
  })

  describe('Prop position', () => {
    describe('with position start', () => {
      it('the label sits at the start of the line, its top when vertical', async () => {
        await render(viewSeparator({ position: 'start' }))
        expect(one(ROOT)).toHaveStyle({ justifyContent: 'flex-start' })
      })
    })

    describe('with position center', () => {
      it('the label sits in the middle of the line', async () => {
        await render(viewSeparator({ position: 'center' }))
        expect(one(ROOT)).toHaveStyle({ justifyContent: 'center' })
      })
    })

    describe('with position end', () => {
      it('the label sits at the end of the line, its bottom when vertical', async () => {
        await render(viewSeparator({ position: 'end' }))
        expect(one(ROOT)).toHaveStyle({ justifyContent: 'flex-end' })
      })
    })

    describe('with position unknown', () => {
      it.each(['left', undefined])('it looks like center with %s', async (position) => {
        const unknown = (await render(viewSeparator({ position }))).container
        const center = (await render(viewSeparator({ position: 'center' }))).container
        expect(unknown.innerHTML).toBe(center.innerHTML)
      })
    })
  })

  describe('Slot default', () => {
    describe('with default slot', () => {
      it.each(['or', undefined])(
        'the slot content shows in the label, in place of its text, with label %s',
        async (label) => {
          await render(() => <Separator label={label}>{{ default: () => <b>Slot</b> }}</Separator>)
          expect(one(LABEL)!.innerHTML).toBe('<b>Slot</b>')
        },
      )
    })
  })
})
