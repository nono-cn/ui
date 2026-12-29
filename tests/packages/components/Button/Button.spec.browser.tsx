import { beforeEach, describe, expect, it, vi } from 'vitest'
import { render } from 'vitest-browser-vue'
import { userEvent } from 'vitest/browser'
import { Button as ButtonRoot } from '@ui-sdk/vue/button'
import {
  Button,
  ButtonGroup,
  iconAttrsExclude,
  themeColors,
  type ButtonProps,
  type ButtonSize,
  type IconName,
} from '@nono/ui'
import { customTokens, expectFill, expectTokens } from '@test/shared/colors'
import { one } from '@test/shared/dom'
import { buttonLook, iconMarkup, look } from '@test/shared/looks'
import { received } from '@test/shared/received'
import { forceStates, type ForcedState } from '@test/shared/states'
import {
  alpha,
  expectCenteredRow,
  expectFullWidth,
  expectSameSize,
  expectSquare,
  expectStyle,
  radius,
  spacing,
  text,
  weight,
} from '@test/shared/styles'
import { attrsTests, uiTests } from '@test/shared/ui'

const ROOT = '[data-ui="button-root"]'
const LEADING = '[data-ui="button-leading"]'
const ICON = '[data-ui="button-icon"]'
const LABEL = '[data-ui="button-label"]'
const TRAILING = '[data-ui="button-trailing"]'
const TRAILING_ICON = '[data-ui="button-trailing-icon"]'
const LOADING_ICON = '[data-ui="button-loading-icon"]'

const never = () => new Promise(() => {})

const viewButton = (props: Record<string, unknown> = {}) => (
  <Button label="Button" icon="heart" trailingIcon="chevronDown" {...props} />
)

const viewPendingButton = (props: Record<string, unknown> = {}) => (
  <Button label="Button" onClick={never} {...props} />
)

const press = () => userEvent.click(one(ROOT)!, { force: true })

const pressUntilPending = async () => {
  await press()
  await expect.poll(() => one(ROOT)!.hasAttribute('data-pending')).toBe(true)
}

const force = async (state: ForcedState) => {
  one(ROOT)!.setAttribute('data-force', state)
  await forceStates()
}

type Line = [fact: string, styles: Parameters<typeof expectStyle>[1]]

const sizes: {
  size: ButtonSize
  lines: Line[]
  tighterPadding: string
  boxes: [fact: string, side: string]
}[] = [
  {
    size: 'xs',
    lines: [
      ['it is the shortest', { height: spacing(7) }],
      ['it has extra small text', { fontSize: text('xs') }],
      ['it has the tightest gap', { gap: spacing(1) }],
      ['its side padding is the tightest', { paddingInline: spacing(2.5) }],
    ],
    tighterPadding: spacing(2),
    boxes: ['its icon boxes are the smallest', spacing(3)],
  },
  {
    size: 'sm',
    lines: [
      ['it is short', { height: spacing(8) }],
      ['it has small text', { fontSize: text('sm') }],
      ['it has a small gap', { gap: spacing(1.5) }],
      ['its side padding is small', { paddingInline: spacing(3) }],
    ],
    tighterPadding: spacing(2.5),
    boxes: ['its icon boxes are small', spacing(4)],
  },
  {
    size: 'md',
    lines: [
      ['it has a medium height', { height: spacing(9) }],
      ['it has base text', { fontSize: text('base') }],
      ['it has the base gap', { gap: spacing(2) }],
      ['its side padding is medium', { paddingInline: spacing(4) }],
    ],
    tighterPadding: spacing(3),
    boxes: ['its icon boxes are medium', spacing(5)],
  },
  {
    size: 'lg',
    lines: [
      ['it is tall', { height: spacing(10) }],
      ['it has large text', { fontSize: text('lg') }],
      ['it has the base gap', { gap: spacing(2) }],
      ['its side padding is large', { paddingInline: spacing(6) }],
    ],
    tighterPadding: spacing(4),
    boxes: ['its icon boxes are large', spacing(6)],
  },
  {
    size: 'xl',
    lines: [
      ['it is the tallest', { height: spacing(11) }],
      ['it has extra large text', { fontSize: text('xl') }],
      ['it has the base gap', { gap: spacing(2) }],
      ['its side padding is the widest', { paddingInline: spacing(7) }],
    ],
    tighterPadding: spacing(5),
    boxes: ['its icon boxes are the largest', spacing(7)],
  },
]

