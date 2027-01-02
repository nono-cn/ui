import { beforeEach, describe, expect, it } from 'vitest'
import { render } from 'vitest-browser-vue'
import {
  Icon,
  iconAttrsExclude,
  Status,
  statusAttrsExclude,
  themeColors,
  type IconName,
  type StatusSize,
} from '@nono/ui'
import { StatusRoot } from '@/components/Status/anatomy'
import { customTokens, expectFill, expectTokens } from '@test/shared/colors'
import { one } from '@test/shared/dom'
import { received } from '@test/shared/received'
import { setMotion } from '@test/shared/states'
import {
  expectCenteredRow,
  expectCovers,
  expectStyle,
  radius,
  spacing,
  topmostAt,
} from '@test/shared/styles'
import { attrsTest, propsExcept, uiTest } from '@test/shared/ui'

const ROOT = '[data-ui="status-root"]'
const PING = '[data-ui="status-ping"]'
const ICON = '[data-ui="status-icon"]'

const viewStatus = (props: Record<string, unknown> = {}) => <Status pulse icon="check" {...props} />

const sizes: { size: StatusSize; fact: string; side: string }[] = [
  { size: 'xs', fact: 'the dot is the smallest', side: spacing(1.5) },
  { size: 'sm', fact: 'the dot is small', side: spacing(2) },
  { size: 'md', fact: 'the dot is medium', side: spacing(2.5) },
  { size: 'lg', fact: 'the dot is large', side: spacing(3) },
  { size: 'xl', fact: 'the dot is the largest', side: spacing(3.5) },
]

describe('Status', () => {
  describe('Base', () => {
    describe('every status', () => {
      beforeEach(async () => {
        const half = 'width: 50%; height: 50%'
        await render(() => <Status>{{ default: () => <b style={half} /> }}</Status>)
      })

      it('it is a span', () => {
        expect(one(ROOT)!.tagName).toBe('SPAN')
      })

      it('it sits in a line of text, centered on it', () => {
        expect(one(ROOT)).toHaveStyle({ display: 'inline-flex', verticalAlign: 'middle' })
      })

      it('it does not shrink', () => {
        expect(one(ROOT)).toHaveStyle({ flexShrink: '0' })
      })

      it('it centers its content', () => {
        expectCenteredRow(ROOT, [`${ROOT} > b`])
      })

      it('it is round', () => {
        expectStyle(ROOT, { borderRadius: radius('full') })
      })

      it('it is filled with the color', () => {
        expectStyle(ROOT, { backgroundColor: 'var(--status-color)' })
      })

      it("its content is in the color's foreground", () => {
        expectStyle(`${ROOT} > b`, { color: 'var(--status-color-foreground)' })
      })
    })

    describe('with an icon in it', () => {
      it('the icon is 80% of the size of the dot, not as big as its own size, from icon', async () => {
        await render(Status, { props: { icon: 'check' } })
        expectStyle(ICON, { width: '80%', height: '80%' })
      })

      it('the icon is 80% of the size of the dot, not as big as its own size, from the default slot', async () => {
        await render(() => <Status>{{ default: () => <Icon name="check" size="xl" /> }}</Status>)
        expectStyle(`${ROOT} > svg`, { width: '80%', height: '80%' })
      })
    })
  })

  describe('Prop color', () => {
    describe.each(themeColors)('with color %s', (color) => {
      it(`it uses the --${color} tokens`, async () => {
        await render(viewStatus({ color }))
        expectTokens(one(ROOT)!, 'status', color)
      })
    })

    describe('with color custom token', () => {
      it('it uses --custom, --custom-foreground and --custom-text', async () => {
        await render(() => <div style={customTokens}>{viewStatus({ color: 'custom' })}</div>)
        expectTokens(one(ROOT)!, 'status', 'custom')
      })
    })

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
    describe.each(sizes)('with size $size', ({ size, fact, side }) => {
      it(fact, async () => {
        await render(viewStatus({ size }))
        expectStyle(ROOT, { width: side, height: side })
      })
    })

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

      it('it grows and fades', async () => {
        await setMotion('no-preference')
        expect(one(PING)).toHaveStyle({ animationName: 'ping' })
      })

      it('it stays still when the user prefers reduced motion', async () => {
        await setMotion('reduce')
        expect(one(PING)).toHaveStyle({ animationName: 'none' })
      })

      it('it covers the dot', () => {
        expectCovers(PING, ROOT)
      })

      it('it is over the fill of the dot, not behind it', () => {
        expect(topmostAt(ROOT)).toBe(one(PING))
      })

      it('it is round', () => {
        expectStyle(PING, { borderRadius: radius('full') })
      })

      it('it is in the color at 75%', () => {
        expectStyle(PING, { backgroundColor: 'var(--status-color)' })
        expect(one(PING)).toHaveStyle({ opacity: '0.75' })
      })
    })

    describe('with pulse and content', () => {
      it('the ring stays behind the icon', async () => {
        await render(Status, { props: { pulse: true, icon: 'check' } })
        expect(one(PING)).not.toBeNull()
        expect(one(ICON)).toContainElement(topmostAt(ROOT))
      })

      it('the ring stays behind the slot content', async () => {
        const full = 'width: 100%; height: 100%'
        await render(() => <Status pulse>{{ default: () => <b style={full} /> }}</Status>)
        expect(one(PING)).not.toBeNull()
        expect(topmostAt(ROOT)).toBe(one(`${ROOT} > b`))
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
      beforeEach(async () => {
        await render(Status, { props: { icon: 'check' } })
      })

      it('the check icon shows inside the dot', () => {
        expect(one(ROOT)).toContainElement(one(ICON) as HTMLElement)
        expect(received(ICON, Icon)).toMatchObject({ props: { name: 'check' } })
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

  describe('Prop ui', () => {
    describe('with ui', () => {
      uiTest({
        name: 'status',
        nodes: {
          root: [propsExcept(StatusRoot, ['ariaLabel', 'ariaLabelledby'])],
          ping: [],
          icon: [Icon, ...iconAttrsExclude],
        },
        render: viewStatus,
      })
    })
  })

  describe('Attrs', () => {
    describe('with attrs', () => {
      attrsTest({ name: 'status', exclude: statusAttrsExclude, render: viewStatus })
    })
  })

  describe('Slot default', () => {
    describe('with default slot', () => {
      it.each<IconName | undefined>(['check', undefined])(
        'the dot shows the slot, without the icon, with icon %s',
        async (icon) => {
          await render(() => <Status icon={icon}>{{ default: () => <b>3</b> }}</Status>)
          expect(one(`${ROOT} > b`)).toHaveTextContent('3')
          expect(one(ICON)).toBeNull()
        },
      )
    })
  })
})
