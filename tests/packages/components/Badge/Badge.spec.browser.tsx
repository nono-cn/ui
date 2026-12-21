import { beforeEach, describe, expect, it } from 'vitest'
import { render } from 'vitest-browser-vue'
import { Badge, iconAttrsExclude, type BadgeProps, type BadgeSize, type IconName } from '@nono/ui'
import { expectFill, expectTokens } from '@test/shared/colors'
import { one } from '@test/shared/dom'
import { iconMarkup } from '@test/shared/looks'
import { attrsTests, uiTests } from '@test/shared/ui'

const ROOT = '[data-ui="badge-root"]'
const LEADING = '[data-ui="badge-leading"]'
const ICON = '[data-ui="badge-icon"]'
const LABEL = '[data-ui="badge-label"]'
const TRAILING = '[data-ui="badge-trailing"]'
const TRAILING_ICON = '[data-ui="badge-trailing-icon"]'

const viewBadge = (props: Record<string, unknown> = {}) => (
  <Badge label="Badge" icon="heart" trailingIcon="chevronDown" {...props} />
)

describe('Badge', () => {
  describe('Ui', () => {
    uiTests({
      name: 'badge',
      nodes: ['root', 'leading', 'icon', 'label', 'trailing', 'trailingIcon'],
      render: viewBadge,
      kept: { icon: iconAttrsExclude, trailingIcon: iconAttrsExclude },
    })
  })

  describe('Attrs', () => {
    attrsTests({ name: 'badge', render: viewBadge })
  })

  describe('Base', () => {
    describe('every badge', () => {
      beforeEach(async () => {
        await render(Badge)
      })

      it('it is a span as wide as its content that does not shrink, with a border and rounded corners', () => {
        expect(one(ROOT)!.tagName).toBe('SPAN')
        expect(one(ROOT)).toHaveClass(
          'inline-flex',
          'w-fit',
          'shrink-0',
          'overflow-hidden',
          'rounded-md',
          'border',
        )
      })

      it('its icons and label sit in a centered row', () => {
        expect(one(ROOT)).toHaveClass('items-center', 'justify-center')
      })

      it('its text is medium weight and on one line', () => {
        expect(one(ROOT)).toHaveClass('font-medium', 'whitespace-nowrap')
      })
    })
  })

  describe('Prop label', () => {
    describe('with label', () => {
      beforeEach(async () => {
        await render(Badge, { props: { label: 'Badge' } })
      })

      it('the label is a span that shows Badge', () => {
        expect(one(LABEL)!.tagName).toBe('SPAN')
        expect(one(LABEL)).toHaveTextContent('Badge')
      })
    })

    describe('with label empty', () => {
      it.each(['', undefined])('there is no label with %s', async (label) => {
        await render(Badge, { props: { label } })
        expect(one(LABEL)).toBeNull()
      })
    })
  })

  describe('Prop variant', () => {
    describe('with variant solid', () => {
      beforeEach(async () => {
        await render(Badge, { props: { variant: 'solid' } })
      })

      it('it has no visible border', () => {
        expect(one(ROOT)).toHaveClass('border-transparent')
      })

      it("it is filled with the color, with its text in the color's foreground", () => {
        expect(one(ROOT)).toHaveClass('bg-(--badge-color)', 'text-(--badge-color-foreground)')
      })
    })

    describe('with variant outline', () => {
      beforeEach(async () => {
        await render(Badge, { props: { variant: 'outline' } })
      })

      it('it has a border in the text tone at 40%', () => {
        expect(one(ROOT)).toHaveClass('border-(--badge-color-text)/40')
      })

      it('it has no background, with its text in the text tone', () => {
        expect(one(ROOT)).toHaveClass('bg-transparent', 'text-(--badge-color-text)')
      })
    })

    describe('with variant plain', () => {
      beforeEach(async () => {
        await render(Badge, { props: { variant: 'plain' } })
      })

      it('it has no visible border', () => {
        expect(one(ROOT)).toHaveClass('border-transparent')
      })

      it('it has no background, with its text in the text tone', () => {
        expect(one(ROOT)).toHaveClass('bg-transparent', 'text-(--badge-color-text)')
      })
    })

    describe('with variant subtle', () => {
      beforeEach(async () => {
        await render(Badge, { props: { variant: 'subtle' } })
      })

      it('it has a border in the text tone at 20%', () => {
        expect(one(ROOT)).toHaveClass('border-(--badge-color-text)/20')
      })

      it('its background is the color at 10%, with its text in the text tone', () => {
        expect(one(ROOT)).toHaveClass('bg-(--badge-color)/10', 'text-(--badge-color-text)')
      })
    })

    describe('with variant soft', () => {
      beforeEach(async () => {
        await render(Badge, { props: { variant: 'soft' } })
      })

      it('it has no visible border', () => {
        expect(one(ROOT)).toHaveClass('border-transparent')
      })

      it('its background is the color at 10%, with its text in the text tone', () => {
        expect(one(ROOT)).toHaveClass('bg-(--badge-color)/10', 'text-(--badge-color-text)')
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
    describe.each(['primary', 'neutral', 'info', 'success', 'warning', 'error'])(
      'with color %s',
      (color) => {
        it(`it uses the --${color} tokens`, async () => {
          await render(Badge, { props: { color } })
          expectTokens(one(ROOT)!, 'badge', color)
        })
      },
    )

    describe('with color custom token', () => {
      it('it uses --custom, --custom-foreground and --custom-text', async () => {
        await render(() => (
          <div style="--custom: rgb(1, 2, 3); --custom-foreground: rgb(4, 5, 6); --custom-text: rgb(7, 8, 9)">
            <Badge color="custom" />
          </div>
        ))
        expectTokens(one(ROOT)!, 'badge', 'custom')
      })

      it('where the theme does not define --custom, it is primary', async () => {
        await render(Badge, { props: { color: 'custom' } })
        expectFill(one(ROOT)!, 'badge', 'primary')
      })
    })

    describe('with color not a token', () => {
      it.each(['#db2777', undefined])('it is primary with %s', async (color) => {
        await render(Badge, { props: { color } })
        expectTokens(one(ROOT)!, 'badge', 'primary')
      })
    })
  })

  describe('Prop size', () => {
    describe.each<{ size: BadgeSize; looks: string; root: string[]; box: string }>([
      {
        size: 'xs',
        looks: 'extra small text, the tightest padding and gap',
        root: ['gap-0.5', 'px-0.5', 'text-xs'],
        box: 'size-3',
      },
      {
        size: 'sm',
        looks: 'small text, the tightest padding and gap',
        root: ['gap-0.5', 'px-0.5', 'text-sm'],
        box: 'size-4',
      },
      {
        size: 'md',
        looks: 'base text, a small padding and gap',
        root: ['gap-1', 'px-1', 'text-base'],
        box: 'size-5',
      },
      {
        size: 'lg',
        looks: 'large text, more padding and gap',
        root: ['gap-1.5', 'px-2', 'text-lg'],
        box: 'size-6',
      },
      {
        size: 'xl',
        looks: 'extra large text, the widest padding and gap',
        root: ['gap-2', 'px-2.5', 'text-xl'],
        box: 'size-7',
      },
    ])('with size $size', ({ size, looks, root, box }) => {
      beforeEach(async () => {
        await render(viewBadge({ size }))
      })

      it(`it has ${looks}`, () => {
        expect(one(ROOT)).toHaveClass(...root)
      })

      it(`its icon boxes are \`${box}\``, () => {
        expect(one(LEADING)).toHaveClass(box)
        expect(one(TRAILING)).toHaveClass(box)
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
        await render(Badge, { props: { icon: 'heart', label: 'Badge' } })
      })

      it('the heart icon shows before the label, in a span, a centered box that does not shrink, filling it', async () => {
        expect(one(LEADING)!.tagName).toBe('SPAN')
        expect(one(LEADING)!.nextElementSibling).toBe(one(LABEL))
        expect(one(LEADING)).toHaveClass(
          'inline-flex',
          'shrink-0',
          'items-center',
          'justify-center',
        )
        expect(one(LEADING)).toContainElement(one(ICON) as HTMLElement)
        expect(one(ICON)!.innerHTML).toBe(await iconMarkup('heart'))
        expect(one(ICON)).toHaveClass('size-full')
      })
    })

    describe('with icon empty', () => {
      it.each(['', undefined])('there is no leading box with %s', async (icon) => {
        await render(Badge, { props: { icon: icon as IconName | undefined } })
        expect(one(LEADING)).toBeNull()
      })
    })
  })

  describe('Prop trailingIcon', () => {
    describe('with trailingIcon', () => {
      beforeEach(async () => {
        await render(Badge, { props: { trailingIcon: 'chevronDown', label: 'Badge' } })
      })

      it('the chevronDown icon shows after the label, in a span, a centered box that does not shrink, filling it', async () => {
        expect(one(TRAILING)!.tagName).toBe('SPAN')
        expect(one(TRAILING)!.previousElementSibling).toBe(one(LABEL))
        expect(one(TRAILING)).toHaveClass(
          'inline-flex',
          'shrink-0',
          'items-center',
          'justify-center',
        )
        expect(one(TRAILING)).toContainElement(one(TRAILING_ICON) as HTMLElement)
        expect(one(TRAILING_ICON)!.innerHTML).toBe(await iconMarkup('chevronDown'))
        expect(one(TRAILING_ICON)).toHaveClass('size-full')
      })
    })

    describe('with trailingIcon empty', () => {
      it.each(['', undefined])('there is no trailing box with %s', async (trailingIcon) => {
        await render(Badge, { props: { trailingIcon: trailingIcon as IconName | undefined } })
        expect(one(TRAILING)).toBeNull()
      })
    })
  })

  describe('Slot default', () => {
    describe('with default slot', () => {
      it.each<BadgeProps>([{ label: 'Badge' }, { label: undefined }])(
        'the slot content shows in the label, in place of its text, with label $label',
        async (props) => {
          await render(() => <Badge {...props}>{{ default: () => <b>Slot</b> }}</Badge>)
          expect(one(LABEL)!.querySelector('b')).toHaveTextContent('Slot')
          expect(one(LABEL)).toHaveTextContent(/^Slot$/)
        },
      )
    })
  })

  describe('Slot leading', () => {
    describe('with leading slot', () => {
      it.each<BadgeProps>([{ icon: 'heart' }, { icon: undefined }])(
        'the slot content shows in the leading box, in place of the icon, with icon $icon',
        async (props) => {
          await render(() => <Badge {...props}>{{ leading: () => <b>Slot</b> }}</Badge>)
          expect(one(LEADING)!.querySelector('b')).toHaveTextContent('Slot')
          expect(one(ICON)).toBeNull()
        },
      )
    })
  })

  describe('Slot trailing', () => {
    describe('with trailing slot', () => {
      it.each<BadgeProps>([{ trailingIcon: 'chevronDown' }, { trailingIcon: undefined }])(
        'the slot content shows in the trailing box, in place of the trailing icon, with trailingIcon $trailingIcon',
        async (props) => {
          await render(() => <Badge {...props}>{{ trailing: () => <b>Slot</b> }}</Badge>)
          expect(one(TRAILING)!.querySelector('b')).toHaveTextContent('Slot')
          expect(one(TRAILING_ICON)).toBeNull()
        },
      )
    })
  })
})
