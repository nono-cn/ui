import { beforeEach, describe, expect, it } from 'vitest'
import { render } from 'vitest-browser-vue'
import { Icon, iconAttrsExclude, icons, type IconName } from '@nono/ui'
import { expectFill } from '@test/shared/colors'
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

      it('it is an svg in a 24 by 24 box', () => {
        expect(one(ROOT)!.localName).toBe('svg')
        expect(one(ROOT)).toHaveAttribute('viewBox', '0 0 24 24')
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
    describe('with size unknown', () => {
      it.each(['xxl', undefined])('it looks like md with %s', async (size) => {
        const unknown = (await render(viewIcon({ size }))).container
        const md = (await render(viewIcon({ size: 'md' }))).container
        expect(unknown.innerHTML).toBe(md.innerHTML)
      })
    })
  })

  describe('Prop color', () => {
    describe('with color missing token', () => {
      it('it falls back to primary for its fill', async () => {
        await render(viewIcon({ color: 'missing' }))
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
          expect(root.style.getPropertyValue('--icon-color')).toBe('')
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
