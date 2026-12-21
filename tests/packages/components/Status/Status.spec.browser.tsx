import { beforeEach, describe, expect, it } from 'vitest'
import { render } from 'vitest-browser-vue'
import {
  iconAttrsExclude,
  Status,
  statusAttrsExclude,
  type IconName,
  type StatusSize,
} from '@nono/ui'
import { expectFill, expectTokens } from '@test/shared/colors'
import { one } from '@test/shared/dom'
import { iconMarkup, look } from '@test/shared/looks'
import { reactivityTests } from '@test/shared/reactivity'
import { attrsTests, uiTests } from '@test/shared/ui'

const ROOT = '[data-ui="status-root"]'
const PING = '[data-ui="status-ping"]'
const ICON = '[data-ui="status-icon"]'

const viewStatus = (props: Record<string, unknown> = {}) => <Status pulse icon="check" {...props} />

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

      it('it is a span, a round dot that centers its content and does not shrink', () => {
        expect(one(ROOT)!.tagName).toBe('SPAN')
        expect(one(ROOT)).toHaveClass(
          'relative',
          'inline-flex',
          'shrink-0',
          'items-center',
          'justify-center',
          'rounded-full',
        )
      })

      it("it is filled with the color, with its content in the color's foreground", () => {
        expect(one(ROOT)).toHaveClass('bg-(--status-color)', 'text-(--status-color-foreground)')
      })
    })
  })

  describe('Prop color', () => {
    describe('with color primary', () => {
      it('it uses the --primary tokens', async () => {
        await render(Status, { props: { color: 'primary' } })
        expectTokens(one(ROOT)!, 'status', 'primary')
      })
    })

    describe('with color neutral', () => {
      it.each(['neutral', undefined])(
        '--status-color, --status-color-foreground and --status-color-text are --neutral, --neutral-foreground and --neutral-text with %s',
        async (color) => {
          await render(Status, { props: { color } })
          expectTokens(one(ROOT)!, 'status', 'neutral')
        },
      )
    })

    describe.each(['info', 'success', 'warning', 'error'])('with color %s', (color) => {
      it(`it uses the --${color} tokens`, async () => {
        await render(Status, { props: { color } })
        expectTokens(one(ROOT)!, 'status', color)
      })
    })

    describe('with color custom token', () => {
      it('it uses --custom, --custom-foreground and --custom-text', async () => {
        await render(() => (
          <div style="--custom: rgb(1, 2, 3); --custom-foreground: rgb(4, 5, 6); --custom-text: rgb(7, 8, 9)">
            <Status color="custom" />
          </div>
        ))
        expectTokens(one(ROOT)!, 'status', 'custom')
      })

      it('where the theme does not define --custom, it is neutral', async () => {
        await render(Status, { props: { color: 'custom' } })
        expectFill(one(ROOT)!, 'status', 'neutral')
      })
    })

    describe('with color not a token', () => {
      it('it is neutral', async () => {
        await render(Status, { props: { color: '#db2777' } })
        expectTokens(one(ROOT)!, 'status', 'neutral')
      })
    })
  })

  describe('Prop size', () => {
    describe.each<[StatusSize, string, string]>([
      ['xs', 'the smallest', 'size-1.5'],
      ['sm', 'small', 'size-2'],
      ['lg', 'large', 'size-3'],
      ['xl', 'the largest', 'size-3.5'],
    ])('with size %s', (size, words, utility) => {
      it(`the dot is ${words} (\`${utility}\`)`, async () => {
        await render(Status, { props: { size } })
        expect(one(ROOT)).toHaveClass(utility)
      })
    })

    describe('with size md', () => {
      it.each<StatusSize | undefined>(['md', undefined])(
        'the dot is medium (`size-2.5`) with %s',
        async (size) => {
          await render(Status, { props: { size } })
          expect(one(ROOT)).toHaveClass('size-2.5')
        },
      )
    })

    describe('with size unknown', () => {
      it('it looks like md', async () => {
        const unknown = await render(Status, { props: { size: 'xxl' as StatusSize } })
        const md = await render(Status, { props: { size: 'md' } })
        expect(look(unknown.container.querySelector(ROOT)!)).toEqual(
          look(md.container.querySelector(ROOT)!),
        )
      })
    })
  })

  describe('Prop pulse', () => {
    describe('with pulse', () => {
      beforeEach(async () => {
        await render(Status, { props: { pulse: true } })
      })

      it('a round span in the color at 75% covers the dot as a ring that grows and fades', () => {
        expect(one(PING)!.tagName).toBe('SPAN')
        expect(one(ROOT)).toContainElement(one(PING) as HTMLElement)
        expect(one(PING)).toHaveClass(
          'absolute',
          'inset-0',
          'animate-ping',
          'rounded-full',
          'bg-(--status-color)',
          'opacity-75',
        )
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

      it('the check icon shows inside the dot, at 80% of its size', async () => {
        expect(one(ROOT)).toContainElement(one(ICON) as HTMLElement)
        expect(one(ICON)!.innerHTML).toBe(await iconMarkup('check'))
        expect(one(ICON)).toHaveClass('size-4/5')
      })
    })

    describe('with icon and pulse', () => {
      beforeEach(async () => {
        await render(Status, { props: { icon: 'check', pulse: true } })
      })

      it('the icon shows after the ping ring and above it', () => {
        expect(one(ICON)!.previousElementSibling).toBe(one(PING))
        expect(one(ICON)).toHaveClass('relative')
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
      it.each(['check', undefined])(
        'the slot content shows inside the dot, in place of the icon, with icon %s',
        async (icon) => {
          await render(() => (
            <Status icon={icon as IconName | undefined}>{{ default: () => <b>3</b> }}</Status>
          ))
          expect(one(ROOT)!.querySelector('b')).toHaveTextContent('3')
          expect(one(ICON)).toBeNull()
        },
      )
    })
  })

  describe('Behavior announcements', () => {
    describe('a status without a name is hidden', () => {
      beforeEach(async () => {
        await render(Status)
      })

      it('it is hidden from screen readers, with no role', () => {
        expect(one(ROOT)).toHaveAttribute('aria-hidden', 'true')
        expect(one(ROOT)).not.toHaveAttribute('role')
      })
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
