import { beforeEach, describe, expect, it, vi } from 'vitest'
import { render } from 'vitest-browser-vue'
import { userEvent } from 'vitest/browser'
import { ref } from 'vue'
import {
  CheckboxIndicator,
  Checkbox as CheckboxRoot,
  type CheckboxController,
} from '@ui-sdk/vue/checkbox'
import {
  Checkbox,
  Field,
  Icon,
  iconAttrsExclude,
  themeColors,
  type CheckboxIndicatorState,
  type CheckboxSize,
} from '@nono/ui'
import { customTokens, expectFill, expectTokens } from '@test/shared/colors'
import { one } from '@test/shared/dom'
import { look } from '@test/shared/looks'
import { received } from '@test/shared/received'
import { forceStates, type ForcedState } from '@test/shared/states'
import { alpha, color, expectCenteredRow, expectStyle, radius, spacing } from '@test/shared/styles'
import { attrsTests, uiTests } from '@test/shared/ui'

const ROOT = '[data-ui="checkbox-root"]'
const INDICATOR = '[data-ui="checkbox-indicator"]'
const ICON = '[data-ui="checkbox-icon"]'
const SLOT = '[data-testid="slot"]'

const viewCheckbox = (props: Record<string, unknown> = {}) => (
  <Checkbox aria-label="Email" {...props} />
)

const viewChecked = (props: Record<string, unknown> = {}) =>
  viewCheckbox({ defaultValue: true, ...props })

const force = async (selector: string, state: ForcedState) => {
  one(selector)!.setAttribute('data-force', state)
  await forceStates()
}

const sizes: { size: CheckboxSize; box: string; side: string }[] = [
  { size: 'xs', box: 'its box is the smallest', side: spacing(3) },
  { size: 'sm', box: 'its box is small', side: spacing(3.5) },
  { size: 'md', box: 'its box is medium', side: spacing(4) },
  { size: 'lg', box: 'its box is large', side: spacing(4.5) },
  { size: 'xl', box: 'its box is the largest', side: spacing(5) },
]

