import { beforeEach, describe, expect, it, vi } from 'vitest'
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
  type IconName,
  type InputProps,
} from '@nono/ui'
import { expectFill } from '@test/shared/colors'
import { one } from '@test/shared/dom'
import { look } from '@test/shared/looks'
import { reactivityTests } from '@test/shared/reactivity'
import { received } from '@test/shared/received'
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

const settled = () => new Promise((resolve) => setTimeout(resolve, 100))

const filled = async () => {
  await expect.poll(() => one(ROOT)!.hasAttribute('data-filled')).toBe(true)
  await settled()
}

const rootLook = (container: Element) => look(container.querySelector(ROOT)!)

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
        await render(Input)
      })

      it("its root is ui-sdk's InputGroup", () => {
        expect(received(ROOT, InputGroup)).toBeDefined()
      })

      it("the field inside is ui-sdk's Input", () => {
        expect(received(INPUT, InputRoot)).toBeDefined()
        expect(one(ROOT)).toContainElement(one(INPUT) as HTMLElement)
      })

      it('its colors change smoothly', () => {
        expect(one(ROOT)).toHaveClass('transition-[color,background-color,border-color,box-shadow]')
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
    describe('with variant unknown', () => {
      it.each(['ghost', undefined])('it looks like outline with %s', async (variant) => {
        const unknown = (await render(viewIcons({ variant }))).container
        const outline = (await render(viewIcons({ variant: 'outline' }))).container
        expect(unknown.innerHTML).toBe(outline.innerHTML)
      })
    })
  })

  describe('Prop color', () => {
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
      it('the search icon shows before the field, in a span', async () => {
        await render(Input, { props: { icon: 'search' } })
        expect(one(LEADING)!.tagName).toBe('SPAN')
        expect(one(LEADING)!.nextElementSibling).toBe(one(INPUT))
        expect(one(LEADING)).toContainElement(one(ICON) as HTMLElement)
        expect(received(ICON, Icon)).toMatchObject({ props: { name: 'search' } })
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
      it('the chevronDown icon shows after the field, in a span', async () => {
        await render(Input, { props: { trailingIcon: 'chevronDown' } })
        expect(one(TRAILING)!.tagName).toBe('SPAN')
        expect(one(TRAILING)!.previousElementSibling).toBe(one(INPUT))
        expect(one(TRAILING)).toContainElement(one(TRAILING_ICON) as HTMLElement)
        expect(received(TRAILING_ICON, Icon)).toMatchObject({ props: { name: 'chevronDown' } })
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
        expect(getComputedStyle(one(CLEAR)!).cursor).toBe('pointer')
      })

      it('its colors change smoothly', () => {
        expect(one(CLEAR)).toHaveClass('transition-[color,box-shadow]')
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
      it('the clear button shows before the chevronDown icon, in the same box', async () => {
        await render(Input, {
          props: { defaultValue, clearable: true, trailingIcon: 'chevronDown' },
        })
        await clearShows()
        expect(one(TRAILING_ICON)).not.toBeNull()
        expect([...one(TRAILING)!.children]).toEqual([one(CLEAR), one(TRAILING_ICON)])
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

  describe('Prop disabled', () => {
    describe('with disabled', () => {
      beforeEach(async () => {
        await render(Input, { props: { disabled: true } })
      })

      it("ui-sdk's Input receives it", () => {
        expect(received(INPUT, InputRoot)).toMatchObject({ props: { disabled: true } })
      })

      it('the field has a not-allowed cursor', () => {
        expect(getComputedStyle(one(INPUT)!).cursor).toBe('not-allowed')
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
  })
})
