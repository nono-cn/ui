import { beforeEach, describe, expect, it } from 'vitest'
import { render } from 'vitest-browser-vue'
import { Icon, iconAttrsExclude, themeColors } from '@nono/ui'
import { expectTokens } from '@test/shared/colors'
import { one } from '@test/shared/dom'
import { attrsTests, uiTests } from '@test/shared/ui'

const ROOT = '[data-ui="icon-root"]'

const customTokens = {
  '--custom': 'rgb(10, 20, 30)',
  '--custom-foreground': 'rgb(40, 50, 60)',
  '--custom-text': 'rgb(70, 80, 90)',
}

const viewIcon = (props: Record<string, unknown> = {}) => <Icon name="check" {...props} />

describe('Icon', () => {
  describe('Ui', () => {
    uiTests({ name: 'icon', nodes: ['root'], render: viewIcon, kept: { root: iconAttrsExclude } })
  })

  describe('Attrs', () => {
    attrsTests({ name: 'icon', render: viewIcon, kept: iconAttrsExclude })
  })

  describe('Base', () => {
    describe('every icon', () => {
      it('it is an svg', async () => {
        await render(viewIcon())
        expect(one(ROOT)!.tagName).toBe('svg')
      })
    })
  })

  describe('Prop name', () => {
    describe('with name unknown', () => {
      it('it draws nothing', async () => {
        await render(viewIcon({ name: 'unknown' }))
        expect(one(ROOT)!.childElementCount).toBe(0)
      })
    })
  })

  describe('Prop size', () => {
    describe('with size unknown', () => {
      it.each(['xxl', undefined])('it looks like md with %s', async (size) => {
        const unknown = (await render(viewIcon({ size }))).container
        const md = (await render(viewIcon({ size: 'md' }))).container
        expect(unknown.innerHTML).toBe(md.innerHTML)
      })
    })
  })

  describe('Prop color', () => {
    describe.each(themeColors)('with color %s', (color) => {
      it(`it uses the --${color} tokens`, async () => {
        await render(viewIcon({ color }))
        expectTokens(one(ROOT)!, 'icon', color)
      })
    })

    describe('with color custom token', () => {
      beforeEach(async () => {
        await render(() => <div style={customTokens}>{viewIcon({ color: 'custom' })}</div>)
      })

      it('it uses --custom, --custom-foreground and --custom-text', () => {
        expectTokens(one(ROOT)!, 'icon', 'custom')
      })
    })

    describe('with color unknown', () => {
      it.each([undefined, 'currentColor', '', '  ', '#db2777', 'missing'])(
        'it takes the color of the text around it with %j',
        async (color) => {
          await render(() => <div style={{ color: 'rgb(1, 2, 3)' }}>{viewIcon({ color })}</div>)
          expect(getComputedStyle(one(ROOT)!).color).toBe('rgb(1, 2, 3)')
        },
      )
    })
  })

  describe('Prop stroke', () => {
    describe('with stroke not positive', () => {
      it.each([0, -1])('it looks like 2 with %s', async (stroke) => {
        const invalid = (await render(viewIcon({ stroke }))).container
        const two = (await render(viewIcon({ stroke: 2 }))).container
        expect(invalid.innerHTML).toBe(two.innerHTML)
      })
    })

    describe('with stroke not finite', () => {
      it.each([undefined, '', 'thick', Infinity])('it looks like 2 with %o', async (stroke) => {
        const invalid = (await render(viewIcon({ stroke }))).container
        const two = (await render(viewIcon({ stroke: 2 }))).container
        expect(invalid.innerHTML).toBe(two.innerHTML)
      })
    })
  })
})
