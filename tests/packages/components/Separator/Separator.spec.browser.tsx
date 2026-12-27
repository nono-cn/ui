import { beforeEach, describe, expect, it } from 'vitest'
import { render } from 'vitest-browser-vue'
import { Separator as SeparatorRoot } from '@ui-sdk/vue/separator'
import { Separator, separatorAttrsExclude, themeColors } from '@nono/ui'
import { expectTokens } from '@test/shared/colors'
import { one } from '@test/shared/dom'
import { received } from '@test/shared/received'
import { attrsTests, uiTests } from '@test/shared/ui'

const ROOT = '[data-ui="separator-root"]'
const LABEL = '[data-ui="separator-label"]'
const BORDER = '[data-testid="border"]'

const customTokens = {
  '--custom': 'rgb(10, 20, 30)',
  '--custom-foreground': 'rgb(40, 50, 60)',
  '--custom-text': 'rgb(70, 80, 90)',
}

const viewSeparator = (props: Record<string, unknown> = {}) => <Separator label="or" {...props} />

const lineColor = (selector: string) => getComputedStyle(one(selector)!).borderTopColor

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
    })
  })

  describe('Prop label', () => {
    describe('with label', () => {
      it('the label is a span that shows or', async () => {
        await render(Separator, { props: { label: 'or' } })
        expect(one(LABEL)!.tagName).toBe('SPAN')
        expect(one(LABEL)).toHaveTextContent(/^or$/)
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
    describe('with orientation vertical', () => {
      it("ui-sdk's Separator receives it", async () => {
        await render(Separator, { props: { orientation: 'vertical' } })
        expect(received(ROOT, SeparatorRoot)).toMatchObject({ props: { orientation: 'vertical' } })
      })
    })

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
    describe('with type unknown', () => {
      it.each(['double', undefined])('it looks like solid with %s', async (type) => {
        const unknown = (await render(viewSeparator({ type }))).container
        const solid = (await render(viewSeparator({ type: 'solid' }))).container
        expect(unknown.innerHTML).toBe(solid.innerHTML)
      })
    })
  })

  describe('Prop size', () => {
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
      it(`its root sets the --${color} tokens`, async () => {
        await render(Separator, { props: { color } })
        expectTokens(one(ROOT)!, 'separator', color)
      })
    })

    describe('with color custom token', () => {
      beforeEach(async () => {
        await render(() => (
          <div style={customTokens}>
            <Separator color="custom" />
          </div>
        ))
      })

      it('its root sets --custom, --custom-foreground and --custom-text', () => {
        expectTokens(one(ROOT)!, 'separator', 'custom')
      })
    })

    describe('with color unknown', () => {
      it.each([undefined, '', '  ', '#db2777', 'missing'])(
        'its line is in the border color with %j',
        async (color) => {
          await render(() => (
            <div>
              <div data-testid="border" style={{ borderTopColor: 'var(--border)' }} />
              {viewSeparator({ color })}
            </div>
          ))
          expect(lineColor(ROOT)).toBe(lineColor(BORDER))
        },
      )
    })
  })

  describe('Prop position', () => {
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
