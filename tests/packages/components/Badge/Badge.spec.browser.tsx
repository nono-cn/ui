import { beforeEach, describe, expect, it } from 'vitest'
import { render } from 'vitest-browser-vue'
import {
  Badge,
  badgeSizes,
  Icon,
  iconAttrsExclude,
  themeColors,
  type BadgeProps,
  type BadgeSize,
  type IconName,
} from '@nono/ui'
import { BadgeRoot } from '@/components/Badge/anatomy'
import { customTokens, expectFill, expectTokens } from '@test/shared/colors'
import { one } from '@test/shared/dom'
import { received } from '@test/shared/received'
import {
  alpha,
  boxOf,
  expectCenteredRow,
  expectFitWidth,
  expectSameSize,
  expectStyle,
  radius,
  spacing,
  text,
  weight,
} from '@test/shared/styles'
import { attrsTest, uiTest } from '@test/shared/ui'

const ROOT = '[data-ui="badge-root"]'
const LEADING = '[data-ui="badge-leading"]'
const ICON = '[data-ui="badge-icon"]'
const LABEL = '[data-ui="badge-label"]'
const TRAILING = '[data-ui="badge-trailing"]'
const TRAILING_ICON = '[data-ui="badge-trailing-icon"]'

const viewBadge = (props: Record<string, unknown> = {}) => (
  <Badge label="Badge" icon="heart" trailingIcon="chevronDown" {...props} />
)

const heightOf = async (props: BadgeProps) =>
  (await render(Badge, { props })).container.querySelector(ROOT)!.getBoundingClientRect().height

type Line = [fact: string, styles: Parameters<typeof expectStyle>[1]]

const sizes: { size: BadgeSize; lines: Line[]; boxes: [fact: string, side: string] }[] = [
  {
    size: 'xs',
    lines: [
      ['it has extra small text', { fontSize: text('xs') }],
      ['its gap is the tightest', { gap: spacing(0.5) }],
      ['its side padding is the tightest', { paddingInline: spacing(0.5) }],
    ],
    boxes: ['its icon boxes are the smallest', spacing(3)],
  },
  {
    size: 'sm',
    lines: [
      ['it has small text', { fontSize: text('sm') }],
      ['its gap is the tightest', { gap: spacing(0.5) }],
      ['its side padding is the tightest', { paddingInline: spacing(0.5) }],
    ],
    boxes: ['its icon boxes are small', spacing(4)],
  },
  {
    size: 'md',
    lines: [
      ['it has base text', { fontSize: text('base') }],
      ['its gap is small', { gap: spacing(1) }],
      ['its side padding is small', { paddingInline: spacing(1) }],
    ],
    boxes: ['its icon boxes are medium', spacing(5)],
  },
  {
    size: 'lg',
    lines: [
      ['it has large text', { fontSize: text('lg') }],
      ['its gap is large', { gap: spacing(1.5) }],
      ['its side padding is large', { paddingInline: spacing(2) }],
    ],
    boxes: ['its icon boxes are large', spacing(6)],
  },
  {
    size: 'xl',
    lines: [
      ['it has extra large text', { fontSize: text('xl') }],
      ['its gap is the widest', { gap: spacing(2) }],
      ['its side padding is the widest', { paddingInline: spacing(2.5) }],
    ],
    boxes: ['its icon boxes are the largest', spacing(7)],
  },
]

