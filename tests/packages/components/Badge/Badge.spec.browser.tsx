import { beforeEach, describe, expect, it } from 'vitest'
import { render } from 'vitest-browser-vue'
import { Badge, iconAttrsExclude, type BadgeProps, type IconName } from '@nono/ui'
import { expectFill } from '@test/shared/colors'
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

const expectSameLook = async (props: Record<string, unknown>, expected: BadgeProps) => {
  const actual = (await render(viewBadge(props))).container
  const reference = (await render(viewBadge({ ...expected }))).container
  expect(actual.innerHTML).toBe(reference.innerHTML)
}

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

      it('it is a span', () => {
        expect(one(ROOT)!.tagName).toBe('SPAN')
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
    describe('with variant unknown', () => {
      it.each(['ghost', undefined])('it looks like solid with %s', async (variant) => {
        await expectSameLook({ variant }, { variant: 'solid' })
      })
    })
  })

  describe('Prop color', () => {
    describe('with color unknown', () => {
      it.each([undefined, '', '#db2777'])('it looks like primary with %j', async (color) => {
        await expectSameLook({ color }, { color: 'primary' })
      })

      it('where the theme does not define --missing, its fill is primary', async () => {
        await render(Badge, { props: { color: 'missing' } })
        expectFill(one(ROOT)!, 'badge', 'primary')
      })
    })
  })

  describe('Prop size', () => {
    describe('with size unknown', () => {
      it.each(['xxl', undefined])('it looks like md with %s', async (size) => {
        await expectSameLook({ size }, { size: 'md' })
      })
    })
  })

  describe('Prop icon', () => {
    describe('with icon', () => {
      beforeEach(async () => {
        await render(Badge, { props: { icon: 'heart', label: 'Badge' } })
      })

      it('the heart icon shows before the label, in a span', async () => {
        expect(one(LEADING)!.tagName).toBe('SPAN')
        expect(one(LEADING)!.nextElementSibling).toBe(one(LABEL))
        expect(one(LEADING)).toContainElement(one(ICON) as HTMLElement)
        expect(one(ICON)!.innerHTML).toBe(await iconMarkup('heart'))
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

      it('the chevronDown icon shows after the label, in a span', async () => {
        expect(one(TRAILING)!.tagName).toBe('SPAN')
        expect(one(TRAILING)!.previousElementSibling).toBe(one(LABEL))
        expect(one(TRAILING)).toContainElement(one(TRAILING_ICON) as HTMLElement)
        expect(one(TRAILING_ICON)!.innerHTML).toBe(await iconMarkup('chevronDown'))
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
