import { beforeEach, describe, expect, it } from 'vitest'
import { render } from 'vitest-browser-vue'
import {
  iconAttrsExclude,
  Status,
  statusAttrsExclude,
  type IconName,
  type StatusProps,
} from '@nono/ui'
import { expectFill } from '@test/shared/colors'
import { one } from '@test/shared/dom'
import { iconMarkup } from '@test/shared/looks'
import { reactivityTests } from '@test/shared/reactivity'
import { attrsTests, uiTests } from '@test/shared/ui'

const ROOT = '[data-ui="status-root"]'
const PING = '[data-ui="status-ping"]'
const ICON = '[data-ui="status-icon"]'

const viewStatus = (props: Record<string, unknown> = {}) => <Status pulse icon="check" {...props} />

const expectSameLook = async (props: Record<string, unknown>, expected: StatusProps) => {
  const actual = (await render(viewStatus(props))).container
  const reference = (await render(viewStatus({ ...expected }))).container
  expect(actual.innerHTML).toBe(reference.innerHTML)
}

describe('Status', () => {
  describe('Ui', () => {
    uiTests({
      name: 'status',
      nodes: ['root', 'ping', 'icon'],
      render: viewStatus,
      kept: { root: statusAttrsExclude, icon: iconAttrsExclude },
    })
  })

  describe('Attrs', () => {
    attrsTests({ name: 'status', render: viewStatus, kept: statusAttrsExclude })
  })

  describe('Reactivity', () => {
    reactivityTests({ render: viewStatus, changes: { 'aria-label': [undefined, 'Online'] } })
  })

  describe('Base', () => {
    describe('every status', () => {
      beforeEach(async () => {
        await render(Status)
      })

      it('it is a span', () => {
        expect(one(ROOT)!.tagName).toBe('SPAN')
      })

      it('it is a positioning context for the ping ring', () => {
        expect(one(ROOT)).toHaveClass('relative')
      })
    })
  })

  describe('Prop color', () => {
    describe('with color unknown', () => {
      it.each([undefined, '', '#db2777', 'missing'])(
        'it looks like neutral with %j',
        async (color) => {
          await render(viewStatus({ color }))
          expectFill(one(ROOT)!, 'status', 'neutral')
        },
      )
    })
  })

  describe('Prop size', () => {
    describe('with size unknown', () => {
      it.each(['xxl', undefined])('it looks like md with %s', async (size) => {
        await expectSameLook({ size }, { size: 'md' })
      })
    })
  })

  describe('Prop pulse', () => {
    describe('with pulse', () => {
      beforeEach(async () => {
        await render(Status, { props: { pulse: true } })
      })

      it('there is a ping ring inside the dot, a span', () => {
        expect(one(PING)!.tagName).toBe('SPAN')
        expect(one(ROOT)).toContainElement(one(PING) as HTMLElement)
      })

      it('it grows and fades, staying still when the user prefers reduced motion', () => {
        expect(one(PING)).toHaveClass('motion-safe:animate-ping')
      })

      // Without its animation the ring blends into the dot, so no screenshot shows it.
      it('it covers the dot', () => {
        expect(one(PING)).toHaveClass('absolute', 'inset-0')
      })

      it('it is round, in the color at 75%', () => {
        expect(one(PING)).toHaveClass('rounded-full', 'bg-(--status-color)', 'opacity-75')
      })
    })

    describe('with pulse and content', () => {
      it.each([
        ['an icon', ICON, () => <Status pulse icon="check" />],
        ['slot content', 'b', () => <Status pulse>{{ default: () => <b>3</b> }}</Status>],
      ])('the ring stays behind %s', async (_, selector, view) => {
        await render(view)
        const content = one(selector)!
        const { left, top, width, height } = content.getBoundingClientRect()
        const front = document.elementFromPoint(left + width / 2, top + height / 2)
        expect(front?.closest(selector)).toBe(content)
      })
    })

    describe('without pulse', () => {
      it.each([false, undefined])('there is no ping ring with %s', async (pulse) => {
        await render(Status, { props: { pulse } })
        expect(one(PING)).toBeNull()
      })
    })
  })

  describe('Prop icon', () => {
    describe('with icon', () => {
      beforeEach(async () => {
        await render(Status, { props: { icon: 'check' } })
      })

      it('the check icon shows inside the dot', async () => {
        expect(one(ROOT)).toContainElement(one(ICON) as HTMLElement)
        expect(one(ICON)!.innerHTML).toBe(await iconMarkup('check'))
      })
    })

    describe('with icon empty', () => {
      it.each(['', undefined])('there is no icon with %s', async (icon) => {
        await render(Status, { props: { icon: icon as IconName | undefined } })
        expect(one(ICON)).toBeNull()
      })
    })
  })

  describe('Slot default', () => {
    describe('with default slot', () => {
      it.each<StatusProps>([{ icon: 'check' }, { icon: undefined }])(
        'the slot content shows inside the dot, in place of the icon, with icon $icon',
        async (props) => {
          await render(() => <Status {...props}>{{ default: () => <b>3</b> }}</Status>)
          expect(one(ROOT)!.querySelector('b')).toHaveTextContent('3')
          expect(one(ICON)).toBeNull()
        },
      )
    })
  })

  describe('Behavior announcements', () => {
    describe('a status without a name is hidden', () => {
      it.each([{}, { 'aria-label': '' }, { 'aria-labelledby': '' }])(
        'it is hidden from screen readers, with no role, with %j',
        async (attrs) => {
          await render(viewStatus(attrs))
          expect(one(ROOT)).toHaveAttribute('aria-hidden', 'true')
          expect(one(ROOT)).not.toHaveAttribute('role')
        },
      )
    })

    describe('a named status is an image', () => {
      it.each([
        ['aria-label', () => <Status aria-label="Online" />],
        [
          'aria-labelledby',
          () => (
            <>
              <span id="status-name">Online</span>
              <Status aria-labelledby="status-name" />
            </>
          ),
        ],
      ])('it is announced as one image named by it, not hidden, with %s', async (_, view) => {
        await render(view)
        expect(one(ROOT)).toHaveAttribute('role', 'img')
        expect(one(ROOT)).toHaveAccessibleName('Online')
        expect(one(ROOT)).not.toHaveAttribute('aria-hidden')
      })
    })

    describe('a status ignores a role and aria-hidden of its own', () => {
      it('without a name, they are ignored: it stays hidden with no role', async () => {
        await render(Status, { attrs: { role: 'button', 'aria-hidden': 'false' } })
        expect(one(ROOT)).toHaveAttribute('aria-hidden', 'true')
        expect(one(ROOT)).not.toHaveAttribute('role')
      })

      it('with a name, they are ignored: it stays a visible image', async () => {
        await render(Status, {
          attrs: { 'aria-label': 'Online', role: 'button', 'aria-hidden': 'true' },
        })
        expect(one(ROOT)).toHaveAttribute('role', 'img')
        expect(one(ROOT)).not.toHaveAttribute('aria-hidden')
      })
    })
  })
})
