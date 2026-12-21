import { beforeEach, describe, expect, it } from 'vitest'
import { render } from 'vitest-browser-vue'
import { Icon, iconAttrsExclude, icons, type IconName, type IconSize } from '@nono/ui'
import { expectFill, expectTokens } from '@test/shared/colors'
import { one } from '@test/shared/dom'
import { reactivityTests } from '@test/shared/reactivity'
import { attrsTests, uiTests } from '@test/shared/ui'

const ROOT = '[data-ui="icon-root"]'

const viewIcon = (props: Record<string, unknown> = {}) => <Icon name="check" {...props} />

const drawing = (svg: Element) =>
  [...svg.children].map((child) => [
    child.localName,
    Object.fromEntries([...child.attributes].map(({ name, value }) => [name, value])),
  ])

describe('Icon', () => {
  describe('Ui', () => {
    uiTests({ name: 'icon', nodes: ['root'], render: viewIcon, kept: { root: iconAttrsExclude } })
  })

  describe('Attrs', () => {
    attrsTests({ name: 'icon', render: viewIcon, kept: iconAttrsExclude })
  })

  describe('Reactivity', () => {
    reactivityTests({ render: viewIcon, changes: { 'aria-label': [undefined, 'Check'] } })
  })

  describe('Base', () => {
    describe('every icon', () => {
      beforeEach(async () => {
        await render(viewIcon)
      })

      it('it is an svg in a 24 by 24 box that does not shrink', () => {
        expect(one(ROOT)!.localName).toBe('svg')
        expect(one(ROOT)).toHaveAttribute('viewBox', '0 0 24 24')
        expect(one(ROOT)).toHaveClass('shrink-0')
      })

      it('it is outlined, not filled, its lines in the current text color with round ends and joins', () => {
        expect(one(ROOT)).toHaveAttribute('fill', 'none')
        expect(one(ROOT)).toHaveAttribute('stroke', 'currentColor')
        expect(one(ROOT)).toHaveAttribute('stroke-linecap', 'round')
        expect(one(ROOT)).toHaveAttribute('stroke-linejoin', 'round')
      })
    })
  })

  describe('Prop name', () => {
    describe('with name check', () => {
      it('it draws the check', async () => {
        await render(viewIcon({ name: 'check' }))
        expect(drawing(one(ROOT)!)).toEqual(
          icons.check.map(([tag, attrs]) => [
            tag,
            Object.fromEntries(Object.entries(attrs).map(([name, value]) => [name, String(value)])),
          ]),
        )
      })
    })

    describe('with name unknown', () => {
      it('it is an empty svg, with nothing drawn', async () => {
        await render(viewIcon({ name: 'unknown' as IconName }))
        expect(one(ROOT)!.childElementCount).toBe(0)
      })
    })
  })

  describe('Prop size', () => {
    describe.each<{ size: IconSize; looks: string; root: string }>([
      { size: 'xs', looks: 'the smallest', root: 'size-3' },
      { size: 'sm', looks: 'small', root: 'size-4' },
      { size: 'md', looks: 'medium', root: 'size-5' },
      { size: 'lg', looks: 'large', root: 'size-6' },
      { size: 'xl', looks: 'the largest', root: 'size-7' },
    ])('with size $size', ({ size, looks, root }) => {
      it(`it is ${looks}`, async () => {
        await render(viewIcon({ size }))
        expect(one(ROOT)).toHaveClass(root)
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
    describe.each(['primary', 'neutral', 'info', 'success', 'warning', 'error'])(
      'with color %s',
      (color) => {
        it(`it uses the --${color} tokens, drawing in their text tone`, async () => {
          await render(viewIcon({ color }))
          expectTokens(one(ROOT)!, 'icon', color)
          expect(one(ROOT)).toHaveClass('text-(--icon-color-text)')
        })
      },
    )

    describe('with color custom token', () => {
      it('it uses --custom, --custom-foreground and --custom-text', async () => {
        await render(() => (
          <div style="--custom: rgb(1, 2, 3); --custom-foreground: rgb(4, 5, 6); --custom-text: rgb(7, 8, 9)">
            {viewIcon({ color: 'custom' })}
          </div>
        ))
        expectTokens(one(ROOT)!, 'icon', 'custom')
      })

      it('where the theme does not define --custom, it is primary', async () => {
        await render(viewIcon({ color: 'custom' }))
        expectFill(one(ROOT)!, 'icon', 'primary')
      })
    })

    describe('with color not a token', () => {
      it.each([undefined, '', '  ', '#db2777'])(
        'it takes the color of the text around it, with no color variables, with %j',
        async (color) => {
          await render(() => <div style="color: rgb(1, 2, 3)">{viewIcon({ color })}</div>)
          const root = one(ROOT) as HTMLElement
          expect(getComputedStyle(root).color).toBe('rgb(1, 2, 3)')
          expect(root).not.toHaveClass('text-(--icon-color-text)')
          expect(root.style.getPropertyValue('--icon-color')).toBe('')
        },
      )
    })
  })

  describe('Prop stroke', () => {
    describe.each<{ stroke: number | string; looks: string; width: string }>([
      { stroke: 2, looks: 'its lines are 2 wide', width: '2' },
      { stroke: 1.5, looks: 'its lines are thinner', width: '1.5' },
      { stroke: '3', looks: 'it is read as a number: its lines are thicker', width: '3' },
    ])('with stroke $stroke', ({ stroke, looks, width }) => {
      it(looks, async () => {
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
      it.each([undefined, 'thick', Infinity])('it looks like 2 with %s', async (stroke) => {
        const invalid = (await render(viewIcon({ stroke }))).container
        const two = (await render(viewIcon({ stroke: 2 }))).container
        expect(invalid.innerHTML).toBe(two.innerHTML)
      })
    })
  })

  describe('Behavior announcements', () => {
    describe('an icon without a name is hidden', () => {
      beforeEach(async () => {
        await render(viewIcon)
      })

      it('it is decorative, hidden from screen readers, with no role', () => {
        expect(one(ROOT)).toHaveAttribute('aria-hidden', 'true')
        expect(one(ROOT)).not.toHaveAttribute('role')
      })
    })

    describe('a named icon is an image', () => {
      it.each([
        ['aria-label', () => <Icon name="check" aria-label="Done" />],
        [
          'aria-labelledby',
          () => (
            <>
              <span id="icon-name">Done</span>
              <Icon name="check" aria-labelledby="icon-name" />
            </>
          ),
        ],
      ])('it is announced as one image named by it, not hidden, with %s', async (_, view) => {
        await render(view)
        expect(one(ROOT)).toHaveAttribute('role', 'img')
        expect(one(ROOT)).toHaveAccessibleName('Done')
        expect(one(ROOT)).not.toHaveAttribute('aria-hidden')
      })
    })

    describe('an icon ignores a role and aria-hidden of its own', () => {
      it('without a name, they are ignored: it stays hidden with no role', async () => {
        await render(viewIcon({ role: 'button', 'aria-hidden': 'false' }))
        expect(one(ROOT)).toHaveAttribute('aria-hidden', 'true')
        expect(one(ROOT)).not.toHaveAttribute('role')
      })

      it('with a name, they are ignored: it stays a visible image', async () => {
        await render(viewIcon({ 'aria-label': 'Done', role: 'button', 'aria-hidden': 'true' }))
        expect(one(ROOT)).toHaveAttribute('role', 'img')
        expect(one(ROOT)).not.toHaveAttribute('aria-hidden')
      })
    })
  })
})
