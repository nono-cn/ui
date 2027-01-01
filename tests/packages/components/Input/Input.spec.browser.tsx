import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { render } from 'vitest-browser-vue'
import { userEvent } from 'vitest/browser'
import { defineComponent } from 'vue'
import { InputClear, InputGroup, Input as InputRoot } from '@ui-sdk/vue/input'
import {
  Field,
  Icon,
  iconAttrsExclude,
  Input,
  inputUiExclude,
  provideLocale,
  themeColors,
  type IconName,
  type InputProps,
  type InputSize,
} from '@nono/ui'
import { customTokens, expectFill, expectTokens } from '@test/shared/colors'
import { one } from '@test/shared/dom'
import { look } from '@test/shared/looks'
import { reactivityTests } from '@test/shared/reactivity'
import { received } from '@test/shared/received'
import { forceStates, type ForcedState } from '@test/shared/states'
import {
  alpha,
  boxOf,
  color,
  expectCenteredRow,
  expectFullWidth,
  expectSquare,
  expectStyle,
  radius,
  spacing,
  text,
} from '@test/shared/styles'
import { attrsTests, uiTests } from '@test/shared/ui'

const ROOT = '[data-ui="input-root"]'
const INPUT = '[data-ui="input-input"]'
const LEADING = '[data-ui="input-leading"]'
const ICON = '[data-ui="input-icon"]'
const TRAILING = '[data-ui="input-trailing"]'
const TRAILING_ICON = '[data-ui="input-trailing-icon"]'
const CLEAR = '[data-ui="input-clear"]'
const CLEAR_ICON = '[data-ui="input-clear-icon"]'
const SLOT = '[data-testid="slot"]'
const FIELD = '[data-ui="field-root"]'

const defaultValue = 'Design systems'

const viewInput = (props: Record<string, unknown> = {}) => (
  <Input
    defaultValue={defaultValue}
    icon="search"
    trailingIcon="chevronDown"
    clearable
    {...props}
  />
)

const viewIcons = (props: Record<string, unknown> = {}) => (
  <Input icon="search" trailingIcon="chevronDown" {...props} />
)

const slot = () => <b data-testid="slot">Slot</b>

const clearShows = async () => {
  await expect.poll(() => one(CLEAR)).not.toBeNull()
}

const marked = async () => {
  await expect.poll(() => one(INPUT)!.getAttribute('aria-invalid')).toBe('true')
}

const settled = () => new Promise((resolve) => setTimeout(resolve, 100))

const filled = async () => {
  await expect.poll(() => one(ROOT)!.hasAttribute('data-filled')).toBe(true)
  await settled()
}

const rootLook = (container: Element) => look(container.querySelector(ROOT)!)

const force = async (selector: string, state: ForcedState) => {
  one(selector)!.setAttribute('data-force', state)
  await forceStates()
}

type Line = [fact: string, styles: Parameters<typeof expectStyle>[1]]

const sizes: {
  size: InputSize
  lines: Line[]
  icons: [fact: string, side: string]
  reach: string
}[] = [
  {
    size: 'xs',
    lines: [
      ['it is the shortest', { height: spacing(7) }],
      ['its side padding is the tightest', { paddingInline: spacing(2) }],
      ['it has extra small text', { fontSize: text('xs') }],
    ],
    icons: ['its icons and the x of its clear button are the smallest', spacing(3)],
    reach: spacing(-1),
  },
  {
    size: 'sm',
    lines: [
      ['it is short', { height: spacing(8) }],
      ['its side padding is small', { paddingInline: spacing(2.5) }],
      ['it has small text', { fontSize: text('sm') }],
    ],
    icons: ['its icons and the x of its clear button are small', spacing(3.5)],
    reach: spacing(-1.5),
  },
  {
    size: 'md',
    lines: [
      ['it has a medium height', { height: spacing(9) }],
      ['its side padding is medium', { paddingInline: spacing(3) }],
      ['it has base text', { fontSize: text('base') }],
    ],
    icons: ['its icons and the x of its clear button are medium', spacing(4)],
    reach: spacing(-2),
  },
  {
    size: 'lg',
    lines: [
      ['it is tall', { height: spacing(10) }],
      ['its side padding is large', { paddingInline: spacing(3.5) }],
      ['it has large text', { fontSize: text('lg') }],
    ],
    icons: ['its icons and the x of its clear button are large', spacing(4.5)],
    reach: spacing(-2.5),
  },
  {
    size: 'xl',
    lines: [
      ['it is the tallest', { height: spacing(11) }],
      ['its side padding is the widest', { paddingInline: spacing(4) }],
      ['it has extra large text', { fontSize: text('xl') }],
    ],
    icons: ['its icons and the x of its clear button are the largest', spacing(5)],
    reach: spacing(-3),
  },
]