describe('Button', () => {
  describe('Ui', () => {
    uiTests({
      name: 'button',
      nodes: ['root', 'leading', 'icon', 'label', 'trailing', 'trailingIcon'],
      render: viewButton,
      kept: { icon: iconAttrsExclude, trailingIcon: iconAttrsExclude },
    })

    uiTests({
      name: 'button',
      nodes: ['loadingIcon'],
      render: viewPendingButton,
      kept: { loadingIcon: iconAttrsExclude },
      act: async (container) => {
        container.querySelector('button')!.click()
        await expect.poll(() => container.querySelector(LOADING_ICON)).not.toBeNull()
      },
    })
  })

  describe('Attrs', () => {
    attrsTests({ name: 'button', render: viewButton })
  })

  describe('Base', () => {
    describe('every button', () => {
      beforeEach(async () => {
        await render(viewButton())
      })

      it("its root is ui-sdk's Button", () => {
        expect(received(ROOT, ButtonRoot)).toBeDefined()
      })

      it('it has a pointer cursor', () => {
        expect(one(ROOT)).toHaveStyle({ cursor: 'pointer' })
      })

      it('its colors change smoothly', () => {
        expect(one(ROOT)).toHaveStyle({
          transitionProperty: 'color, background-color, border-color, box-shadow, opacity',
        })
      })

      it('its text is not selectable', () => {
        expect(one(ROOT)).toHaveStyle({ userSelect: 'none' })
      })

      it('it is as wide as its content', () => {
        expect(one(ROOT)).toHaveStyle({ display: 'inline-flex' })
      })

      it('it does not shrink', () => {
        expect(one(ROOT)).toHaveStyle({ flexShrink: '0' })
      })

      it('it has a border and rounded corners', () => {
        expect(one(ROOT)).toHaveStyle({ borderStyle: 'solid', borderWidth: '1px' })
        expectStyle(ROOT, { borderRadius: radius('md') })
      })

      it('its icons and label sit in a centered row', () => {
        ;(one(ROOT) as HTMLElement).style.width = '20rem'
        expectCenteredRow(ROOT, [LEADING, LABEL, TRAILING])
      })

      it('its text is medium weight', () => {
        expectStyle(ROOT, { fontWeight: weight('medium') })
      })

      it('its text stays on one line', () => {
        expect(one(ROOT)).toHaveStyle({ whiteSpace: 'nowrap' })
      })

      it('keyboard focus shows a border in the text tone', async () => {
        await force('focus')
        expectStyle(ROOT, { borderColor: 'var(--button-color-text)' })
      })

      it('keyboard focus shows a ring in the text tone, with no outline', async () => {
        await force('focus')
        expect(one(ROOT)).toHaveStyle({ outlineStyle: 'none' })
        expectStyle(ROOT, { boxShadow: `0 0 0 3px ${alpha('--button-color-text', 30)}` })
      })
    })
  })

  describe('Prop label', () => {
    describe('with label', () => {
      beforeEach(async () => {
        await render(Button, { props: { label: 'Button' } })
      })

      it('the label is a span that shows Button', () => {
        expect(one(LABEL)!.tagName).toBe('SPAN')
        expect(one(LABEL)).toHaveTextContent(/^Button$/)
      })
    })

    describe('with label empty', () => {
      it.each(['', undefined])('there is no label with %j', async (label) => {
        await render(Button, { props: { label } })
        expect(one(LABEL)).toBeNull()
      })
    })
  })

  describe('Prop variant', () => {
    describe('with variant solid', () => {
      beforeEach(async () => {
        await render(viewButton({ variant: 'solid' }))
      })

      it('it has no visible border', () => {
        expect(one(ROOT)).toHaveStyle({ borderColor: 'rgba(0, 0, 0, 0)' })
      })

      it('it is filled with the color', () => {
        expectStyle(ROOT, { backgroundColor: 'var(--button-color)' })
      })

      it("it has its text in the color's foreground", () => {
        expectStyle(ROOT, { color: 'var(--button-color-foreground)' })
      })

      it('its fill is at 90% on hover', async () => {
        await force('hover')
        expectStyle(ROOT, { backgroundColor: alpha('--button-color', 90) })
      })

      it('its fill is at 80% on press', async () => {
        await force('active')
        expectStyle(ROOT, { backgroundColor: alpha('--button-color', 80) })
      })
    })

    describe('with variant outline', () => {
      beforeEach(async () => {
        await render(viewButton({ variant: 'outline' }))
      })

      it('it has a border in the text tone at 40%', () => {
        expectStyle(ROOT, { borderColor: alpha('--button-color-text', 40) })
      })

      it('it has no background', () => {
        expect(one(ROOT)).toHaveStyle({ backgroundColor: 'rgba(0, 0, 0, 0)' })
      })

      it('it has its text in the text tone', () => {
        expectStyle(ROOT, { color: 'var(--button-color-text)' })
      })

      it('its background is the color at 10% on hover', async () => {
        await force('hover')
        expectStyle(ROOT, { backgroundColor: alpha('--button-color', 10) })
      })

      it('its background is the color at 20% on press', async () => {
        await force('active')
        expectStyle(ROOT, { backgroundColor: alpha('--button-color', 20) })
      })

      it('its border is at 60% on press', async () => {
        await force('active')
        expectStyle(ROOT, { borderColor: alpha('--button-color-text', 60) })
      })
    })

    describe('with variant plain', () => {
      beforeEach(async () => {
        await render(viewButton({ variant: 'plain' }))
      })

      it('it has no visible border', () => {
        expect(one(ROOT)).toHaveStyle({ borderColor: 'rgba(0, 0, 0, 0)' })
      })

      it('it has no background', () => {
        expect(one(ROOT)).toHaveStyle({ backgroundColor: 'rgba(0, 0, 0, 0)' })
      })

      it('it has its text in the text tone', () => {
        expectStyle(ROOT, { color: 'var(--button-color-text)' })
      })

      it('its background is the color at 10% on hover', async () => {
        await force('hover')
        expectStyle(ROOT, { backgroundColor: alpha('--button-color', 10) })
      })

      it('its background is the color at 20% on press', async () => {
        await force('active')
        expectStyle(ROOT, { backgroundColor: alpha('--button-color', 20) })
      })
    })

    describe('with variant subtle', () => {
      beforeEach(async () => {
        await render(viewButton({ variant: 'subtle' }))
      })

      it('it has a border in the text tone at 20%', () => {
        expectStyle(ROOT, { borderColor: alpha('--button-color-text', 20) })
      })

      it('its background is the color at 10%', () => {
        expectStyle(ROOT, { backgroundColor: alpha('--button-color', 10) })
      })

      it('it has its text in the text tone', () => {
        expectStyle(ROOT, { color: 'var(--button-color-text)' })
      })

      it('its background is the color at 15% on hover', async () => {
        await force('hover')
        expectStyle(ROOT, { backgroundColor: alpha('--button-color', 15) })
      })

      it('its background is the color at 25% on press', async () => {
        await force('active')
        expectStyle(ROOT, { backgroundColor: alpha('--button-color', 25) })
      })
    })

    describe('with variant soft', () => {
      beforeEach(async () => {
        await render(viewButton({ variant: 'soft' }))
      })

      it('it has no visible border', () => {
        expect(one(ROOT)).toHaveStyle({ borderColor: 'rgba(0, 0, 0, 0)' })
      })

      it('its background is the color at 10%', () => {
        expectStyle(ROOT, { backgroundColor: alpha('--button-color', 10) })
      })

      it('it has its text in the text tone', () => {
        expectStyle(ROOT, { color: 'var(--button-color-text)' })
      })

      it('its background is the color at 20% on hover', async () => {
        await force('hover')
        expectStyle(ROOT, { backgroundColor: alpha('--button-color', 20) })
      })

      it('its background is the color at 30% on press', async () => {
        await force('active')
        expectStyle(ROOT, { backgroundColor: alpha('--button-color', 30) })
      })
    })

    describe('with variant link', () => {
      beforeEach(async () => {
        await render(viewButton({ variant: 'link' }))
      })

      it('it has no visible border', () => {
        expect(one(ROOT)).toHaveStyle({ borderColor: 'rgba(0, 0, 0, 0)' })
      })

      it('it has no background', () => {
        expect(one(ROOT)).toHaveStyle({ backgroundColor: 'rgba(0, 0, 0, 0)' })
      })

      it('it has its text in the text tone', () => {
        expectStyle(ROOT, { color: 'var(--button-color-text)' })
      })

      it('its text is underlined', () => {
        expect(one(ROOT)).toHaveStyle({
          textDecorationLine: 'underline',
          textUnderlineOffset: '4px',
        })
      })

      it('it loses the underline on hover', async () => {
        await force('hover')
        expect(one(ROOT)).toHaveStyle({ textDecorationLine: 'none' })
      })
    })

    describe('with variant unknown', () => {
      it.each(['ghost', undefined])('it looks like solid with %s', async (variant) => {
        const unknown = (await render(viewButton({ variant }))).container
        const solid = (await render(viewButton({ variant: 'solid' }))).container
        expect(unknown.innerHTML).toBe(solid.innerHTML)
      })
    })
  })

  describe('Prop color', () => {
    describe.each(themeColors)('with color %s', (color) => {
      it(`it uses the --${color} tokens`, async () => {
        await render(viewButton({ color }))
        expectTokens(one(ROOT)!, 'button', color)
      })
    })

    describe('with color custom token', () => {
      it('it uses --custom, --custom-foreground and --custom-text', async () => {
        await render(() => <div style={customTokens}>{viewButton({ color: 'custom' })}</div>)
        expectTokens(one(ROOT)!, 'button', 'custom')
      })
    })

    describe('with color unknown', () => {
      it.each([undefined, '', '#db2777', 'missing'])(
        'it looks like primary with %j',
        async (color) => {
          await render(viewButton({ color }))
          expectFill(one(ROOT)!, 'button', 'primary')
        },
      )
    })
  })

  describe('Prop size', () => {
    describe.each(sizes)(
      'with size $size',
      ({ size, lines, tighterPadding, boxes: [boxesFact, side] }) => {
        it.each(lines)('%s', async (_, styles) => {
          await render(Button, { props: { label: 'Button', size } })
          expectStyle(ROOT, styles)
        })

        it.each<ButtonProps>([{ icon: 'heart' }, { trailingIcon: 'chevronDown' }])(
          'its side padding is tighter with a leading or trailing box, with %o',
          async (props) => {
            await render(Button, { props: { label: 'Button', size, ...props } })
            expectStyle(ROOT, { paddingInline: tighterPadding })
          },
        )

        it(boxesFact, async () => {
          await render(viewButton({ size }))
          expectStyle(LEADING, { width: side, height: side })
          expectStyle(TRAILING, { width: side, height: side })
        })
      },
    )

    describe('with size unknown', () => {
      it.each(['xxl', undefined])('it looks like md with %s', async (size) => {
        const unknown = (await render(viewButton({ size }))).container
        const md = (await render(viewButton({ size: 'md' }))).container
        expect(unknown.innerHTML).toBe(md.innerHTML)
      })
    })

    describe.each(sizes)('with size $size and square', ({ size }) => {
      it('it is as wide as it is tall', async () => {
        await render(Button, { props: { label: 'A', size, square: true } })
        expectSquare(ROOT)
      })
    })
  })

  describe('Prop icon', () => {
    describe('with icon', () => {
      beforeEach(async () => {
        // Not md: an icon is already as big as its box there, even without filling it.
        await render(Button, { props: { icon: 'heart', label: 'Button', size: 'xl' } })
      })

      it('the heart icon shows before the label, in a span', async () => {
        expect(one(LEADING)!.tagName).toBe('SPAN')
        expect(one(LEADING)!.nextElementSibling).toBe(one(LABEL))
        expect(one(LEADING)).toContainElement(one(ICON) as HTMLElement)
        expect(one(ICON)!.innerHTML).toBe(await iconMarkup('heart'))
      })

      it('the box does not shrink', () => {
        expect(one(LEADING)).toHaveStyle({ flexShrink: '0' })
      })

      it('the icon is centered in the box', () => {
        one(ICON)!.setAttribute('style', 'width: 50%; height: 50%')
        expectCenteredRow(LEADING, [ICON])
      })

      it('the icon fills the box', () => {
        expectSameSize(ICON, LEADING)
      })
    })

    describe('with icon empty', () => {
      it.each(['', undefined])('there is no leading box with %j', async (icon) => {
        await render(Button, { props: { icon: icon as IconName | undefined, label: 'Button' } })
        expect(one(LEADING)).toBeNull()
      })
    })
  })

  describe('Prop trailingIcon', () => {
    describe('with trailingIcon', () => {
      beforeEach(async () => {
        await render(Button, {
          props: { trailingIcon: 'chevronDown', label: 'Button', size: 'xl' },
        })
      })

      it('the chevron icon shows after the label, in a span', async () => {
        expect(one(TRAILING)!.tagName).toBe('SPAN')
        expect(one(TRAILING)!.previousElementSibling).toBe(one(LABEL))
        expect(one(TRAILING)).toContainElement(one(TRAILING_ICON) as HTMLElement)
        expect(one(TRAILING_ICON)!.innerHTML).toBe(await iconMarkup('chevronDown'))
      })

      it('the box does not shrink', () => {
        expect(one(TRAILING)).toHaveStyle({ flexShrink: '0' })
      })

      it('the icon is centered in the box', () => {
        one(TRAILING_ICON)!.setAttribute('style', 'width: 50%; height: 50%')
        expectCenteredRow(TRAILING, [TRAILING_ICON])
      })

      it('the icon fills the box', () => {
        expectSameSize(TRAILING_ICON, TRAILING)
      })
    })

    describe('with trailingIcon empty', () => {
      it.each(['', undefined])('there is no trailing box with %j', async (trailingIcon) => {
        await render(Button, {
          props: { trailingIcon: trailingIcon as IconName | undefined, label: 'Button' },
        })
        expect(one(TRAILING)).toBeNull()
      })
    })
  })

  describe('Prop block', () => {
    describe('with block', () => {
      it('it is full width', async () => {
        await render(Button, { props: { label: 'Button', block: true } })
        expectFullWidth(ROOT)
      })
    })
  })

  describe('Prop square', () => {
    describe.each<{ scenario: string; props: ButtonProps }>([
      { scenario: 'with square', props: { square: true, label: 'A' } },
      { scenario: 'an icon alone', props: { icon: 'heart' } },
      { scenario: 'a trailing icon alone', props: { trailingIcon: 'chevronDown' } },
    ])('$scenario', ({ props }) => {
      beforeEach(async () => {
        await render(Button, { props })
      })

      it('it has no padding', () => {
        expect(one(ROOT)).toHaveStyle({ padding: '0px' })
      })

      it('it is as wide as it is tall', () => {
        expectSquare(ROOT)
      })
    })

    describe.each<{ scenario: string; props: ButtonProps }>([
      { scenario: 'without square', props: { square: false, icon: 'heart' } },
      { scenario: 'an icon with a label', props: { icon: 'heart', label: 'Button' } },
    ])('$scenario', ({ props }) => {
      it('it keeps the side padding of its size', async () => {
        await render(Button, { props })
        expectStyle(ROOT, { paddingInline: spacing(3) })
      })
    })
  })

  describe('Prop disabled', () => {
    describe('with disabled', () => {
      beforeEach(async () => {
        await render(Button, { props: { label: 'Button', disabled: true } })
      })

      it("ui-sdk's Button receives it", () => {
        expect(received(ROOT, ButtonRoot)).toMatchObject({ props: { disabled: true } })
      })

      it('it has a not-allowed cursor', () => {
        expect(one(ROOT)).toHaveStyle({ cursor: 'not-allowed' })
      })

      it('it is faded', () => {
        expect(one(ROOT)).toHaveStyle({ opacity: '0.5' })
      })

      it.each<ForcedState>(['hover', 'active'])(
        'it keeps its colors under the pointer on %s',
        async (state) => {
          await force(state)
          expectStyle(ROOT, { backgroundColor: 'var(--button-color)' })
        },
      )
    })

    describe('with disabled and focusableWhenDisabled', () => {
      beforeEach(async () => {
        await render(Button, {
          props: { label: 'Button', disabled: true, focusableWhenDisabled: true },
        })
      })

      it("ui-sdk's Button receives both", () => {
        expect(received(ROOT, ButtonRoot)).toMatchObject({
          props: {
            disabled: true,
            focusableWhenDisabled: true,
          },
        })
      })

      it('it is faded', () => {
        expect(one(ROOT)).toHaveStyle({ opacity: '0.5' })
      })
    })
  })

  describe('Prop type', () => {
    describe('with type', () => {
      it("ui-sdk's Button receives it", async () => {
        await render(Button, { props: { label: 'Button', type: 'submit' } })
        expect(received(ROOT, ButtonRoot)).toMatchObject({ props: { type: 'submit' } })
      })
    })
  })

  describe('Prop onClick', () => {
    describe('with onClick', () => {
      it("ui-sdk's Button receives it", async () => {
        const onClick = vi.fn()
        await render(Button, { props: { label: 'Button', onClick } })
        expect(received(ROOT, ButtonRoot)?.props.onClick).toBe(onClick)
      })
    })

    describe('with onClick returning a promise', () => {
      beforeEach(async () => {
        await render(Button, { props: { label: 'Button', onClick: never, size: 'xl' } })
        await pressUntilPending()
      })

      it('it has a wait cursor', () => {
        expect(one(ROOT)).toHaveStyle({ cursor: 'wait' })
      })

      it('a leading box shows a spinner icon', async () => {
        expect(one(LEADING)).toContainElement(one(LOADING_ICON) as HTMLElement)
        expect(one(LOADING_ICON)!.innerHTML).toBe(await iconMarkup('spinner'))
      })

      it('the spinner spins', () => {
        expect(one(LOADING_ICON)).toHaveStyle({ animationName: 'spin' })
      })

      it('it is faded', () => {
        expect(one(ROOT)).toHaveStyle({ opacity: '0.5' })
      })

      it('the spinner fills the box', () => {
        expectSameSize(LOADING_ICON, LEADING)
      })

      it.each<ForcedState>(['hover', 'active'])(
        'it keeps its colors under the pointer on %s',
        async (state) => {
          await force(state)
          expectStyle(ROOT, { backgroundColor: 'var(--button-color)' })
        },
      )
    })

    describe('with onClick returning a promise and icon', () => {
      beforeEach(async () => {
        await render(Button, { props: { label: 'Button', icon: 'heart', onClick: never } })
        await pressUntilPending()
      })

      it('the spinner icon shows in the leading box, in place of the heart icon', () => {
        expect(one(LEADING)).toContainElement(one(LOADING_ICON) as HTMLElement)
        expect(one(ICON)).toBeNull()
      })
    })

    describe('with onClick returning a promise and leading slot', () => {
      beforeEach(async () => {
        await render(() => <Button onClick={never}>{{ leading: () => <b>Slot</b> }}</Button>)
        await pressUntilPending()
      })

      it('the spinner icon shows in the leading box, in place of the slot content', () => {
        expect(one(LEADING)).toContainElement(one(LOADING_ICON) as HTMLElement)
        expect(one(LEADING)!.querySelector('b')).toBeNull()
      })
    })

    describe('with pendingAnnouncement', () => {
      it("ui-sdk's Button receives it", async () => {
        await render(Button, { props: { label: 'Button', pendingAnnouncement: 'Saving' } })
        expect(received(ROOT, ButtonRoot)).toMatchObject({
          props: { pendingAnnouncement: 'Saving' },
        })
      })
    })

    describe('without pendingAnnouncement', () => {
      it("ui-sdk's Button receives an empty one", async () => {
        await render(Button, { props: { label: 'Button' } })
        expect(received(ROOT, ButtonRoot)).toMatchObject({ props: { pendingAnnouncement: '' } })
      })
    })
  })

  describe('Slot default', () => {
    describe('with default slot', () => {
      it.each<ButtonProps>([{ label: 'Button' }, { label: undefined }])(
        'the slot content shows in the label, in place of its text, with label $label',
        async (props) => {
          await render(() => <Button {...props}>{{ default: () => <b>Slot</b> }}</Button>)
          expect(one(LABEL)!.innerHTML).toBe('<b>Slot</b>')
        },
      )
    })
  })

  describe('Slot leading', () => {
    describe('with leading slot', () => {
      it.each<ButtonProps>([{ icon: 'heart' }, { icon: undefined }])(
        'the slot content shows in the leading box, in place of the icon, with icon $icon',
        async (props) => {
          await render(() => <Button {...props}>{{ leading: () => <b>Slot</b> }}</Button>)
          expect(one(LEADING)!.innerHTML).toBe('<b>Slot</b>')
        },
      )
    })
  })

  describe('Slot loading', () => {
    describe('with loading slot', () => {
      beforeEach(async () => {
        await render(() => (
          <Button label="Button" onClick={never}>
            {{ loading: () => <b>Slot</b> }}
          </Button>
        ))
        await pressUntilPending()
      })

      it('the slot content shows in the leading box, in place of the spinner icon', () => {
        expect(one(LEADING)!.innerHTML).toBe('<b>Slot</b>')
      })
    })
  })

  describe('Slot trailing', () => {
    describe('with trailing slot', () => {
      it.each<ButtonProps>([{ trailingIcon: 'chevronDown' }, { trailingIcon: undefined }])(
        'the slot content shows in the trailing box, in place of the trailing icon, with trailingIcon $trailingIcon',
        async (props) => {
          await render(() => <Button {...props}>{{ trailing: () => <b>Slot</b> }}</Button>)
          expect(one(TRAILING)!.innerHTML).toBe('<b>Slot</b>')
        },
      )
    })
  })

  describe('Context ButtonGroup', () => {
    describe('in buttonGroup with own size', () => {
      it("it is lg, the group's size", async () => {
        await render(() => (
          <ButtonGroup size="lg">
            <Button label="Copy" size="xs" />
          </ButtonGroup>
        ))
        const inGroup = look(one(ROOT)!)
        expect(inGroup).toEqual(await buttonLook({ label: 'Copy', size: 'lg' }))
      })
    })
  })
})