describe('Checkbox', () => {
  describe('Ui', () => {
    uiTests({
      name: 'checkbox',
      nodes: ['root', 'indicator', 'icon'],
      render: viewChecked,
      kept: { root: ['role'], icon: iconAttrsExclude },
    })
  })

  describe('Attrs', () => {
    attrsTests({ name: 'checkbox', render: viewChecked, kept: ['role'] })
  })

  describe('Base', () => {
    describe('every checkbox', () => {
      beforeEach(async () => {
        await render(viewCheckbox())
      })

      it("its root is ui-sdk's Checkbox", () => {
        expect(received(ROOT, CheckboxRoot)).toBeDefined()
      })

      it('it sits in a line of text, centered on it', () => {
        expect(one(ROOT)).toHaveStyle({ display: 'inline-block', verticalAlign: 'middle' })
      })

      it('it has a pointer cursor', () => {
        expect(one(ROOT)).toHaveStyle({ cursor: 'pointer' })
      })

      it('it has a border in the input border color', () => {
        expect(one(ROOT)).toHaveStyle({ borderStyle: 'solid', borderWidth: '1px' })
        expectStyle(ROOT, { borderColor: color('input') })
      })

      it('it has slightly rounded corners', () => {
        expectStyle(ROOT, { borderRadius: radius('sm') })
      })

      it('it has the page background', () => {
        expectStyle(ROOT, { backgroundColor: color('background') })
      })

      it('its colors change smoothly', () => {
        expect(one(ROOT)).toHaveStyle({
          transitionProperty: 'background-color, border-color, box-shadow',
        })
      })

      it('keyboard focus, while it is neither checked nor indeterminate, shows a border in the text tone', async () => {
        await force(ROOT, 'focus')
        expectStyle(ROOT, { borderColor: 'var(--checkbox-color-text)' })
      })

      it('keyboard focus shows a ring in the text tone at 30%, with no outline', async () => {
        await force(ROOT, 'focus')
        expect(one(ROOT)).toHaveStyle({ outlineStyle: 'none' })
        expectStyle(ROOT, {
          boxShadow: `0 0 0 3px ${alpha('--checkbox-color-text', 30)}`,
        })
      })
    })
  })

  describe('Prop modelValue', () => {
    describe('with modelValue', () => {
      beforeEach(async () => {
        await render(viewCheckbox({ modelValue: true }))
      })

      it("ui-sdk's Checkbox receives it as checked", () => {
        expect(received(ROOT, CheckboxRoot)).toMatchObject({ props: { checked: true } })
      })

      it("the mark is in ui-sdk's CheckboxIndicator, inside the box", () => {
        expect(received(INDICATOR, CheckboxIndicator)).toBeDefined()
        expect(one(INDICATOR)).toContainElement(one(ICON) as HTMLElement)
        expect(one(ROOT)).toContainElement(one(INDICATOR) as HTMLElement)
      })

      it('the box is filled with the color', () => {
        expectStyle(ROOT, { backgroundColor: 'var(--checkbox-color)' })
      })

      it('the border of the box is in the color, with keyboard focus too', async () => {
        expectStyle(ROOT, { borderColor: 'var(--checkbox-color)' })
        await force(ROOT, 'focus')
        expectStyle(ROOT, { borderColor: 'var(--checkbox-color)' })
      })

      it('the mark is in the foreground tone of the color', () => {
        expectStyle(ICON, { color: 'var(--checkbox-color-foreground)' })
      })

      it('the mark is centered in the box, a little smaller than it', () => {
        expectCenteredRow(ROOT, [ICON])
        expectStyle(ICON, { width: '85%', height: '85%' })
      })
    })

    describe('with modelValue indeterminate', () => {
      beforeEach(async () => {
        await render(viewCheckbox({ modelValue: 'indeterminate' }))
      })

      it("ui-sdk's Checkbox receives it as checked", () => {
        expect(received(ROOT, CheckboxRoot)).toMatchObject({
          props: { checked: 'indeterminate' },
        })
      })

      it('the box is filled with the color', () => {
        expectStyle(ROOT, { backgroundColor: 'var(--checkbox-color)' })
      })

      it('the border of the box is in the color, with keyboard focus too', async () => {
        expectStyle(ROOT, { borderColor: 'var(--checkbox-color)' })
        await force(ROOT, 'focus')
        expectStyle(ROOT, { borderColor: 'var(--checkbox-color)' })
      })
    })

    describe('without modelValue', () => {
      it("ui-sdk's Checkbox receives no checked", async () => {
        await render(viewCheckbox())
        expect(received(ROOT, CheckboxRoot)!.props.checked).toBeUndefined()
      })
    })

    describe('pressing updates the model', () => {
      it('it emits update:modelValue once, with true', async () => {
        const onUpdate = vi.fn()
        await render(viewCheckbox({ 'onUpdate:modelValue': onUpdate }))
        await userEvent.click(one(ROOT)!)
        expect(onUpdate).toHaveBeenCalledExactlyOnceWith(true)
      })
    })
  })

  describe('Prop defaultValue', () => {
    describe('with defaultValue', () => {
      it("ui-sdk's Checkbox receives it as defaultChecked", async () => {
        await render(viewCheckbox({ defaultValue: true }))
        expect(received(ROOT, CheckboxRoot)).toMatchObject({ props: { defaultChecked: true } })
      })
    })

    describe('without defaultValue', () => {
      it("ui-sdk's Checkbox receives no defaultChecked", async () => {
        await render(viewCheckbox())
        expect(received(ROOT, CheckboxRoot)!.props.defaultChecked).toBeUndefined()
      })
    })
  })

  describe('Prop color', () => {
    describe.each(themeColors)('with color %s', (color) => {
      it(`it uses the --${color} tokens`, async () => {
        await render(viewCheckbox({ color }))
        expectTokens(one(ROOT)!, 'checkbox', color)
      })
    })

    describe('with color custom token', () => {
      it('it uses --custom, --custom-foreground and --custom-text', async () => {
        await render(() => <div style={customTokens}>{viewCheckbox({ color: 'custom' })}</div>)
        expectTokens(one(ROOT)!, 'checkbox', 'custom')
      })
    })

    describe('with color unknown', () => {
      it.each([undefined, '', '#db2777', 'missing'])(
        'it looks like primary with %j',
        async (color) => {
          await render(viewCheckbox({ color }))
          expectFill(one(ROOT)!, 'checkbox', 'primary')
        },
      )
    })
  })

  describe('Prop size', () => {
    describe.each(sizes)('with size $size', ({ size, box, side }) => {
      it(box, async () => {
        await render(viewCheckbox({ size }))
        expectStyle(ROOT, { width: side, height: side })
      })
    })

    describe('with size unknown', () => {
      it.each(['xxl', undefined])('it looks like md with %s', async (size) => {
        const unknown = (await render(viewCheckbox({ size }))).container
        const md = (await render(viewCheckbox({ size: 'md' }))).container
        expect(unknown.innerHTML).toBe(md.innerHTML)
      })
    })
  })

  describe('Prop icon', () => {
    describe('with icon', () => {
      beforeEach(async () => {
        await render(viewChecked({ icon: 'star' }))
      })

      it('the mark is the star icon', () => {
        expect(received(ICON, Icon)).toMatchObject({ props: { name: 'star' } })
      })

      it('its lines are thick', () => {
        expect(received(ICON, Icon)).toMatchObject({ props: { stroke: 3 } })
      })
    })

    describe('without icon', () => {
      it('the mark is the check icon', async () => {
        await render(viewChecked())
        expect(received(ICON, Icon)).toMatchObject({ props: { name: 'check' } })
      })
    })
  })

  describe('Prop indeterminateIcon', () => {
    describe('with indeterminateIcon', () => {
      beforeEach(async () => {
        await render(viewCheckbox({ defaultValue: 'indeterminate', indeterminateIcon: 'x' }))
      })

      it('the mark is the x icon', () => {
        expect(received(ICON, Icon)).toMatchObject({ props: { name: 'x' } })
      })

      it('its lines are thick', () => {
        expect(received(ICON, Icon)).toMatchObject({ props: { stroke: 3 } })
      })
    })

    describe('without indeterminateIcon', () => {
      it('the mark is the minus icon', async () => {
        await render(viewCheckbox({ defaultValue: 'indeterminate' }))
        expect(received(ICON, Icon)).toMatchObject({ props: { name: 'minus' } })
      })
    })
  })

  describe('Prop disabled', () => {
    describe('with disabled', () => {
      beforeEach(async () => {
        await render(viewCheckbox({ disabled: true }))
      })

      it("ui-sdk's Checkbox receives it", () => {
        expect(received(ROOT, CheckboxRoot)).toMatchObject({ props: { disabled: true } })
      })

      it('it is faded', () => {
        expect(one(ROOT)).toHaveStyle({ opacity: '0.5' })
      })

      it('it has a not-allowed cursor', () => {
        expect(one(ROOT)).toHaveStyle({ cursor: 'not-allowed' })
      })
    })
  })

  describe('Prop readOnly', () => {
    describe('with readOnly', () => {
      beforeEach(async () => {
        await render(viewCheckbox({ readOnly: true }))
      })

      it("ui-sdk's Checkbox receives it", () => {
        expect(received(ROOT, CheckboxRoot)).toMatchObject({ props: { readOnly: true } })
      })

      it('it has the default cursor', () => {
        expect(one(ROOT)).toHaveStyle({ cursor: 'default' })
      })
    })

    describe('with readOnly and disabled', () => {
      it('it has a not-allowed cursor', async () => {
        await render(viewCheckbox({ readOnly: true, disabled: true }))
        expect(one(ROOT)).toHaveStyle({ cursor: 'not-allowed' })
      })
    })

    describe('with readOnly not given', () => {
      it("ui-sdk's Checkbox receives no readOnly", async () => {
        await render(viewCheckbox())
        expect(received(ROOT, CheckboxRoot)!.props.readOnly).toBeUndefined()
      })
    })
  })

  describe('Prop required', () => {
    describe('with required', () => {
      it("ui-sdk's Checkbox receives it", async () => {
        await render(viewCheckbox({ required: true }))
        expect(received(ROOT, CheckboxRoot)).toMatchObject({ props: { required: true } })
      })
    })
  })

  describe('Prop name', () => {
    describe('with name', () => {
      it("ui-sdk's Checkbox receives it", async () => {
        await render(viewCheckbox({ name: 'terms' }))
        expect(received(ROOT, CheckboxRoot)).toMatchObject({ props: { name: 'terms' } })
      })
    })
  })

  describe('Prop value', () => {
    describe('with value', () => {
      it("ui-sdk's Checkbox receives it", async () => {
        await render(viewCheckbox({ value: 'yes' }))
        expect(received(ROOT, CheckboxRoot)).toMatchObject({ props: { value: 'yes' } })
      })
    })
  })

  describe('Prop form', () => {
    describe('with form', () => {
      it("ui-sdk's Checkbox receives it", async () => {
        await render(viewCheckbox({ form: 'signup' }))
        expect(received(ROOT, CheckboxRoot)).toMatchObject({ props: { form: 'signup' } })
      })
    })
  })

  describe('Emit checkedChange', () => {
    describe('checkedChange', () => {
      it('the checkbox emits it once, with the same values', async () => {
        const onCheckedChange = vi.fn()
        await render(viewCheckbox({ onCheckedChange }))
        await userEvent.click(one(ROOT)!)
        expect(onCheckedChange).toHaveBeenCalledExactlyOnceWith(
          true,
          expect.objectContaining({ reason: 'press' }),
        )
      })
    })
  })

  describe('Slot indicator', () => {
    const slotProps: CheckboxIndicatorState[] = []

    const renderSlot = async (props: Record<string, unknown> = {}) => {
      slotProps.length = 0
      await render(() => (
        <Checkbox aria-label="Email" {...props}>
          {{
            indicator: (state: CheckboxIndicatorState) => {
              slotProps.push(state)
              return <span data-testid="slot">slot</span>
            },
          }}
        </Checkbox>
      ))
    }

    describe('with indicator slot', () => {
      beforeEach(async () => {
        await renderSlot({ modelValue: true })
      })

      it('the slot content shows in the box, in place of the icon', () => {
        expect(one(SLOT)).not.toBeNull()
        expect([...one(INDICATOR)!.children]).toEqual([one(SLOT)])
        expect(one(ROOT)).toContainElement(one(SLOT) as HTMLElement)
      })

      it('it receives checked as true and indeterminate as false', () => {
        expect(slotProps.at(-1)).toEqual({ checked: true, indeterminate: false })
      })
    })

    describe('with indicator slot and indeterminate', () => {
      it('it receives checked as false and indeterminate as true', async () => {
        await renderSlot({ modelValue: 'indeterminate' })
        expect(slotProps.at(-1)).toEqual({ checked: false, indeterminate: true })
      })
    })

    describe('with indicator slot and unchecked', () => {
      it('the slot content does not show', async () => {
        await renderSlot()
        expect(one(ROOT)).not.toBeNull()
        expect(one(SLOT)).toBeNull()
      })
    })
  })

  describe('Expose toggle, setChecked, getChecked and focus', () => {
    describe('the methods of the controller', () => {
      it.each(['toggle', 'setChecked', 'getChecked', 'focus'] as const)(
        "%s is the controller's own",
        async (method) => {
          const expose = ref<InstanceType<typeof Checkbox>>()
          await render(() => viewCheckbox({ ref: expose }))
          const { controller } = received(ROOT, CheckboxRoot)!.props as {
            controller: CheckboxController
          }
          expect(expose.value![method]).toBe(controller[method])
        },
      )
    })
  })

  describe('Context Field', () => {
    const rootLook = (container: Element) => look(container.querySelector(ROOT)!)

    describe('in field', () => {
      it('it looks like xl', async () => {
        const alone = (await render(Checkbox, { props: { size: 'xl' } })).container
        const inside = (
          await render(() => (
            <Field size="xl">
              <Checkbox />
            </Field>
          ))
        ).container
        expect(rootLook(inside)).toEqual(rootLook(alone))
      })
    })

    describe('in field with own size', () => {
      it('it looks like sm', async () => {
        const alone = (await render(Checkbox, { props: { size: 'sm' } })).container
        const inside = (
          await render(() => (
            <Field size="lg">
              <Checkbox size="sm" />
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
            <Checkbox />
          </Field>
        ))
        expectTokens(one(ROOT)!, 'checkbox', 'success')
      })
    })

    describe('in field with own color', () => {
      it('it uses the --info tokens', async () => {
        await render(() => (
          <Field color="success">
            <Checkbox color="info" />
          </Field>
        ))
        expectTokens(one(ROOT)!, 'checkbox', 'info')
      })
    })

    describe('in field disabled', () => {
      it('it looks like a checkbox with disabled', async () => {
        await render(() => (
          <Field disabled>
            <Checkbox />
          </Field>
        ))
        expect(one(ROOT)).toHaveStyle({ opacity: '0.5', cursor: 'not-allowed' })
      })
    })

    describe('in field invalid', () => {
      const renderInvalid = (props: Record<string, unknown> = {}) =>
        render(() => (
          <Field invalid>
            <Checkbox {...props} />
          </Field>
        ))

      it.each([false, true, 'indeterminate'])(
        'its border is in the error color, with modelValue %s',
        async (modelValue) => {
          await renderInvalid({ modelValue })
          expectStyle(ROOT, { borderColor: color('error') })
        },
      )

      it('it has no ring without focus', async () => {
        await renderInvalid()
        expect(one(ROOT)).toHaveStyle({ boxShadow: 'none' })
      })

      it('keyboard focus keeps the border in the error color', async () => {
        await renderInvalid()
        await force(ROOT, 'focus')
        expectStyle(ROOT, { borderColor: color('error') })
      })

      it('keyboard focus shows a ring in the error color at 30%', async () => {
        await renderInvalid()
        await force(ROOT, 'focus')
        expectStyle(ROOT, { boxShadow: `0 0 0 3px ${alpha('--error', 30)}` })
      })
    })

    describe('with aria-invalid', () => {
      it('it looks like a checkbox in an invalid Field', async () => {
        await render(viewCheckbox({ 'aria-invalid': 'true' }))
        expectStyle(ROOT, { borderColor: color('error') })
        expect(one(ROOT)).toHaveStyle({ boxShadow: 'none' })
        await force(ROOT, 'focus')
        expectStyle(ROOT, {
          borderColor: color('error'),
          boxShadow: `0 0 0 3px ${alpha('--error', 30)}`,
        })
      })
    })
  })
})
