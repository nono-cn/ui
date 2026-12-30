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
  expectFitWidth,
  expectStyle,
  radius,
  spacing,
  text,
  weight,
} from '@test/shared/styles'
import { attrsTests, uiTests } from '@test/shared/ui'

const ROOT = '[data-ui="announcement-root"]'
const BADGE = '[data-ui="announcement-badge"]'
const ICON = '[data-ui="announcement-icon"]'
const LABEL = '[data-ui="announcement-label"]'
const TRAILING = '[data-ui="announcement-trailing"]'

type Line = [fact: string, selector: string, styles: Record<string, string>]

const sizes: { size: AnnouncementSize; start: string; end: string; lines: Line[] }[] = [
  {
    size: 'md',
    start: spacing(1),
    end: spacing(3),
    lines: [
      ['its text is small', ROOT, { fontSize: text('sm') }],
      ['its nodes have a gap', ROOT, { gap: spacing(2) }],
      ['it has padding above and below', ROOT, { paddingBlock: spacing(1) }],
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
    start: spacing(1),
    end: spacing(3.5),
    lines: [
      ['its text is base', ROOT, { fontSize: text('base') }],
      ['its nodes have a gap', ROOT, { gap: spacing(2.5) }],
      ['it has padding above and below', ROOT, { paddingBlock: spacing(1) }],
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
    start: spacing(1),
    end: spacing(4),
    lines: [
      ['its text is large', ROOT, { fontSize: text('lg') }],
      ['its nodes have a gap', ROOT, { gap: spacing(3) }],
      ['it has padding above and below', ROOT, { paddingBlock: spacing(1) }],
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
  <Announcement label="Dark mode is here" badge="Release" icon="heart" {...props}>
    {{ trailing: () => 'Trailing' }}
  </Announcement>
)

const Section = defineComponent((_, { slots }) => () => <section>{slots.default?.()}</section>)

const force = async (state: ForcedState) => {
  one(ROOT)!.setAttribute('data-force', state)
  await forceStates()
}

describe('Announcement', () => {
  describe('Ui', () => {
    uiTests({
      name: 'announcement',
      nodes: ['root', 'badge', 'icon', 'label', 'trailing'],
      render: viewAnnouncement,
      kept: { icon: iconAttrsExclude },
    })
  })

  describe('Attrs', () => {
    attrsTests({ name: 'announcement', render: viewAnnouncement })
  })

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

      it('its text is aligned to the start', () => {
        expect(one(ROOT)).toHaveStyle({ textAlign: 'start' })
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
      beforeEach(async () => {
        await render(() => (
          <div style="width: 15rem">
            {viewAnnouncement({ label: 'Dark mode is here '.repeat(9) })}
          </div>
        ))
      })

      it('the label stays on one line and ends in an ellipsis', () => {
        expect(one(LABEL)).toHaveStyle({
          overflow: 'hidden',
          textOverflow: 'ellipsis',
          whiteSpace: 'nowrap',
        })
        expect(one(LABEL)!.scrollWidth).toBeGreaterThan(one(LABEL)!.clientWidth)
        expect(boxOf(TRAILING).right).toBeLessThan(boxOf(ROOT).right)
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

      it('its text is medium weight and on one line', () => {
        expectStyle(BADGE, { fontWeight: weight('medium') })
        expect(one(BADGE)).toHaveStyle({ whiteSpace: 'nowrap' })
      })

      it('it is as tall as the label', () => {
        expect(boxOf(BADGE).height).toBeCloseTo(boxOf(LABEL).height, 1)
      })
    })

    describe('with badge empty', () => {
      it.each(['', undefined])('there is no badge with %j', async (badge) => {
        await render(Announcement, { props: { label: 'Dark mode is here', badge } })
        expect(one(ROOT)).not.toBeNull()
        expect(one(BADGE)).toBeNull()
      })
    })
  })

  describe('Prop icon', () => {
    describe('with icon', () => {
      beforeEach(async () => {
        await render(viewAnnouncement({ icon: 'heart' }))
      })

      it('the heart icon shows in the badge, before its text', () => {
        expect(one(ICON)!.parentElement).toBe(one(BADGE))
        expect(one(ICON)!.nextSibling!.textContent).toContain('Release')
        expect(received(ICON, Icon)).toMatchObject({ props: { name: 'heart' } })
      })
    })

    describe('with icon and badge empty', () => {
      it.each(['', undefined])('the badge shows only the heart icon with %j', async (badge) => {
        await render(viewAnnouncement({ icon: 'heart', badge }))
        expect(one(BADGE)!.firstElementChild).toBe(one(ICON))
        expect(one(BADGE)!.textContent!.trim()).toBe('')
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
    describe.each(sizes)('with size $size', ({ size, start, end, lines }) => {
      describe('with a badge', () => {
        beforeEach(async () => {
          await render(viewAnnouncement({ size }))
        })

        it.each(lines)('%s', (_, selector, styles) => {
          expectStyle(selector, styles)
        })

        it('it has little padding before the badge, and more at its end', () => {
          expectStyle(ROOT, { paddingInlineStart: start, paddingInlineEnd: end })
        })
      })

      it('it has the same padding before the leading slot as before a badge', async () => {
        await render(() => (
          <Announcement label="Dark mode is here" size={size}>
            {{ leading: () => <b>Slot</b> }}
          </Announcement>
        ))
        expectStyle(ROOT, { paddingInlineStart: start })
      })

      it('without them, it has the same padding at its start as at its end', async () => {
        await render(Announcement, { props: { label: 'Dark mode is here', size } })
        expectStyle(ROOT, { paddingInline: end })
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

    describe('without as', () => {
      beforeEach(async () => {
        await render(viewAnnouncement())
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

  describe('Slot default', () => {
    describe('with default slot', () => {
      it.each<AnnouncementProps>([{ label: 'Dark mode is here' }, { label: undefined }])(
        'the slot content shows in the label, in place of its text, with label $label',
        async (props) => {
          await render(() => (
            <Announcement {...props}>{{ default: () => <b>Slot</b> }}</Announcement>
          ))
          expect(one(LABEL)!.innerHTML).toBe('<b>Slot</b>')
        },
      )
    })
  })

  describe('Slot leading', () => {
    describe('with leading slot', () => {
      describe.each<AnnouncementProps>([
        { badge: 'Release', icon: 'heart' },
        { badge: undefined, icon: undefined },
      ])('with badge $badge and icon $icon', (props) => {
        beforeEach(async () => {
          await render(() => (
            <Announcement label="Dark mode is here" {...props}>
              {{ leading: () => <b>Slot</b> }}
            </Announcement>
          ))
        })

        it('the slot content shows in the root, before the label', () => {
          expect(one(ROOT)!.firstElementChild!.outerHTML).toBe('<b>Slot</b>')
          expect(one(ROOT)!.firstElementChild!.nextElementSibling).toBe(one(LABEL))
        })

        it('there is no badge', () => {
          expect(one(BADGE)).toBeNull()
        })
      })
    })
  })

  describe('Slot trailing', () => {
    describe('with trailing slot', () => {
      beforeEach(async () => {
        await render(() => (
          <Announcement label="Dark mode is here">{{ trailing: () => <b>Slot</b> }}</Announcement>
        ))
      })

      it('the slot content shows in a span after the label', () => {
        expect(one(TRAILING)!.tagName).toBe('SPAN')
        expect(one(TRAILING)!.previousElementSibling).toBe(one(LABEL))
        expect(one(TRAILING)).toHaveTextContent(/^Slot$/)
      })

      it('it is centered vertically in it', () => {
        expect(one(TRAILING)).toHaveStyle({ display: 'flex', alignItems: 'center' })
      })

      it('the span is as tall as the row', () => {
        expect(one(TRAILING)).toHaveStyle({ alignSelf: 'stretch' })
      })

      it('it keeps its width when the label does not fit', () => {
        expect(one(TRAILING)).toHaveStyle({ flexShrink: '0' })
      })
    })

    describe('without trailing slot', () => {
      it('there is no trailing node', async () => {
        await render(Announcement, { props: { label: 'Dark mode is here' } })
        expect(one(ROOT)).not.toBeNull()
        expect(one(TRAILING)).toBeNull()
      })
    })
  })
})
