import { describe, expect, it, vi } from 'vitest'
import { render } from 'vitest-browser-vue'
import { userEvent } from 'vitest/browser'
import { Toggle as ToggleRoot } from '@ui-sdk/vue/toggle'
import { ref } from 'vue'
import { Button, iconAttrsExclude, Toggle, type ToggleProps, type ToggleSlotProps } from '@nono/ui'
import { focused, one } from '@test/shared/dom'
import { iconMarkup } from '@test/shared/looks'
import { received } from '@test/shared/received'
import { attrsTests, uiTests } from '@test/shared/ui'

const ROOT = '[data-ui="toggle-root"]'
const LEADING = '[data-ui="button-leading"]'
const ICON = '[data-ui="button-icon"]'
const LABEL = '[data-ui="button-label"]'
const TRAILING = '[data-ui="button-trailing"]'
const TRAILING_ICON = '[data-ui="button-trailing-icon"]'

const viewToggle = (props: Record<string, unknown> = {}) => (
  <Toggle label="Bold" icon="star" trailingIcon="chevronDown" {...props} />
)

const press = () => userEvent.click(one(ROOT)!)

const renderExposed = async (props: Record<string, unknown> = {}) => {
  const expose = ref<InstanceType<typeof Toggle>>()
  const onPressedChange = vi.fn()
  await render(() => viewToggle({ ...props, onPressedChange, ref: expose }))
  return { toggle: expose.value!, onPressedChange }
}