describe('Input', () => {
  describe('Ui', () => {
    uiTests({
      name: 'input',
      nodes: ['root', 'input', 'leading', 'icon', 'trailing', 'trailingIcon', 'clear', 'clearIcon'],
      render: viewInput,
      kept: {
        ...inputUiExclude,
        icon: [...inputUiExclude.icon, ...iconAttrsExclude],
        trailingIcon: [...inputUiExclude.trailingIcon, ...iconAttrsExclude],
        clearIcon: [...inputUiExclude.clearIcon, ...iconAttrsExclude],
      },
      act: async (container) => {
        await expect.poll(() => container.querySelector(CLEAR)).not.toBeNull()
      },
    })
  })

  describe('Attrs', () => {
    attrsTests({ name: 'input', node: 'input', render: viewInput })
  })

  describe('Reactivity', () => {
    reactivityTests({ render: viewIcons, changes: { size: ['xs', 'xl'] } })
  })

  describe('Base', () => {
    describe('every input', () => {
      beforeEach(async () => {
        await render(viewIcons({ placeholder: 'Email' }))
      })

      it("its root is ui-sdk's InputGroup", () => {
        expect(received(ROOT, InputGroup)).toBeDefined()
      })

      it("the field inside is ui-sdk's Input", () => {
        expect(received(INPUT, InputRoot)).toBeDefined()
        expect(one(ROOT)).toContainElement(one(INPUT) as HTMLElement)
      })

      it('it is a full-width row', () => {
        expect(one(ROOT)).toHaveStyle({ display: 'inline-flex' })
        expectFullWidth(ROOT)
      })

      it('it has a border and rounded corners', () => {
        expect(one(ROOT)).toHaveStyle({ borderStyle: 'solid', borderWidth: '1px' })
        expectStyle(ROOT, { borderRadius: radius('md') })
      })

      it('its text is in the text color', () => {
        expectStyle(ROOT, { color: color('foreground') })
      })

      it('its colors change smoothly', () => {
        expect(one(ROOT)).toHaveStyle({
          transitionProperty: 'color, background-color, border-color, box-shadow',
        })
      })

      it('the field fills the space its icons leave', () => {
        expect(one(INPUT)).toHaveStyle({ flex: '1 1 0%', minWidth: '0px' })
        expectStyle(INPUT, { height: '100%' })
      })

      it('the field has no background of its own', () => {
        expect(one(INPUT)).toHaveStyle({ backgroundColor: 'rgba(0, 0, 0, 0)' })
      })

      it('the field has no outline of its own on focus', async () => {
        await force(INPUT, 'focus')
        expect(one(INPUT)).toHaveStyle({ outlineStyle: 'none' })
      })

      it('its placeholder is muted', () => {
        expectStyle(`${INPUT}::placeholder`, { color: color('muted-foreground') })
      })

      it('keyboard focus in the field shows a border in the text tone', async () => {
        await force(INPUT, 'focus')
        expectStyle(ROOT, { borderColor: 'var(--input-color-text)' })
      })

      it('keyboard focus in the field shows a ring in the text tone at 30%', async () => {
        await force(INPUT, 'focus')
        expectStyle(ROOT, { boxShadow: `0 0 0 3px ${alpha('--input-color-text', 30)}` })
      })
    })
  })

  describe('Prop modelValue', () => {
    describe('with modelValue', () => {
      it("ui-sdk's Input receives it", async () => {
        await render(Input, { props: { modelValue: 'Design systems' } })
        expect(received(INPUT, InputRoot)).toMatchObject({
          props: { modelValue: 'Design systems' },
        })
      })
    })

    describe('typing updates the model', () => {
      const onUpdate = vi.fn()

      beforeEach(async () => {
        onUpdate.mockClear()
        await render(Input, { props: { 'onUpdate:modelValue': onUpdate } })
        await userEvent.type(one(INPUT)!, 'a')
      })

      it('it emits update:modelValue with a', () => {
        expect(onUpdate.mock.calls).toEqual([['a']])
      })
    })
  })

  describe('Prop defaultValue', () => {
    describe('with defaultValue', () => {
      it("ui-sdk's Input receives it", async () => {
        await render(Input, { props: { defaultValue } })
        expect(received(INPUT, InputRoot)).toMatchObject({ props: { defaultValue } })
      })
    })
  })

  describe('Prop variant', () => {
    describe('with variant outline', () => {
      beforeEach(async () => {
        await render(viewInput({ variant: 'outline' }))
      })

      afterEach(() => {
        document.documentElement.removeAttribute('data-color-scheme')
      })

      it('it has a border in the input border color', () => {
        expectStyle(ROOT, { borderColor: color('input') })
      })

      it('it has no background in light mode', () => {
        document.documentElement.setAttribute('data-color-scheme', 'light')
        expect(one(ROOT)).toHaveStyle({ backgroundColor: 'rgba(0, 0, 0, 0)' })
      })

      it('its background is the input border color at 30% in dark mode', () => {
        document.documentElement.setAttribute('data-color-scheme', 'dark')
        expectStyle(ROOT, { backgroundColor: alpha('--input', 30) })
      })
    })

    describe('with variant soft', () => {
      beforeEach(async () => {
        await render(viewInput({ variant: 'soft' }))
      })

      it('it has no visible border', () => {
        expect(one(ROOT)).toHaveStyle({ borderColor: 'rgba(0, 0, 0, 0)' })
      })

      it('its background is muted at 50%', () => {
        expectStyle(ROOT, { backgroundColor: alpha('--muted', 50) })
      })

      it('its background is fully muted on keyboard focus in the field', async () => {
        await force(INPUT, 'focus')
        expectStyle(ROOT, { backgroundColor: color('muted') })
      })
    })

    describe('with variant subtle', () => {
      beforeEach(async () => {
        await render(viewInput({ variant: 'subtle' }))
      })

      it('it has a border in the input border color', () => {
        expectStyle(ROOT, { borderColor: color('input') })
      })

      it('its background is muted', () => {
        expectStyle(ROOT, { backgroundColor: color('muted') })
      })
    })

    describe('with variant plain', () => {
      beforeEach(async () => {
        await render(viewInput({ variant: 'plain' }))
      })

      it('it has no visible border', () => {
        expect(one(ROOT)).toHaveStyle({ borderColor: 'rgba(0, 0, 0, 0)' })
      })

      it('it has no background', () => {
        expect(one(ROOT)).toHaveStyle({ backgroundColor: 'rgba(0, 0, 0, 0)' })
      })
    })

    describe('with variant unknown', () => {
      it.each(['ghost', undefined])('it looks like outline with %s', async (variant) => {
        const unknown = (await render(viewIcons({ variant }))).container
        const outline = (await render(viewIcons({ variant: 'outline' }))).container
        expect(unknown.innerHTML).toBe(outline.innerHTML)
      })
    })
  })

  describe('Prop color', () => {
    describe.each(themeColors)('with color %s', (color) => {
      it(`it uses the --${color} tokens`, async () => {
        await render(Input, { props: { color } })
        expectTokens(one(ROOT)!, 'input', color)
      })
    })

    describe('with color custom token', () => {
      it('it uses --custom, --custom-foreground and --custom-text', async () => {
        await render(() => <div style={customTokens}>{viewInput({ color: 'custom' })}</div>)
        expectTokens(one(ROOT)!, 'input', 'custom')
      })
    })

    describe('with color unknown', () => {
      it.each([undefined, '', '#db2777', 'missing'])(
        'it looks like primary with %j',
        async (color) => {
          await render(Input, { props: { color } })
          expectFill(one(ROOT)!, 'input', 'primary')
        },
      )
    })
  })

  describe('Prop size', () => {
    describe.each(sizes)('with size $size', ({ size, lines, icons: [iconsFact, side], reach }) => {
      it.each(lines)('%s', async (_, styles) => {
        await render(Input, { props: { size } })
        expectStyle(ROOT, styles)
      })

      it(iconsFact, async () => {
        await render(viewInput({ size }))
        await clearShows()
        for (const icon of [ICON, TRAILING_ICON, CLEAR_ICON]) {
          expectStyle(icon, { width: side, height: side })
        }
      })

      it('its clear button, when nothing follows it, reaches into the side padding', async () => {
        await render(Input, { props: { size, defaultValue, clearable: true } })
        await clearShows()
        expectStyle(CLEAR, { marginInlineEnd: reach })
      })
    })

    describe('with size unknown', () => {
      it.each(['xxl', undefined])('it looks like md with %s', async (size) => {
        const unknown = (await render(viewIcons({ size }))).container
        const md = (await render(viewIcons({ size: 'md' }))).container
        expect(unknown.innerHTML).toBe(md.innerHTML)
      })
    })
  })

  describe('Prop icon', () => {
    describe('with icon', () => {
      beforeEach(async () => {
        await render(Input, { props: { icon: 'search' } })
      })

      it('the search icon shows before the field, in a span', () => {
        expect(one(LEADING)!.tagName).toBe('SPAN')
        expect(one(LEADING)!.nextElementSibling).toBe(one(INPUT))
        expect(one(LEADING)).toContainElement(one(ICON) as HTMLElement)
        expect(received(ICON, Icon)).toMatchObject({ props: { name: 'search' } })
      })

      it('the box does not shrink', () => {
        expect(one(LEADING)).toHaveStyle({ flexShrink: '0' })
      })

      it('the box is as tall as the input, with a little padding above and below', () => {
        expect(one(LEADING)).toHaveStyle({ alignSelf: 'stretch' })
        expectStyle(LEADING, { paddingBlock: spacing(1) })
      })

      it('the icon is centered vertically in the box', () => {
        expect(one(LEADING)).toHaveStyle({ display: 'flex', alignItems: 'center' })
      })

      it('the box is a little apart from the text', () => {
        expectStyle(LEADING, { paddingInlineEnd: spacing(2) })
      })

      it('the icon is muted', () => {
        expectStyle(ICON, { color: color('muted-foreground') })
      })
    })

    describe('with icon empty', () => {
      it.each(['', undefined])('there is no leading box with %j', async (icon) => {
        await render(Input, { props: { icon: icon as IconName | undefined } })
        expect(one(ROOT)).not.toBeNull()
        expect(one(LEADING)).toBeNull()
      })
    })
  })

  describe('Prop trailingIcon', () => {
    describe('with trailingIcon', () => {
      beforeEach(async () => {
        await render(Input, { props: { trailingIcon: 'chevronDown' } })
      })

      it('the chevronDown icon shows after the field, in a span', () => {
        expect(one(TRAILING)!.tagName).toBe('SPAN')
        expect(one(TRAILING)!.previousElementSibling).toBe(one(INPUT))
        expect(one(TRAILING)).toContainElement(one(TRAILING_ICON) as HTMLElement)
        expect(received(TRAILING_ICON, Icon)).toMatchObject({ props: { name: 'chevronDown' } })
      })

      it('the box does not shrink', () => {
        expect(one(TRAILING)).toHaveStyle({ flexShrink: '0' })
      })

      it('the box is as tall as the input, with a little padding above and below', () => {
        expect(one(TRAILING)).toHaveStyle({ alignSelf: 'stretch' })
        expectStyle(TRAILING, { paddingBlock: spacing(1) })
      })

      it('the icon is centered vertically in the box', () => {
        expect(one(TRAILING)).toHaveStyle({ display: 'flex', alignItems: 'center' })
      })

      it('the box is a little apart from the text', () => {
        expectStyle(TRAILING, { paddingInlineStart: spacing(2) })
      })

      it('the icon is muted', () => {
        expectStyle(TRAILING_ICON, { color: color('muted-foreground') })
      })
    })

    describe('with trailingIcon empty', () => {
      it.each(['', undefined])('there is no trailing box with %j', async (trailingIcon) => {
        await render(Input, { props: { trailingIcon: trailingIcon as IconName | undefined } })
        expect(one(ROOT)).not.toBeNull()
        expect(one(TRAILING)).toBeNull()
      })
    })
  })

  describe('Prop clearable', () => {
    describe('with clearable', () => {
      beforeEach(async () => {
        const LocalizedInput = defineComponent(() => {
          provideLocale('en', { messages: { clear: 'clear-message' } })
          return () => <Input defaultValue={defaultValue} clearable />
        })
        await render(LocalizedInput)
        await clearShows()
      })

      it("the clear button is ui-sdk's InputClear, in the trailing box", () => {
        expect(received(CLEAR, InputClear)).toBeDefined()
        expect([...one(TRAILING)!.children]).toEqual([one(CLEAR)])
      })

      it('it shows the x icon', () => {
        expect(one(CLEAR)).toContainElement(one(CLEAR_ICON) as HTMLElement)
        expect(received(CLEAR_ICON, Icon)).toMatchObject({ props: { name: 'x' } })
      })

      it("it is named with the locale's clear text", () => {
        expect(one(CLEAR)).toHaveAttribute('aria-label', 'clear-message')
      })

      it('it has a pointer cursor', () => {
        expect(one(CLEAR)).toHaveStyle({ cursor: 'pointer' })
      })

      it('it is a square as tall as its box allows, that does not shrink', () => {
        expectSquare(CLEAR)
        expectStyle(CLEAR, { height: '100%' })
        expect(one(CLEAR)).toHaveStyle({ flexShrink: '0' })
      })

      it('it has slightly rounded corners', () => {
        expectStyle(CLEAR, { borderRadius: radius('sm') })
      })

      it('the x is centered in it', () => {
        expectCenteredRow(CLEAR, [CLEAR_ICON])
      })

      it('the x is muted', () => {
        expectStyle(CLEAR_ICON, { color: color('muted-foreground') })
      })

      it('the x is in the text color on hover', async () => {
        await force(CLEAR, 'hover')
        expectStyle(CLEAR_ICON, { color: color('foreground') })
      })

      it('its colors change smoothly', () => {
        expect(one(CLEAR)).toHaveStyle({ transitionProperty: 'color, box-shadow' })
      })

      it('keyboard focus on it shows a ring in the text tone at 30%, with no outline', async () => {
        await force(CLEAR, 'focus')
        expect(one(CLEAR)).toHaveStyle({ outlineStyle: 'none' })
        expectStyle(CLEAR, { boxShadow: `0 0 0 3px ${alpha('--input-color-text', 30)}` })
      })
    })

    describe('without clearable', () => {
      it.each([false, undefined])(
        'there is no clear button and no trailing box with %s',
        async (clearable) => {
          await render(Input, { props: { defaultValue, clearable } })
          await filled()
          expect(one(CLEAR)).toBeNull()
          expect(one(TRAILING)).toBeNull()
        },
      )
    })

    describe('with clearable and no text', () => {
      it('there is no trailing box', async () => {
        await render(Input, { props: { clearable: true } })
        await settled()
        expect(one(ROOT)).not.toBeNull()
        expect(one(TRAILING)).toBeNull()
      })
    })

    describe('with clearable and trailingIcon', () => {
      beforeEach(async () => {
        await render(Input, {
          props: { defaultValue, clearable: true, trailingIcon: 'chevronDown' },
        })
        await clearShows()
      })

      it('the clear button shows before the chevronDown icon, in the same box', () => {
        expect(one(TRAILING_ICON)).not.toBeNull()
        expect([...one(TRAILING)!.children]).toEqual([one(CLEAR), one(TRAILING_ICON)])
      })

      it('they are a little apart', () => {
        expectStyle(TRAILING, { gap: spacing(1.5) })
      })

      it('the clear button does not reach into the side padding', () => {
        expect(one(CLEAR)).toHaveStyle({ marginInlineEnd: '0px' })
      })
    })

    describe('with clearable, trailingIcon and no text', () => {
      it('the trailing box shows only the chevronDown icon', async () => {
        await render(Input, { props: { clearable: true, trailingIcon: 'chevronDown' } })
        await settled()
        expect(one(TRAILING_ICON)).not.toBeNull()
        expect([...one(TRAILING)!.children]).toEqual([one(TRAILING_ICON)])
      })
    })

    describe('with clearable and disabled', () => {
      it('there is no trailing box', async () => {
        await render(Input, { props: { defaultValue, clearable: true, disabled: true } })
        await filled()
        expect(one(TRAILING)).toBeNull()
      })
    })

    describe('with clearable and readOnly', () => {
      it('there is no trailing box', async () => {
        await render(Input, { props: { defaultValue, clearable: true, readOnly: true } })
        await filled()
        expect(one(TRAILING)).toBeNull()
      })
    })
  })

  describe('Prop highlight', () => {
    describe('with highlight', () => {
      it('its border is in the text tone', async () => {
        await render(Input, { props: { highlight: true } })
        expectStyle(ROOT, { borderColor: 'var(--input-color-text)' })
      })
    })

    describe('with highlight and variant plain', () => {
      it('its border is in the text tone, though plain has no visible one', async () => {
        await render(Input, { props: { highlight: true, variant: 'plain' } })
        expectStyle(ROOT, { borderColor: 'var(--input-color-text)' })
      })
    })
  })

  describe('Prop disabled', () => {
    describe('with disabled', () => {
      beforeEach(async () => {
        await render(Input, { props: { disabled: true } })
      })

      it("ui-sdk's Input receives it", () => {
        expect(received(INPUT, InputRoot)).toMatchObject({ props: { disabled: true } })
      })

      it('it is faded', async () => {
        await expect.poll(() => one(ROOT)!.hasAttribute('data-disabled')).toBe(true)
        expect(one(ROOT)).toHaveStyle({ opacity: '0.5' })
      })

      it('the field has a not-allowed cursor', () => {
        expect(one(INPUT)).toHaveStyle({ cursor: 'not-allowed' })
      })
    })
  })

  describe('Prop readOnly', () => {
    describe('with readOnly', () => {
      it("ui-sdk's Input receives it", async () => {
        await render(Input, { props: { readOnly: true } })
        expect(received(INPUT, InputRoot)).toMatchObject({ props: { readOnly: true } })
      })
    })

    describe('with readOnly not given', () => {
      it("ui-sdk's Input receives no readOnly", async () => {
        await render(Input)
        expect(received(INPUT, InputRoot)!.props.readOnly).toBeUndefined()
      })
    })
  })

  describe('Prop required', () => {
    describe('with required', () => {
      it("ui-sdk's Input receives it", async () => {
        await render(Input, { props: { required: true } })
        expect(received(INPUT, InputRoot)).toMatchObject({ props: { required: true } })
      })
    })
  })

  describe('Slot leading', () => {
    describe('with leading slot', () => {
      it.each<InputProps>([{ icon: 'search' }, { icon: undefined }])(
        'the slot content shows in the leading box, in place of the icon, with icon $icon',
        async (props) => {
          await render(() => <Input {...props}>{{ leading: slot }}</Input>)
          expect(one(SLOT)).not.toBeNull()
          expect([...one(LEADING)!.children]).toEqual([one(SLOT)])
        },
      )
    })
  })

  describe('Slot trailing', () => {
    describe('with trailing slot', () => {
      it.each<InputProps>([{ trailingIcon: 'chevronDown' }, { trailingIcon: undefined }])(
        'the slot content shows in the trailing box, in place of the trailing icon, with trailingIcon $trailingIcon',
        async (props) => {
          await render(() => <Input {...props}>{{ trailing: slot }}</Input>)
          expect(one(SLOT)).not.toBeNull()
          expect([...one(TRAILING)!.children]).toEqual([one(SLOT)])
        },
      )
    })

    describe('with trailing slot and clearable', () => {
      it('the slot content shows after the clear button, in the same box', async () => {
        await render(() => (
          <Input defaultValue={defaultValue} clearable>
            {{ trailing: slot }}
          </Input>
        ))
        await clearShows()
        expect(one(SLOT)).not.toBeNull()
        expect([...one(TRAILING)!.children]).toEqual([one(CLEAR), one(SLOT)])
      })
    })

    describe('with trailing slot of only text and clearable', () => {
      it('the text shows after the clear button, without touching it', async () => {
        await render(() => (
          <Input defaultValue={defaultValue} clearable>
            {{ trailing: () => '.com' }}
          </Input>
        ))
        await clearShows()
        const nodes = [...one(TRAILING)!.childNodes]
        const range = document.createRange()
        range.selectNodeContents(nodes.find(({ nodeValue }) => nodeValue === '.com')!)
        expect(range.getBoundingClientRect().left).toBeGreaterThan(boxOf(CLEAR).right)
      })
    })
  })

  describe('Slot clearIcon', () => {
    describe('with clearIcon slot', () => {
      it('the slot content shows in the clear button, in place of the x', async () => {
        await render(() => (
          <Input defaultValue={defaultValue} clearable>
            {{ clearIcon: slot }}
          </Input>
        ))
        await clearShows()
        expect(one(SLOT)).not.toBeNull()
        expect([...one(CLEAR)!.children]).toEqual([one(SLOT)])
      })
    })
  })

  describe('Context Field', () => {
    describe('in field', () => {
      it('it looks like xl', async () => {
        const alone = (await render(Input, { props: { size: 'xl' } })).container
        const inside = (
          await render(() => (
            <Field size="xl">
              <Input />
            </Field>
          ))
        ).container
        expect(rootLook(inside)).toEqual(rootLook(alone))
      })
    })

    describe('in field with own size', () => {
      it('it looks like sm', async () => {
        const alone = (await render(Input, { props: { size: 'sm' } })).container
        const inside = (
          await render(() => (
            <Field size="lg">
              <Input size="sm" />
            </Field>
          ))
        ).container
        expect(rootLook(inside)).toEqual(rootLook(alone))
      })
    })

    describe('in field with color', () => {
      it('it uses the --success tokens', async () => {
        await render(() => (
          <Field color="success">
            <Input />
          </Field>
        ))
        expectTokens(one(ROOT)!, 'input', 'success')
      })
    })

    describe('in field with own color', () => {
      it('it uses the --info tokens', async () => {
        await render(() => (
          <Field color="success">
            <Input color="info" />
          </Field>
        ))
        expectTokens(one(ROOT)!, 'input', 'info')
      })
    })

    describe('in narrow field', () => {
      it('it is as wide as the Field, not wider', async () => {
        await render(() => (
          <Field style="width: 6rem">
            <Input />
          </Field>
        ))
        expect(boxOf(ROOT).width).toBeCloseTo(boxOf(FIELD).width, 1)
      })
    })

    describe('in field invalid', () => {
      beforeEach(async () => {
        await render(() => (
          <Field invalid>
            <Input />
          </Field>
        ))
        await marked()
      })

      it('its border is in the error color', () => {
        expectStyle(ROOT, { borderColor: color('error') })
      })

      it('it has no ring without focus', () => {
        expect(one(ROOT)).toHaveStyle({ boxShadow: 'none' })
      })

      it('keyboard focus in the field keeps the border in the error color', async () => {
        await force(INPUT, 'focus')
        expectStyle(ROOT, { borderColor: color('error') })
      })

      it('keyboard focus in the field shows a ring in the error color at 30%', async () => {
        await force(INPUT, 'focus')
        expectStyle(ROOT, { boxShadow: `0 0 0 3px ${alpha('--error', 30)}` })
      })
    })

    describe('in field invalid with highlight', () => {
      it('its border is in the error color, in place of the text tone', async () => {
        await render(() => (
          <Field invalid>
            <Input highlight />
          </Field>
        ))
        await marked()
        expectStyle(ROOT, { borderColor: color('error') })
      })
    })

    describe('with aria-invalid', () => {
      it('it looks like an input in an invalid Field', async () => {
        await render(() => <Input aria-invalid="true" />)
        await force(INPUT, 'focus')
        expectStyle(ROOT, {
          borderColor: color('error'),
          boxShadow: `0 0 0 3px ${alpha('--error', 30)}`,
        })
      })
    })
  })
})
