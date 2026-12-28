import { beforeEach, describe, expect, it, vi } from 'vitest'
import { render } from 'vitest-browser-vue'
import { userEvent } from 'vitest/browser'
import { Textarea as TextareaRoot } from '@ui-sdk/vue/textarea'
import { Field, Textarea, textareaUiExclude } from '@nono/ui'
import { expectFill } from '@test/shared/colors'
import { one } from '@test/shared/dom'
import { look } from '@test/shared/looks'
import { reactivityTests } from '@test/shared/reactivity'
import { received } from '@test/shared/received'
import { attrsTests, uiTests } from '@test/shared/ui'

const ROOT = '[data-ui="textarea-root"]'

const defaultValue = 'Design systems'

const viewTextarea = (props: Record<string, unknown> = {}) => (
  <Textarea defaultValue={defaultValue} {...props} />
)

const rootLook = (container: Element) => look(container.querySelector(ROOT)!)

describe('Textarea', () => {
  describe('Ui', () => {
    uiTests({
      name: 'textarea',
      nodes: ['root'],
      render: viewTextarea,
      kept: textareaUiExclude,
    })
  })

  describe('Attrs', () => {
    attrsTests({ name: 'textarea', render: viewTextarea })
  })

  describe('Reactivity', () => {
    reactivityTests({ render: viewTextarea, changes: { size: ['xs', 'xl'] } })
  })

  describe('Base', () => {
    describe('every textarea', () => {
      beforeEach(async () => {
        await render(Textarea)
      })

      it("its root is ui-sdk's Textarea", () => {
        expect(received(ROOT, TextareaRoot)).toBeDefined()
      })

      it('its rows are set to three', () => {
        expect(one(ROOT)).toHaveAttribute('rows', '3')
      })

      it('its colors change smoothly', () => {
        expect(getComputedStyle(one(ROOT)!).transitionProperty).toBe(
          'color, background-color, border-color, box-shadow',
        )
      })
    })
  })

  describe('Prop modelValue', () => {
    describe('with modelValue', () => {
      it("ui-sdk's Textarea receives it", async () => {
        await render(Textarea, { props: { modelValue: 'Design systems' } })
        expect(received(ROOT, TextareaRoot)).toMatchObject({
          props: { modelValue: 'Design systems' },
        })
      })
    })

    describe('typing updates the model', () => {
      const onUpdate = vi.fn()

      beforeEach(async () => {
        onUpdate.mockClear()
        await render(Textarea, { props: { 'onUpdate:modelValue': onUpdate } })
        await userEvent.type(one(ROOT)!, 'a')
      })

      it('it emits update:modelValue with a', () => {
        expect(onUpdate.mock.calls).toEqual([['a']])
      })
    })
  })

  describe('Prop defaultValue', () => {
    describe('with defaultValue', () => {
      it("ui-sdk's Textarea receives it", async () => {
        await render(Textarea, { props: { defaultValue } })
        expect(received(ROOT, TextareaRoot)).toMatchObject({ props: { defaultValue } })
      })
    })
  })

  describe('Prop variant', () => {
    describe('with variant unknown', () => {
      it.each(['ghost', undefined])('it looks like outline with %s', async (variant) => {
        const unknown = (await render(viewTextarea({ variant }))).container
        const outline = (await render(viewTextarea({ variant: 'outline' }))).container
        expect(unknown.innerHTML).toBe(outline.innerHTML)
      })
    })
  })

  describe('Prop color', () => {
    describe('with color unknown', () => {
      it.each([undefined, '', '#db2777', 'missing'])(
        'it looks like primary with %j',
        async (color) => {
          await render(Textarea, { props: { color } })
          expectFill(one(ROOT)!, 'textarea', 'primary')
        },
      )
    })
  })

  describe('Prop size', () => {
    describe('with size unknown', () => {
      it.each(['xxl', undefined])('it looks like md with %s', async (size) => {
        const unknown = (await render(viewTextarea({ size }))).container
        const md = (await render(viewTextarea({ size: 'md' }))).container
        expect(unknown.innerHTML).toBe(md.innerHTML)
      })
    })
  })

  describe('Prop autoResize', () => {
    describe('with autoResize', () => {
      it("ui-sdk's Textarea receives it", async () => {
        await render(Textarea, { props: { autoResize: true } })
        expect(received(ROOT, TextareaRoot)).toMatchObject({ props: { autoResize: true } })
      })
    })
  })

  describe('Prop disabled', () => {
    describe('with disabled', () => {
      beforeEach(async () => {
        await render(Textarea, { props: { disabled: true } })
      })

      it("ui-sdk's Textarea receives it", () => {
        expect(received(ROOT, TextareaRoot)).toMatchObject({ props: { disabled: true } })
      })

      it('it has a not-allowed cursor', () => {
        expect(getComputedStyle(one(ROOT)!).cursor).toBe('not-allowed')
      })
    })
  })

  describe('Prop readOnly', () => {
    describe('with readOnly', () => {
      it("ui-sdk's Textarea receives it", async () => {
        await render(Textarea, { props: { readOnly: true } })
        expect(received(ROOT, TextareaRoot)).toMatchObject({ props: { readOnly: true } })
      })
    })
  })

  describe('Prop required', () => {
    describe('with required', () => {
      it("ui-sdk's Textarea receives it", async () => {
        await render(Textarea, { props: { required: true } })
        expect(received(ROOT, TextareaRoot)).toMatchObject({ props: { required: true } })
      })
    })
  })

  describe('Prop submitShortcut', () => {
    describe('with submitShortcut', () => {
      it("ui-sdk's Textarea receives it", async () => {
        await render(Textarea, { props: { submitShortcut: 'mod+enter' } })
        expect(received(ROOT, TextareaRoot)).toMatchObject({
          props: { submitShortcut: 'mod+enter' },
        })
      })
    })
  })

  describe('Prop onSubmit', () => {
    describe('with onSubmit', () => {
      it("ui-sdk's Textarea receives it", async () => {
        const onSubmit = vi.fn()
        await render(Textarea, { props: { onSubmit } })
        expect(received(ROOT, TextareaRoot)!.props.onSubmit).toBe(onSubmit)
      })
    })

    describe('with onSubmit not given', () => {
      it("ui-sdk's Textarea receives no onSubmit", async () => {
        await render(Textarea)
        expect(received(ROOT, TextareaRoot)!.props.onSubmit).toBeUndefined()
      })
    })
  })

  describe('Context Field', () => {
    describe('in field', () => {
      it('it looks like xl', async () => {
        const alone = (await render(Textarea, { props: { size: 'xl' } })).container
        const inside = (
          await render(() => (
            <Field size="xl">
              <Textarea />
            </Field>
          ))
        ).container
        expect(rootLook(inside)).toEqual(rootLook(alone))
      })
    })

    describe('in field with own size', () => {
      it('it looks like sm', async () => {
        const alone = (await render(Textarea, { props: { size: 'sm' } })).container
        const inside = (
          await render(() => (
            <Field size="lg">
              <Textarea size="sm" />
            </Field>
          ))
        ).container
        expect(rootLook(inside)).toEqual(rootLook(alone))
      })
    })
  })
})