describe('Badge', () => {
  describe('Base', () => {
    describe('every badge', () => {
      beforeEach(async () => {
        await render(viewBadge())
      })

      it('it is a span', () => {
        expect(one(ROOT)!.tagName).toBe('SPAN')
      })

      it('it sits in a line of text, centered on it', () => {
        expect(one(ROOT)).toHaveStyle({ display: 'inline-flex', verticalAlign: 'middle' })
      })

      it('it is as wide as its content', () => {
        expectFitWidth(ROOT)
      })

      it('it is never wider than its container', () => {
        expect(one(ROOT)).toHaveStyle({ maxWidth: '100%' })
      })

      it.each(badgeSizes)(
        'it is as tall with only an icon as with a label, with size %s',
        async (size) => {
          const withIcon = await heightOf({ size, icon: 'heart' })
          expect(withIcon).toBeCloseTo(await heightOf({ size, label: 'Badge' }), 1)
        },
      )

      it('it has a border and rounded corners', () => {
        expect(one(ROOT)).toHaveStyle({ borderStyle: 'solid', borderWidth: '1px' })
        expectStyle(ROOT, { borderRadius: radius('md') })
      })

      it('its icons and label sit in a row, centered vertically', () => {
        ;(one(ROOT) as HTMLElement).style.height = '10rem'
        expectCenteredRow(ROOT, [LEADING, LABEL, TRAILING])
      })

      it('its text is medium weight', () => {
        expectStyle(ROOT, { fontWeight: weight('medium') })
      })

      it('its text stays on one line', () => {
        expect(one(ROOT)).toHaveStyle({ whiteSpace: 'nowrap' })
      })
    })
  })

  describe('Prop label', () => {
    describe('with label', () => {
      it('the label is a span that shows Badge', async () => {
        await render(Badge, { props: { label: 'Badge' } })
        expect(one(LABEL)!.tagName).toBe('SPAN')
        expect(one(LABEL)).toHaveTextContent(/^Badge$/)
      })
    })

    describe('with label number', () => {
      it.each([3, 0])('the label shows %s', async (label) => {
        await render(Badge, { props: { label } })
        expect(one(LABEL)!.textContent).toBe(String(label))
      })
    })

    describe('with label too long', () => {
      it('the label ends in an ellipsis, inside the badge', async () => {
        await render(() => (
          <div style="width: 8rem">{viewBadge({ label: 'A label longer than its container' })}</div>
        ))
        expect(one(LABEL)).toHaveStyle({ overflow: 'hidden', textOverflow: 'ellipsis' })
        expect(one(LABEL)!.scrollWidth).toBeGreaterThan(one(LABEL)!.clientWidth)
        expect(boxOf(TRAILING).right).toBeLessThan(boxOf(ROOT).right)
      })
    })

    describe('with label empty', () => {
      it.each(['', undefined])('there is no label with %j', async (label) => {
        await render(Badge, { props: { label } })
        expect(one(LABEL)).toBeNull()
      })
    })
  })

  describe('Prop variant', () => {
    describe('with variant solid', () => {
      beforeEach(async () => {
        await render(viewBadge({ variant: 'solid' }))
      })

      it('it has no visible border', () => {
        expect(one(ROOT)).toHaveStyle({ borderColor: 'rgba(0, 0, 0, 0)' })
      })

      it('it is filled with the color', () => {
        expectStyle(ROOT, { backgroundColor: 'var(--badge-color)' })
      })

      it("its text is in the color's foreground", () => {
        expectStyle(ROOT, { color: 'var(--badge-color-foreground)' })
      })
    })

    describe('with variant outline', () => {
      beforeEach(async () => {
        await render(viewBadge({ variant: 'outline' }))
      })

      it('it has a border in the text tone at 40%', () => {
        expectStyle(ROOT, { borderColor: alpha('--badge-color-text', 40) })
      })

      it('it has no background', () => {
        expect(one(ROOT)).toHaveStyle({ backgroundColor: 'rgba(0, 0, 0, 0)' })
      })

      it('its text is in the text tone', () => {
        expectStyle(ROOT, { color: 'var(--badge-color-text)' })
      })
    })

    describe('with variant plain', () => {
      beforeEach(async () => {
        await render(viewBadge({ variant: 'plain' }))
      })

      it('it has no visible border', () => {
        expect(one(ROOT)).toHaveStyle({ borderColor: 'rgba(0, 0, 0, 0)' })
      })

      it('it has no background', () => {
        expect(one(ROOT)).toHaveStyle({ backgroundColor: 'rgba(0, 0, 0, 0)' })
      })

      it('its text is in the text tone', () => {
        expectStyle(ROOT, { color: 'var(--badge-color-text)' })
      })
    })

    describe('with variant subtle', () => {
      beforeEach(async () => {
        await render(viewBadge({ variant: 'subtle' }))
      })

      it('it has a border in the text tone at 20%', () => {
        expectStyle(ROOT, { borderColor: alpha('--badge-color-text', 20) })
      })

      it('its background is the color at 10%', () => {
        expectStyle(ROOT, { backgroundColor: alpha('--badge-color', 10) })
      })

      it('its text is in the text tone', () => {
        expectStyle(ROOT, { color: 'var(--badge-color-text)' })
      })
    })

    describe('with variant soft', () => {
      beforeEach(async () => {
        await render(viewBadge({ variant: 'soft' }))
      })

      it('it has no visible border', () => {
        expect(one(ROOT)).toHaveStyle({ borderColor: 'rgba(0, 0, 0, 0)' })
      })

      it('its background is the color at 10%', () => {
        expectStyle(ROOT, { backgroundColor: alpha('--badge-color', 10) })
      })

      it('its text is in the text tone', () => {
        expectStyle(ROOT, { color: 'var(--badge-color-text)' })
      })
    })

    describe('with variant unknown', () => {
      it.each(['ghost', undefined])('it looks like solid with %s', async (variant) => {
        const unknown = (await render(viewBadge({ variant }))).container
        const solid = (await render(viewBadge({ variant: 'solid' }))).container
        expect(unknown.innerHTML).toBe(solid.innerHTML)
      })
    })
  })

  describe('Prop color', () => {
    describe.each(themeColors)('with color %s', (color) => {
      it(`it uses the --${color} tokens`, async () => {
        await render(viewBadge({ color }))
        expectTokens(one(ROOT)!, 'badge', color)
      })
    })

    describe('with color custom token', () => {
      it('it uses --custom, --custom-foreground and --custom-text', async () => {
        await render(() => <div style={customTokens}>{viewBadge({ color: 'custom' })}</div>)
        expectTokens(one(ROOT)!, 'badge', 'custom')
      })
    })

    describe('with color unknown', () => {
      it.each([undefined, '', '#db2777', 'missing'])(
        'it looks like primary with %j',
        async (color) => {
          await render(viewBadge({ color }))
          expectFill(one(ROOT)!, 'badge', 'primary')
        },
      )
    })
  })

  describe('Prop size', () => {
    describe.each(sizes)('with size $size', ({ size, lines, boxes: [boxesFact, side] }) => {
      beforeEach(async () => {
        // Not the text size of the page: it is the one of md, even without setting it.
        await render(() => <div style="font-size: 10px">{viewBadge({ size })}</div>)
      })

      it.each(lines)('%s', (_, styles) => {
        expectStyle(ROOT, styles)
      })

      it(boxesFact, () => {
        expectStyle(LEADING, { width: side, height: side })
        expectStyle(TRAILING, { width: side, height: side })
      })
    })

    describe('with size unknown', () => {
      it.each(['xxl', undefined])('it looks like md with %s', async (size) => {
        const unknown = (await render(viewBadge({ size }))).container
        const md = (await render(viewBadge({ size: 'md' }))).container
        expect(unknown.innerHTML).toBe(md.innerHTML)
      })
    })
  })

  describe('Prop icon', () => {
    describe('with icon', () => {
      beforeEach(async () => {
        // Not md: an icon is already as big as its box there, even without filling it.
        await render(Badge, { props: { icon: 'heart', label: 'Badge', size: 'xl' } })
      })

      it('the leading box is a span before the label', () => {
        expect(one(LEADING)!.tagName).toBe('SPAN')
        expect(one(LEADING)!.nextElementSibling).toBe(one(LABEL))
      })

      it('the box does not shrink', () => {
        expect(one(LEADING)).toHaveStyle({ flexShrink: '0' })
      })

      it('our Icon is inside it, and receives heart', () => {
        expect(one(LEADING)).toContainElement(one(ICON) as HTMLElement)
        expect(received(ICON, Icon)).toMatchObject({ props: { name: 'heart' } })
      })

      it('the icon fills its box', () => {
        expectSameSize(ICON, LEADING)
      })
    })

    describe('with icon empty', () => {
      it.each(['', undefined])('there is no leading box with %j', async (icon) => {
        await render(Badge, { props: { icon: icon as IconName | undefined, label: 'Badge' } })
        expect(one(LEADING)).toBeNull()
      })
    })
  })

  describe('Prop trailingIcon', () => {
    describe('with trailingIcon', () => {
      beforeEach(async () => {
        await render(Badge, { props: { trailingIcon: 'chevronDown', label: 'Badge', size: 'xl' } })
      })

      it('the trailing box is a span after the label', () => {
        expect(one(TRAILING)!.tagName).toBe('SPAN')
        expect(one(TRAILING)!.previousElementSibling).toBe(one(LABEL))
      })

      it('the box does not shrink', () => {
        expect(one(TRAILING)).toHaveStyle({ flexShrink: '0' })
      })

      it('our Icon is inside it, and receives chevronDown', () => {
        expect(one(TRAILING)).toContainElement(one(TRAILING_ICON) as HTMLElement)
        expect(received(TRAILING_ICON, Icon)).toMatchObject({ props: { name: 'chevronDown' } })
      })

      it('the icon fills its box', () => {
        expectSameSize(TRAILING_ICON, TRAILING)
      })
    })

    describe('with trailingIcon empty', () => {
      it.each(['', undefined])('there is no trailing box with %j', async (trailingIcon) => {
        await render(Badge, {
          props: { trailingIcon: trailingIcon as IconName | undefined, label: 'Badge' },
        })
        expect(one(TRAILING)).toBeNull()
      })
    })
  })

  describe('Prop ui', () => {
    describe('with ui', () => {
      uiTest({
        name: 'badge',
        nodes: {
          root: [BadgeRoot],
          leading: [],
          icon: [Icon, ...iconAttrsExclude],
          label: [],
          trailing: [],
          trailingIcon: [Icon, ...iconAttrsExclude],
        },
        render: viewBadge,
      })
    })
  })

  describe('Attrs', () => {
    describe('with attrs', () => {
      attrsTest({ name: 'badge', render: viewBadge })
    })
  })

  describe('Slot default', () => {
    describe('with default slot', () => {
      it.each<BadgeProps>([{ label: 'Badge' }, { label: undefined }])(
        'the label shows the slot, without the text, with label $label',
        async (props) => {
          await render(() => <Badge {...props}>{{ default: () => <b>Slot</b> }}</Badge>)
          expect(one(LABEL)!.innerHTML).toBe('<b>Slot</b>')
        },
      )
    })

    describe('with default slot empty', () => {
      it('the label is hidden and leaves no space', async () => {
        await render(() => <Badge icon="heart">{{ default: () => null }}</Badge>)
        expect(one(LABEL)).toHaveStyle({ display: 'none' })
      })
    })
  })

  describe('Slot leading', () => {
    describe('with leading slot', () => {
      it.each<BadgeProps>([{ icon: 'heart' }, { icon: undefined }])(
        'the leading box shows the slot, without the icon, with icon $icon',
        async (props) => {
          await render(() => <Badge {...props}>{{ leading: () => <b>Slot</b> }}</Badge>)
          expect(one(LEADING)!.innerHTML).toBe('<b>Slot</b>')
        },
      )

      it('the slot is centered in the box', async () => {
        const half = 'width: 50%; height: 50%'
        await render(() => <Badge>{{ leading: () => <b style={half} /> }}</Badge>)
        expectCenteredRow(LEADING, [`${LEADING} > b`])
      })
    })

    describe('with leading slot empty', () => {
      it('the leading box is hidden and leaves no space', async () => {
        await render(() => <Badge label="Badge">{{ leading: () => null }}</Badge>)
        expect(one(LEADING)).toHaveStyle({ display: 'none' })
      })
    })
  })

  describe('Slot trailing', () => {
    describe('with trailing slot', () => {
      it.each<BadgeProps>([{ trailingIcon: 'chevronDown' }, { trailingIcon: undefined }])(
        'the trailing box shows the slot, without the icon, with trailingIcon $trailingIcon',
        async (props) => {
          await render(() => <Badge {...props}>{{ trailing: () => <b>Slot</b> }}</Badge>)
          expect(one(TRAILING)!.innerHTML).toBe('<b>Slot</b>')
        },
      )

      it('the slot is centered in the box', async () => {
        const half = 'width: 50%; height: 50%'
        await render(() => <Badge>{{ trailing: () => <b style={half} /> }}</Badge>)
        expectCenteredRow(TRAILING, [`${TRAILING} > b`])
      })
    })

    describe('with trailing slot empty', () => {
      it('the trailing box is hidden and leaves no space', async () => {
        await render(() => <Badge label="Badge">{{ trailing: () => null }}</Badge>)
        expect(one(TRAILING)).toHaveStyle({ display: 'none' })
      })
    })
  })
})
