import { beforeEach, describe, expect, it } from 'vitest'
import { render } from 'vitest-browser-vue'
import { Icon, iconAttrsExclude, icons, themeColors, type IconSize } from '@nono/ui'
import { customTokens, expectTokens } from '@test/shared/colors'
import { one } from '@test/shared/dom'
import { expectStyle, spacing } from '@test/shared/styles'
import { attrsTests, uiTests } from '@test/shared/ui'

const ROOT = '[data-ui="icon-root"]'

const viewIcon = (props: Record<string, unknown> = {}) => <Icon name="check" {...props} />

const sizes: { size: IconSize; fact: string; side: string }[] = [
  { size: 'xs', fact: 'it is the smallest', side: spacing(3) },
  { size: 'sm', fact: 'it is small', side: spacing(4) },
  { size: 'md', fact: 'it is medium', side: spacing(5) },
  { size: 'lg', fact: 'it is large', side: spacing(6) },
  { size: 'xl', fact: 'it is the largest', side: spacing(7) },
]

describe('Icon', () => {
  describe('Ui', () => {
    uiTests({ name: 'icon', nodes: ['root'], render: viewIcon, kept: { root: iconAttrsExclude } })
  })

  describe('Attrs', () => {
    attrsTests({ name: 'icon', render: viewIcon, kept: iconAttrsExclude })
  })

  describe('Base', () => {
    describe('every icon', () => {
      beforeEach(async () => {
        await render(viewIcon())
      })

      it('it is an svg', () => {
        expect(one(ROOT)!.tagName).toBe('svg')
      })

      it('it is in a 24 by 24 box', () => {
        expect(one(ROOT)).toHaveAttribute('viewBox', '0 0 24 24')
      })

      it('it is outlined, not filled', () => {
        expect(one(ROOT)).toHaveAttribute('fill', 'none')
      })

      it('its lines are in its own text color', () => {
        expect(one(ROOT)).toHaveAttribute('stroke', 'currentColor')
      })

      it('its lines have round ends and joins', () => {
        expect(one(ROOT)).toHaveAttribute('stroke-linecap', 'round')
        expect(one(ROOT)).toHaveAttribute('stroke-linejoin', 'round')
      })

      it('it does not shrink', () => {
        expect(one(ROOT)).toHaveStyle({ flexShrink: '0' })
      })
    })
  })

  describe('Prop name', () => {
    describe('with name check', () => {
      it('it draws the check', async () => {
        await render(viewIcon({ name: 'check' }))
        const nodes = [...one(ROOT)!.children]
        expect(nodes.map((node) => node.tagName)).toEqual(icons.check.map(([tag]) => tag))
        nodes.forEach((node, index) => {
          expect(node.getAttribute('d')).toBe(icons.check[index]![1].d)
        })
      })
    })

    describe('with name unknown', () => {
      it('it draws nothing', async () => {
        await render(viewIcon({ name: 'unknown' }))
        expect(one(ROOT)!.childElementCount).toBe(0)
      })
    })
  })

  describe('Prop size', () => {
    describe.each(sizes)('with size $size', ({ size, fact, side }) => {
      it(fact, async () => {
        await render(viewIcon({ size }))
        expectStyle(ROOT, { width: side, height: side })
      })
    })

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
      beforeEach(async () => {
        await render(viewIcon({ color }))
      })

      it(`it uses the --${color} tokens`, () => {
        expectTokens(one(ROOT)!, 'icon', color)
      })

      it('its lines are in their text tone', () => {
        expectStyle(ROOT, { color: 'var(--icon-color-text)' })
      })
    })

    describe('with color custom token', () => {
      beforeEach(async () => {
        await render(() => <div style={customTokens}>{viewIcon({ color: 'custom' })}</div>)
      })

      it('it uses --custom, --custom-foreground and --custom-text', () => {
        expectTokens(one(ROOT)!, 'icon', 'custom')
      })

      it('its lines are in their text tone', () => {
        expectStyle(ROOT, { color: 'var(--icon-color-text)' })
      })
    })

    describe('with color unknown', () => {
      it.each([undefined, 'currentColor', '', '  ', '#db2777', 'missing'])(
        'it takes the color of the text around it with %j',
        async (color) => {
          await render(() => <div style={{ color: 'rgb(1, 2, 3)' }}>{viewIcon({ color })}</div>)
          expect(one(ROOT)).toHaveStyle({ color: 'rgb(1, 2, 3)' })
        },
      )
    })
  })

  describe('Prop stroke', () => {
    describe.each([
      { scenario: '2', stroke: 2, fact: 'its lines are 2 wide', width: '2' },
      { scenario: '1.5', stroke: 1.5, fact: 'its lines are thinner', width: '1.5' },
      {
        scenario: 'numeric string',
        stroke: '3',
        fact: 'it is read as a number: its lines are thicker',
        width: '3',
      },
    ])('with stroke $scenario', ({ stroke, fact, width }) => {
      it(fact, async () => {
        await render(viewIcon({ stroke }))
        expect(one(ROOT)).toHaveAttribute('stroke-width', width)
      })
    })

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