describe('Toggle', () => {
  describe('Ui', () => {
    uiTests({ name: 'toggle', nodes: ['root'], render: viewToggle })

    uiTests({
      name: 'button',
      nodes: ['leading', 'icon', 'label', 'trailing', 'trailingIcon'],
      render: viewToggle,
      kept: { icon: iconAttrsExclude, trailingIcon: iconAttrsExclude },
    })
  })

  describe('Attrs', () => {
    attrsTests({ name: 'toggle', render: viewToggle })
  })

  describe('Base', () => {
    describe('every toggle', () => {
      it("its root is ui-sdk's Toggle", async () => {
        await render(viewToggle())
        expect(received(ROOT, ToggleRoot)).toBeDefined()
      })

      it('its root is our Button', async () => {
        await render(viewToggle())
        expect(received(ROOT, Button)).toBeDefined()
      })
    })

    describe('with block', () => {
      it('its Button does not receive it', async () => {
        await render(viewToggle({ block: true }))
        expect(received(ROOT, Button)).toMatchObject({ props: { block: false } })
      })
    })
  })

  describe('Prop modelValue', () => {
    describe('with modelValue', () => {
      it("ui-sdk's Toggle receives it as pressed", async () => {
        await render(viewToggle({ modelValue: true }))
        expect(received(ROOT, ToggleRoot)).toMatchObject({ props: { pressed: true } })
      })
    })

    describe('pressing updates the model', () => {
      it('it emits update:modelValue once, with true', async () => {
        const onUpdate = vi.fn()
        await render(viewToggle({ 'onUpdate:modelValue': onUpdate }))
        await press()
        expect(onUpdate).toHaveBeenCalledExactlyOnceWith(true)
      })
    })
  })

  describe('Prop defaultValue', () => {
    describe('with defaultValue', () => {
      it("ui-sdk's Toggle receives it as defaultPressed", async () => {
        await render(viewToggle({ defaultValue: true }))
        expect(received(ROOT, ToggleRoot)).toMatchObject({ props: { defaultPressed: true } })
      })
    })

    describe('without defaultValue', () => {
      it("ui-sdk's Toggle receives no defaultPressed", async () => {
        await render(viewToggle())
        expect(received(ROOT, ToggleRoot)!.props.defaultPressed).toBeUndefined()
      })
    })
  })

  describe('Prop value', () => {
    describe('with value', () => {
      it("ui-sdk's Toggle receives it", async () => {
        await render(viewToggle({ value: 'bold' }))
        expect(received(ROOT, ToggleRoot)).toMatchObject({ props: { value: 'bold' } })
      })
    })
  })

  describe('Prop label', () => {
    describe('with label', () => {
      it('its Button receives it', async () => {
        await render(viewToggle({ label: 'Bold' }))
        expect(received(ROOT, Button)).toMatchObject({ props: { label: 'Bold' } })
      })
    })
  })

  describe('Prop variant', () => {
    describe('with variant', () => {
      it('its Button receives it', async () => {
        await render(viewToggle({ variant: 'soft' }))
        expect(received(ROOT, Button)).toMatchObject({ props: { variant: 'soft' } })
      })
    })

    describe('with variant unknown', () => {
      it.each(['ghost', undefined])('its Button receives outline with %s', async (variant) => {
        await render(viewToggle({ variant }))
        expect(received(ROOT, Button)).toMatchObject({ props: { variant: 'outline' } })
      })
    })
  })

  describe('Prop activeVariant', () => {
    describe('with activeVariant', () => {
      it('its Button receives it as variant', async () => {
        await render(viewToggle({ defaultValue: true, activeVariant: 'solid' }))
        expect(received(ROOT, Button)).toMatchObject({ props: { variant: 'solid' } })
      })
    })

    describe('with activeVariant unknown', () => {
      it.each(['ghost', undefined])(
        'its Button receives subtle as variant with %s',
        async (activeVariant) => {
          await render(viewToggle({ defaultValue: true, activeVariant }))
          expect(received(ROOT, Button)).toMatchObject({ props: { variant: 'subtle' } })
        },
      )
    })
  })

  describe('Prop color', () => {
    describe('with color', () => {
      it('its Button receives it', async () => {
        await render(viewToggle({ color: 'error' }))
        expect(received(ROOT, Button)).toMatchObject({ props: { color: 'error' } })
      })
    })

    describe('without color', () => {
      it('its Button receives primary', async () => {
        await render(viewToggle())
        expect(received(ROOT, Button)).toMatchObject({ props: { color: 'primary' } })
      })
    })
  })

  describe('Prop activeColor', () => {
    describe('with activeColor', () => {
      it('its Button receives it as color', async () => {
        await render(viewToggle({ defaultValue: true, activeColor: 'success' }))
        expect(received(ROOT, Button)).toMatchObject({ props: { color: 'success' } })
      })
    })

    describe('without activeColor', () => {
      it('its Button receives primary as color', async () => {
        await render(viewToggle({ defaultValue: true }))
        expect(received(ROOT, Button)).toMatchObject({ props: { color: 'primary' } })
      })
    })
  })

  describe('Prop size', () => {
    describe('with size', () => {
      it('its Button receives it', async () => {
        await render(viewToggle({ size: 'xl' }))
        expect(received(ROOT, Button)).toMatchObject({ props: { size: 'xl' } })
      })
    })

    describe('without size', () => {
      it('its Button receives md', async () => {
        await render(viewToggle())
        expect(received(ROOT, Button)).toMatchObject({ props: { size: 'md' } })
      })
    })
  })

  describe('Prop icon', () => {
    describe('with icon', () => {
      it('its Button receives it', async () => {
        await render(viewToggle({ icon: 'star' }))
        expect(received(ROOT, Button)).toMatchObject({ props: { icon: 'star' } })
      })
    })
  })

  describe('Prop trailingIcon', () => {
    describe('with trailingIcon', () => {
      it('its Button receives it', async () => {
        await render(viewToggle({ trailingIcon: 'chevronDown' }))
        expect(received(ROOT, Button)).toMatchObject({ props: { trailingIcon: 'chevronDown' } })
      })
    })
  })

  describe('Prop square', () => {
    describe('with square', () => {
      it('its Button receives it', async () => {
        await render(viewToggle({ square: true }))
        expect(received(ROOT, Button)).toMatchObject({ props: { square: true } })
      })
    })

    describe('without square', () => {
      it('its Button receives none', async () => {
        await render(viewToggle())
        expect(received(ROOT, Button)!.props.square).toBeUndefined()
      })
    })
  })

  describe('Prop disabled', () => {
    describe.each([
      { scenario: 'with disabled', what: 'it', props: { disabled: true } },
      {
        scenario: 'with disabled and focusableWhenDisabled',
        what: 'both',
        props: { disabled: true, focusableWhenDisabled: true },
      },
    ])('$scenario', ({ what, props }) => {
      it(`ui-sdk's Toggle receives ${what}`, async () => {
        await render(viewToggle(props))
        expect(received(ROOT, ToggleRoot)).toMatchObject({ props })
      })

      it('it looks like a disabled Button', async () => {
        await render(viewToggle(props))
        expect(one(ROOT)).toHaveStyle({ opacity: '0.5', cursor: 'not-allowed' })
      })
    })
  })

  describe('Emit pressedChange', () => {
    describe('pressedChange', () => {
      it('the toggle emits it once, with the same values', async () => {
        const onPressedChange = vi.fn()
        await render(viewToggle({ onPressedChange }))
        await press()
        expect(onPressedChange).toHaveBeenCalledExactlyOnceWith(
          true,
          expect.objectContaining({ reason: 'press' }),
        )
      })
    })
  })

  describe('Slot default', () => {
    describe('with default slot', () => {
      it.each<ToggleProps>([{ label: 'Bold' }, { label: undefined }])(
        'the slot content shows in the label of its Button, with label $label',
        async (props) => {
          await render(() => <Toggle {...props}>{{ default: () => <b>Slot</b> }}</Toggle>)
          expect(one(LABEL)!.innerHTML).toBe('<b>Slot</b>')
        },
      )
    })

    describe('without default slot', () => {
      it('the label of its Button shows Bold', async () => {
        await render(Toggle, { props: { label: 'Bold' } })
        expect(one(LABEL)).toHaveTextContent(/^Bold$/)
      })
    })

    describe('with default slot and a press', () => {
      it('it receives pressed as false before the press and as true after it', async () => {
        const slotProps: ToggleSlotProps[] = []
        await render(() => (
          <Toggle>
            {{
              default: (props: ToggleSlotProps) => {
                slotProps.push(props)
                return <b>Slot</b>
              },
            }}
          </Toggle>
        ))
        expect(slotProps.at(-1)).toEqual({ pressed: false })
        await press()
        await expect.poll(() => slotProps.at(-1)).toEqual({ pressed: true })
      })
    })
  })

  describe('Slot leading', () => {
    describe('with leading slot', () => {
      it.each<ToggleProps>([{ icon: 'star' }, { icon: undefined }])(
        'the slot content shows in the leading box of its Button, with icon $icon',
        async (props) => {
          await render(() => <Toggle {...props}>{{ leading: () => <b>Slot</b> }}</Toggle>)
          expect(one(LEADING)!.innerHTML).toBe('<b>Slot</b>')
        },
      )

      it('it receives the same props as the default slot', async () => {
        const slotProps: ToggleSlotProps[] = []
        await render(() => (
          <Toggle label="Bold">
            {{
              leading: (props: ToggleSlotProps) => {
                slotProps.push(props)
                return <b>Slot</b>
              },
            }}
          </Toggle>
        ))
        expect(slotProps.at(-1)).toEqual({ pressed: false })
        await press()
        await expect.poll(() => slotProps.at(-1)).toEqual({ pressed: true })
      })
    })

    describe('without leading slot', () => {
      it('the leading box of its Button shows the star icon', async () => {
        await render(Toggle, { props: { icon: 'star' } })
        expect(one(ICON)!.innerHTML).toBe(await iconMarkup('star'))
      })
    })
  })

  describe('Slot trailing', () => {
    describe('with trailing slot', () => {
      it.each<ToggleProps>([{ trailingIcon: 'chevronDown' }, { trailingIcon: undefined }])(
        'the slot content shows in the trailing box of its Button, with trailingIcon $trailingIcon',
        async (props) => {
          await render(() => <Toggle {...props}>{{ trailing: () => <b>Slot</b> }}</Toggle>)
          expect(one(TRAILING)!.innerHTML).toBe('<b>Slot</b>')
        },
      )

      it('it receives the same props as the default slot', async () => {
        const slotProps: ToggleSlotProps[] = []
        await render(() => (
          <Toggle label="Bold">
            {{
              trailing: (props: ToggleSlotProps) => {
                slotProps.push(props)
                return <b>Slot</b>
              },
            }}
          </Toggle>
        ))
        expect(slotProps.at(-1)).toEqual({ pressed: false })
        await press()
        await expect.poll(() => slotProps.at(-1)).toEqual({ pressed: true })
      })
    })

    describe('without trailing slot', () => {
      it('the trailing box of its Button shows the chevron icon', async () => {
        await render(Toggle, { props: { trailingIcon: 'chevronDown' } })
        expect(one(TRAILING_ICON)!.innerHTML).toBe(await iconMarkup('chevronDown'))
      })
    })
  })

  describe('Expose toggle, setPressed, isPressed and focus', () => {
    describe('the methods of the controller', () => {
      const cause = { reason: 'press', event: new MouseEvent('click') } as const

      it('toggle reaches it, with its options, and returns what it returns', async () => {
        const { toggle, onPressedChange } = await renderExposed({ defaultValue: true })
        expect(toggle.toggle(cause)).toBe(true)
        expect(onPressedChange).toHaveBeenCalledExactlyOnceWith(
          false,
          expect.objectContaining(cause),
        )
      })

      it('setPressed reaches it, with its value and options, and returns what it returns', async () => {
        const { toggle, onPressedChange } = await renderExposed()
        expect(toggle.setPressed(true, cause)).toBe(true)
        expect(onPressedChange).toHaveBeenCalledExactlyOnceWith(
          true,
          expect.objectContaining(cause),
        )
      })

      it('isPressed returns whether it is pressed', async () => {
        const { toggle } = await renderExposed({ defaultValue: true })
        expect(toggle.isPressed()).toBe(true)
      })

      it('focus reaches it', async () => {
        const { toggle } = await renderExposed()
        toggle.focus()
        expect(focused(ROOT)).toBe(true)
      })
    })
  })
})
