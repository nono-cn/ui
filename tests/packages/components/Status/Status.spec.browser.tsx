import { beforeEach, describe, expect, it } from 'vitest'
import { render } from 'vitest-browser-vue'
import { iconAttrsExclude, Status, statusAttrsExclude, type IconName } from '@nono/ui'
import { expectFill } from '@test/shared/colors'
import { one } from '@test/shared/dom'
import { iconMarkup } from '@test/shared/looks'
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

  describe('Base', () => {
    describe('every status', () => {
      it('it is a span', async () => {
        await render(Status)
        expect(one(ROOT)!.tagName).toBe('SPAN')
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
        const unknown = (await render(viewStatus({ size }))).container
        const md = (await render(viewStatus({ size: 'md' }))).container
        expect(unknown.innerHTML).toBe(md.innerHTML)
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
    })

    describe('without pulse', () => {
      it.each([false, undefined])('there is no ping ring with %s', async (pulse) => {
        await render(Status, { props: { pulse } })
        expect(one(ROOT)).not.toBeNull()
        expect(one(PING)).toBeNull()
      })
    })
  })

  describe('Prop icon', () => {
    describe('with icon', () => {
      it('the check icon shows inside the dot', async () => {
        await render(Status, { props: { icon: 'check' } })
        expect(one(ROOT)).toContainElement(one(ICON) as HTMLElement)
        expect(one(ICON)!.innerHTML).toBe(await iconMarkup('check'))
      })
    })

    describe('with icon empty', () => {
      it.each(['', undefined])('there is no icon with %j', async (icon) => {
        await render(Status, { props: { icon: icon as IconName | undefined } })
        expect(one(ROOT)).not.toBeNull()
        expect(one(ICON)).toBeNull()
      })
    })
  })

  describe('Slot default', () => {
    describe('with default slot', () => {
      it.each<IconName | undefined>(['check', undefined])(
        'the slot content shows inside the dot, in place of the icon, with icon %s',
        async (icon) => {
          await render(() => <Status icon={icon}>{{ default: () => <b>3</b> }}</Status>)
          expect(one(`${ROOT} > b`)).toHaveTextContent('3')
          expect(one(ICON)).toBeNull()
        },
      )
    })
  })
})
