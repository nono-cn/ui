import { beforeEach, describe, expect, it } from 'vitest'
import { render } from 'vitest-browser-vue'
import { defineComponent } from 'vue'
import {
  Announcement,
  Icon,
  iconAttrsExclude,
  themeColors,
  type AnnouncementProps,
  type AnnouncementSize,
  type IconName,
} from '@nono/ui'
import {
  AnnouncementBadge,
  AnnouncementRoot,
  AnnouncementTitle,
} from '@/components/Announcement/anatomy'
import { customTokens, expectFill, expectTokens } from '@test/shared/colors'
import { one } from '@test/shared/dom'
import { received } from '@test/shared/received'
import { forceStates, type ForcedState } from '@test/shared/states'
import {
  alpha,
  boxOf,
  color as themeColor,
  expectCenteredRow,
  expectFitWidth,
  expectStyle,
  radius,
  spacing,
  text,
  weight,
} from '@test/shared/styles'
import { attrsTest, propsExcept, uiTest } from '@test/shared/ui'

const ROOT = '[data-ui="announcement-root"]'
const BADGE = '[data-ui="announcement-badge"]'
const ICON = '[data-ui="announcement-icon"]'
const BADGE_LABEL = '[data-ui="announcement-badge-label"]'
const LABEL = '[data-ui="announcement-label"]'

type Line = [fact: string, selector: string, styles: Record<string, string>]

const sizes: { size: AnnouncementSize; lines: Line[] }[] = [
  {
    size: 'md',
    lines: [
      ['its text is small', ROOT, { fontSize: text('sm') }],
      ['its nodes have a gap', ROOT, { gap: spacing(2) }],
      ['it has side padding', ROOT, { paddingInline: spacing(3) }],
      [
        'the badge goes into the padding at the start, close to the border',
        BADGE,
        { marginInlineStart: spacing(-2) },
      ],
      ['the badge has side padding', BADGE, { paddingInline: spacing(1.5) }],
      ["the badge's icon and text have a gap", BADGE, { gap: spacing(1) }],
      ["the badge's text is smaller than the label", BADGE, { fontSize: text('xs') }],
      [
        "the icon is as tall as the badge's font size",
        ICON,
        { width: spacing(3), height: spacing(3) },
      ],
    ],
  },
  {
    size: 'lg',
    lines: [
      ['its text is base', ROOT, { fontSize: text('base') }],
      ['its nodes have a gap', ROOT, { gap: spacing(2.5) }],
      ['it has side padding', ROOT, { paddingInline: spacing(3.5) }],
      [
        'the badge goes into the padding at the start, close to the border',
        BADGE,
        { marginInlineStart: spacing(-2.5) },
      ],
      ['the badge has side padding', BADGE, { paddingInline: spacing(2) }],
      ["the badge's icon and text have a gap", BADGE, { gap: spacing(1) }],
      ["the badge's text is smaller than the label", BADGE, { fontSize: text('sm') }],
      [
        "the icon is as tall as the badge's font size",
        ICON,
        { width: spacing(3.5), height: spacing(3.5) },
      ],
    ],
  },
  {
    size: 'xl',
    lines: [
      ['its text is large', ROOT, { fontSize: text('lg') }],
      ['its nodes have a gap', ROOT, { gap: spacing(3) }],
      ['it has side padding', ROOT, { paddingInline: spacing(4) }],
      [
        'the badge goes into the padding at the start, close to the border',
        BADGE,
        { marginInlineStart: spacing(-3) },
      ],
      ['the badge has side padding', BADGE, { paddingInline: spacing(2.5) }],
      ["the badge's icon and text have a gap", BADGE, { gap: spacing(1.5) }],
      ["the badge's text is smaller than the label", BADGE, { fontSize: text('base') }],
      [
        "the icon is as tall as the badge's font size",
        ICON,
        { width: spacing(4), height: spacing(4) },
      ],
    ],
  },
]

const viewAnnouncement = (props: Record<string, unknown> = {}) => (
  <Announcement label="Dark mode is here" badge="Release" icon="heart" {...props} />
)

const Section = defineComponent((_, { slots }) => () => <section>{slots.default?.()}</section>)

const force = async (state: ForcedState) => {
  one(ROOT)!.setAttribute('data-force', state)
  await forceStates()
}

describe('Announcement', () => {
  describe('Base', () => {
    describe('every announcement', () => {
      beforeEach(async () => {
        await render(viewAnnouncement())
      })

      it('its root is AnnouncementRoot', () => {
        expect(received(ROOT, AnnouncementRoot)).toBeDefined()
      })

      it('it sits in a line of text', () => {
        expect(one(ROOT)).toHaveStyle({ display: 'inline-flex' })
      })

      it('it is as wide as its content', () => {
        expectFitWidth(ROOT)
      })

      it('it is never wider than its container', () => {
        expect(one(ROOT)).toHaveStyle({ maxWidth: '100%' })
      })

      it('its nodes sit in a row, centered vertically', () => {
        expect(one(ROOT)).toHaveStyle({ flexDirection: 'row', alignItems: 'center' })
      })

      it('it has a border and fully rounded corners', () => {
        expect(one(ROOT)).toHaveStyle({ borderStyle: 'solid', borderWidth: '1px' })
        expectStyle(ROOT, {
          borderColor: themeColor('border'),
          borderRadius: radius('full'),
        })
      })

      it('it has the page background and text', () => {
        expectStyle(ROOT, {
          backgroundColor: themeColor('background'),
          color: themeColor('foreground'),
        })
      })

      it('it has little padding above and below', () => {
        expectStyle(ROOT, { paddingBlock: spacing(1) })
      })
    })
  })

  describe('Prop label', () => {
    describe('with label', () => {
      it('the label is AnnouncementTitle, a span that shows Dark mode is here', async () => {
        await render(Announcement, { props: { label: 'Dark mode is here' } })
        expect(received(LABEL, AnnouncementTitle)).toBeDefined()
        expect(one(LABEL)!.tagName).toBe('SPAN')
        expect(one(LABEL)).toHaveTextContent(/^Dark mode is here$/)
      })

      it('its text is semibold', async () => {
        await render(Announcement, { props: { label: 'Dark mode is here' } })
        expectStyle(LABEL, { fontWeight: weight('semibold') })
      })
    })

    describe('with label that does not fit', () => {
      it('the label stays on one line and ends in an ellipsis', async () => {
        await render(() => (
          <div style="width: 10rem">
            {viewAnnouncement({ label: 'A label longer than its container' })}
          </div>
        ))
        expect(one(LABEL)).toHaveStyle({
          overflow: 'hidden',
          textOverflow: 'ellipsis',
          whiteSpace: 'nowrap',
        })
        expect(one(LABEL)!.scrollWidth).toBeGreaterThan(one(LABEL)!.clientWidth)
        expect(boxOf(LABEL).right).toBeLessThan(boxOf(ROOT).right)
      })

      it('the badge stays whole', async () => {
        const { unmount } = await render(viewAnnouncement())
        const { width } = boxOf(BADGE)
        await unmount()
        await render(() => (
          <div style="width: 10rem">
            {viewAnnouncement({ label: 'A label longer than its container' })}
          </div>
        ))
        expect(boxOf(BADGE).width).toBe(width)
      })
    })

    describe('with label empty', () => {
      it.each(['', undefined])('there is no label with %j', async (label) => {
        await render(Announcement, { props: { label, badge: 'Release' } })
        expect(one(ROOT)).not.toBeNull()
        expect(one(LABEL)).toBeNull()
      })
    })
  })

  describe('Prop badge', () => {
    describe('with badge', () => {
      beforeEach(async () => {
        await render(viewAnnouncement())
      })

      it('the badge is AnnouncementBadge, a span before the label that shows Release', () => {
        expect(received(BADGE, AnnouncementBadge)).toBeDefined()
        expect(one(BADGE)!.tagName).toBe('SPAN')
        expect(one(BADGE)!.nextElementSibling).toBe(one(LABEL))
        expect(one(BADGE)).toHaveTextContent(/^Release$/)
      })

      it('it has a border and fully rounded corners', () => {
        expect(one(BADGE)).toHaveStyle({ borderStyle: 'solid', borderWidth: '1px' })
        expectStyle(BADGE, { borderRadius: radius('full') })
      })

      it('its icon and text sit in a row, centered vertically', () => {
        expect(one(BADGE)).toHaveStyle({ display: 'flex', alignItems: 'center' })
      })

      it('its text is medium weight', () => {
        expectStyle(BADGE, { fontWeight: weight('medium') })
      })

      it('it is as tall as the label', () => {
        expect(boxOf(BADGE).height).toBeCloseTo(boxOf(LABEL).height, 1)
      })
    })

    describe('with badge that does not fit', () => {
      beforeEach(async () => {
        await render(() => (
          <div style="width: 10rem">
            {viewAnnouncement({ badge: 'A badge longer than its container' })}
          </div>
        ))
      })

      it("the badge's text stays on one line and ends in an ellipsis", () => {
        expect(one(BADGE_LABEL)).toHaveStyle({
          overflow: 'hidden',
          textOverflow: 'ellipsis',
          whiteSpace: 'nowrap',
        })
        expect(one(BADGE_LABEL)!.scrollWidth).toBeGreaterThan(one(BADGE_LABEL)!.clientWidth)
      })

      it('the start of the label still shows', () => {
        expectStyle(LABEL, { minWidth: '3ch' })
      })

      it('both stay inside the announcement', () => {
        expect(boxOf(BADGE).right).toBeLessThan(boxOf(LABEL).left)
        expect(boxOf(LABEL).right).toBeLessThan(boxOf(ROOT).right)
      })
    })

    describe('with badge and icon empty', () => {
      it.each(['', undefined])('there is no badge with %j', async (empty) => {
        await render(viewAnnouncement({ badge: empty, icon: empty }))
        expect(one(ROOT)).not.toBeNull()
        expect(one(BADGE)).toBeNull()
      })
    })
  })

  describe('Prop icon', () => {
    describe('with icon', () => {
      it('our Icon shows in the badge, before its text, and receives heart', async () => {
        await render(viewAnnouncement({ icon: 'heart' }))
        expect([...one(BADGE)!.children]).toEqual([one(ICON), one(BADGE_LABEL)])
        expect(one(BADGE_LABEL)).toHaveTextContent(/^Release$/)
        expect(received(ICON, Icon)).toMatchObject({ props: { name: 'heart' } })
      })
    })

    describe('with icon and badge empty', () => {
      it.each(['', undefined])('the badge shows only the heart icon with %j', async (badge) => {
        await render(Announcement, { props: { icon: 'heart', badge } })
        expect([...one(BADGE)!.children]).toEqual([one(ICON)])
        expect(one(BADGE)!.textContent).toBe('')
      })
    })

    describe('with icon empty', () => {
      it.each(['', undefined])('there is no icon with %j', async (icon) => {
        await render(viewAnnouncement({ icon: icon as IconName | undefined }))
        expect(one(BADGE)).not.toBeNull()
        expect(one(ICON)).toBeNull()
      })
    })
  })

  describe('Prop variant', () => {
    describe('with variant solid', () => {
      beforeEach(async () => {
        await render(viewAnnouncement({ variant: 'solid' }))
      })

      it('the badge has no visible border', () => {
        expect(one(BADGE)).toHaveStyle({ borderColor: 'rgba(0, 0, 0, 0)' })
      })

      it('it is filled with the color', () => {
        expectStyle(BADGE, { backgroundColor: 'var(--announcement-color)' })
      })

      it("its text is in the color's foreground", () => {
        expectStyle(BADGE, { color: 'var(--announcement-color-foreground)' })
      })
    })

    describe('with variant outline', () => {
      beforeEach(async () => {
        await render(viewAnnouncement({ variant: 'outline' }))
      })

      it('the badge has a border in the text tone at 40%', () => {
        expectStyle(BADGE, { borderColor: alpha('--announcement-color-text', 40) })
      })

      it('it has no background', () => {
        expect(one(BADGE)).toHaveStyle({ backgroundColor: 'rgba(0, 0, 0, 0)' })
      })

      it('its text is in the text tone', () => {
        expectStyle(BADGE, { color: 'var(--announcement-color-text)' })
      })
    })

    describe('with variant plain', () => {
      beforeEach(async () => {
        await render(viewAnnouncement({ variant: 'plain' }))
      })

      it('the badge has no visible border', () => {
        expect(one(BADGE)).toHaveStyle({ borderColor: 'rgba(0, 0, 0, 0)' })
      })

      it('it has no background', () => {
        expect(one(BADGE)).toHaveStyle({ backgroundColor: 'rgba(0, 0, 0, 0)' })
      })

      it('its text is in the text tone', () => {
        expectStyle(BADGE, { color: 'var(--announcement-color-text)' })
      })
    })

    describe('with variant subtle', () => {
      beforeEach(async () => {
        await render(viewAnnouncement({ variant: 'subtle' }))
      })

      it('the badge has a border in the text tone at 20%', () => {
        expectStyle(BADGE, { borderColor: alpha('--announcement-color-text', 20) })
      })

      it('its background is the color at 10%', () => {
        expectStyle(BADGE, { backgroundColor: alpha('--announcement-color', 10) })
      })

      it('its text is in the text tone', () => {
        expectStyle(BADGE, { color: 'var(--announcement-color-text)' })
      })
    })

    describe('with variant soft', () => {
      beforeEach(async () => {
        await render(viewAnnouncement({ variant: 'soft' }))
      })

      it('the badge has no visible border', () => {
        expect(one(BADGE)).toHaveStyle({ borderColor: 'rgba(0, 0, 0, 0)' })
      })

      it('its background is the color at 10%', () => {
        expectStyle(BADGE, { backgroundColor: alpha('--announcement-color', 10) })
      })

      it('its text is in the text tone', () => {
        expectStyle(BADGE, { color: 'var(--announcement-color-text)' })
      })
    })

    describe('with variant unknown', () => {
      it.each(['ghost', undefined])('it looks like solid with %s', async (variant) => {
        const unknown = (await render(viewAnnouncement({ variant }))).container
        const solid = (await render(viewAnnouncement({ variant: 'solid' }))).container
        expect(unknown.innerHTML).toBe(solid.innerHTML)
      })
    })
  })

  describe('Prop color', () => {
    describe.each(themeColors)('with color %s', (color) => {
      it(`it uses the --${color} tokens`, async () => {
        await render(viewAnnouncement({ color }))
        expectTokens(one(ROOT)!, 'announcement', color)
      })
    })

    describe('with color custom token', () => {
      it('it uses --custom, --custom-foreground and --custom-text', async () => {
        await render(() => <div style={customTokens}>{viewAnnouncement({ color: 'custom' })}</div>)
        expectTokens(one(ROOT)!, 'announcement', 'custom')
      })
    })

    describe('with color unknown', () => {
      it.each([undefined, '', '#db2777', 'missing'])(
        'it looks like primary with %j',
        async (color) => {
          await render(viewAnnouncement({ color }))
          expectFill(one(ROOT)!, 'announcement', 'primary')
        },
      )
    })
  })

  describe('Prop size', () => {
    describe.each(sizes)('with size $size', ({ size, lines }) => {
      it.each(lines)('%s', async (_, selector, styles) => {
        await render(() => <div style="font-size: 10px">{viewAnnouncement({ size })}</div>)
        expectStyle(selector, styles)
      })
    })

    describe('with size unknown', () => {
      it.each(['xxl', undefined])('it looks like md with %s', async (size) => {
        const unknown = (await render(viewAnnouncement({ size }))).container
        const md = (await render(viewAnnouncement({ size: 'md' }))).container
        expect(unknown.innerHTML).toBe(md.innerHTML)
      })
    })
  })

  describe('Prop as', () => {
    describe('with as', () => {
      describe.each([
        { as: 'a', tag: 'A' },
        { as: 'button', tag: 'BUTTON' },
        { as: 'section', tag: 'SECTION' },
        { as: Section, tag: 'SECTION' },
      ])('with $as', ({ as, tag }) => {
        beforeEach(async () => {
          await render(viewAnnouncement({ as }))
        })

        it(`the root is a ${tag}, with the badge and the label inside it`, () => {
          expect(one(ROOT)!.tagName).toBe(tag)
          expect(one(ROOT)).toContainElement(one(BADGE) as HTMLElement)
          expect(one(ROOT)).toContainElement(one(LABEL) as HTMLElement)
        })

        it('AnnouncementRoot receives an empty role', () => {
          expect(received(ROOT, AnnouncementRoot)).toMatchObject({ props: { role: '' } })
        })
      })
    })

    describe('with as and role', () => {
      it('AnnouncementRoot receives status', async () => {
        await render(viewAnnouncement({ as: 'section', role: 'status' }))
        expect(received(ROOT, AnnouncementRoot)).toMatchObject({ props: { role: 'status' } })
      })
    })

    describe.each(['', undefined])('without as, with %j', (as) => {
      beforeEach(async () => {
        await render(viewAnnouncement({ as }))
      })

      it('the root is a div', () => {
        expect(one(ROOT)!.tagName).toBe('DIV')
      })

      it('AnnouncementRoot receives no role', () => {
        expect(received(ROOT, AnnouncementRoot)!.props.role).toBeUndefined()
      })
    })

    describe('with a root that can be pressed', () => {
      describe.each([{ as: 'button' }, { as: 'a', href: '#release' }])('with as $as', (props) => {
        beforeEach(async () => {
          await render(viewAnnouncement(props))
        })

        it('it shows a pointer', () => {
          expect(one(ROOT)).toHaveStyle({ cursor: 'pointer' })
        })

        it('its background and its ring change smoothly', () => {
          expect(one(ROOT)).toHaveStyle({ transitionProperty: 'background-color, box-shadow' })
        })

        it('its background is muted at 50% on hover', async () => {
          await force('hover')
          expectStyle(ROOT, { backgroundColor: alpha('--muted', 50) })
        })

        it('its background is muted on press', async () => {
          await force('active')
          expectStyle(ROOT, { backgroundColor: themeColor('muted') })
        })

        it('keyboard focus shows a neutral ring, with no outline', async () => {
          await force('focus')
          expect(one(ROOT)).toHaveStyle({ outlineStyle: 'none' })
          expectStyle(ROOT, {
            boxShadow: `0 0 0 3px ${alpha('--neutral', 30)}`,
          })
        })
      })
    })

    describe('with a root that cannot be pressed', () => {
      describe.each([undefined, 'a'])('with as %s', (as) => {
        beforeEach(async () => {
          await render(viewAnnouncement({ as }))
        })

        it('it shows no pointer', () => {
          expect(one(ROOT)).not.toHaveStyle({ cursor: 'pointer' })
        })

        it('its background does not change on hover', async () => {
          await force('hover')
          expectStyle(ROOT, { backgroundColor: themeColor('background') })
        })
      })
    })

    describe('with a disabled root', () => {
      describe.each([
        { as: 'button', disabled: true },
        { as: 'button', 'aria-disabled': 'true' },
        { as: 'a', href: '#release', 'aria-disabled': 'true' },
      ])('with %o', (props) => {
        beforeEach(async () => {
          await render(viewAnnouncement(props))
        })

        it('it shows a not-allowed cursor', () => {
          expect(one(ROOT)).toHaveStyle({ cursor: 'not-allowed' })
        })

        it('it is faded', () => {
          expect(one(ROOT)).toHaveStyle({ opacity: '0.5' })
        })

        it('its background does not change on hover', async () => {
          await force('hover')
          expectStyle(ROOT, { backgroundColor: themeColor('background') })
        })
      })
    })
  })

  describe('Prop ui', () => {
    describe('with ui', () => {
      uiTest({
        name: 'announcement',
        nodes: {
          root: [propsExcept(AnnouncementRoot, ['role'])],
          badge: [],
          icon: [Icon, ...iconAttrsExclude],
          badgeLabel: [],
          label: [],
        },
        render: viewAnnouncement,
      })
    })
  })

  describe('Attrs', () => {
    describe('with attrs', () => {
      attrsTest({ name: 'announcement', render: viewAnnouncement })
    })
  })

  describe('Slot label', () => {
    describe('with label slot', () => {
      it.each<AnnouncementProps>([{ label: 'Dark mode is here' }, { label: undefined }])(
        'the slot content shows in the label, in place of its text, with label $label',
        async (props) => {
          await render(() => <Announcement {...props}>{{ label: () => <b>Slot</b> }}</Announcement>)
          expect(one(LABEL)!.innerHTML).toBe('<b>Slot</b>')
        },
      )
    })

    describe('with label slot empty', () => {
      it('the label is hidden and leaves no space', async () => {
        await render(() => <Announcement badge="Release">{{ label: () => null }}</Announcement>)
        expect(one(LABEL)).toHaveStyle({ display: 'none' })
      })
    })
  })

  describe('Slot badge', () => {
    describe('with badge slot', () => {
      it.each<AnnouncementProps>([{ badge: 'Release', icon: 'heart' }, {}])(
        'the badge shows the slot content right in it, without its icon and its text, with %o',
        async (props) => {
          await render(() => <Announcement {...props}>{{ badge: () => <b>Slot</b> }}</Announcement>)
          expect(one(BADGE)!.innerHTML).toBe('<b>Slot</b>')
        },
      )
    })

    describe('with an Icon and a text in the badge slot', () => {
      it('they sit in a row, centered vertically, with the gap of the badge', async () => {
        await render(() => (
          <Announcement label="Label">
            {{ badge: () => [<Icon name="heart" size="xs" />, <b>Slot</b>] }}
          </Announcement>
        ))
        expectCenteredRow(BADGE, [`${BADGE} > svg`, `${BADGE} > b`])
        const gap = parseFloat(getComputedStyle(one(BADGE)!).columnGap)
        expect(boxOf(`${BADGE} > b`).left - boxOf(`${BADGE} > svg`).right).toBeCloseTo(gap, 1)
      })
    })

    describe('with badge slot that does not fit', () => {
      beforeEach(async () => {
        await render(() => (
          <div style="width: 10rem">
            <Announcement label="Label">
              {{ badge: () => 'A slot longer than its container' }}
            </Announcement>
          </div>
        ))
      })

      it('the text stays on one line, cut at the edge of the badge', () => {
        expect(one(BADGE)).toHaveStyle({ overflow: 'hidden', whiteSpace: 'nowrap' })
        expect(one(BADGE)!.scrollWidth).toBeGreaterThan(one(BADGE)!.clientWidth)
      })

      it('the badge stays inside the announcement', () => {
        expect(boxOf(BADGE).right).toBeLessThan(boxOf(ROOT).right)
      })
    })

    describe('with badge slot empty', () => {
      it('the badge is hidden and leaves no space', async () => {
        await render(() => <Announcement label="Label">{{ badge: () => null }}</Announcement>)
        expect(one(BADGE)).toHaveStyle({ display: 'none' })
      })
    })
  })
})
