import { describe, expect, it, vi } from 'vitest'
import { userEvent } from 'vitest/browser'
import { render } from 'vitest-browser-vue'
import { ref, type VNodeChild } from 'vue'
import { FormField, Textarea, textareaSizes, textareaVariantNames, themeColors } from '@nono/ui'
import type { Showcase } from '@test/shared/showcases'
import { snapshotShowcases } from '@test/shared/snapshots'
import { attrsTests, uiTests } from '@test/shared/ui'

const TEXTAREA = '[data-ui="textarea-root"]'

const placeholder = 'Write a message'
const defaultValue = 'Design systems'

const formField =
  (props: Record<string, unknown> = {}) =>
  (textarea: VNodeChild) => (
    <FormField label="Message" description="We reply within a day." {...props}>
      {textarea}
    </FormField>
  )

const viewTextarea = (props: Record<string, unknown> = {}) => <Textarea {...props} />

const textareaOf = (container: Element) => container.querySelector<HTMLTextAreaElement>(TEXTAREA)!

describe('Textarea', () => {
  describe('showcases', () => {
    snapshotShowcases(Textarea, [
      // Default
      ['every textarea', {}],
      // Variant
      ...textareaVariantNames.map((variant): Showcase => [
        `with variant ${variant}`,
        { props: { placeholder, variant } },
      ]),
      ['with variant unknown', { props: { placeholder, variant: 'ghost' } }],
      // Color
      ...themeColors.map((color): Showcase => [
        `with color ${color}`,
        { props: { placeholder, highlight: true, color } },
      ]),
      ['with color custom token', { props: { placeholder, highlight: true, color: 'custom' } }],
      ['with color not a token', { props: { placeholder, highlight: true, color: '#db2777' } }],
      // Size
      ...textareaSizes.map((size): Showcase => [
        `with size ${size}`,
        { props: { placeholder, size } },
      ]),
      ['with size unknown', { props: { placeholder, size: 'xxl' } }],
      // AutoResize
      ['with autoResize', { props: { placeholder, autoResize: true } }],
      ['without autoResize', { props: { placeholder } }],
      // Highlight
      ['with highlight', { props: { placeholder, highlight: true } }],
      // Disabled
      ['with disabled', { props: { defaultValue, disabled: true } }],
      // ReadOnly
      ['with readOnly', { props: { defaultValue, readOnly: true } }],
      // Required
      ['with required', { props: { placeholder, required: true } }],
      // FormField
      ['in formField', { wrap: formField(), props: { placeholder } }],
      [
        'in formField invalid',
        { wrap: formField({ error: 'Write at least 20 characters.' }), props: { defaultValue } },
      ],
      [
        'in formField name with own name',
        { wrap: formField({ name: 'message' }), props: { name: 'note' } },
      ],
      ['in formField size', { wrap: formField({ size: 'xl' }), props: { placeholder } }],
      [
        'in formField size with own size',
        { wrap: formField({ size: 'lg' }), props: { placeholder, size: 'xs' } },
      ],
    ])
  })

  describe('behaviors', () => {
    uiTests({ name: 'textarea', nodes: ['root'], render: viewTextarea })
    attrsTests({ name: 'textarea', render: viewTextarea })

    // Model
    it('emits update:modelValue as the text changes', async () => {
      const onUpdate = vi.fn()
      const screen = await render(() => (
        <Textarea aria-label="Message" onUpdate:modelValue={onUpdate} />
      ))

      await userEvent.type(screen.getByRole('textbox'), 'Hi')

      expect(onUpdate.mock.calls).toEqual([['H'], ['Hi']])
    })

    it('follows modelValue', async () => {
      const model = ref('Design')
      const screen = await render(() => <Textarea modelValue={model.value} />)

      expect(textareaOf(screen.container).value).toBe('Design')

      model.value = 'Design systems'
      await expect.poll(() => textareaOf(screen.container).value).toBe('Design systems')
    })

    it('submits defaultValue under name', async () => {
      const screen = await render(() => (
        <form>
          <Textarea {...{ name: 'message' }} defaultValue={defaultValue} />
        </form>
      ))

      expect([...new FormData(screen.container.querySelector('form')!)]).toEqual([
        ['message', defaultValue],
      ])
    })

    // Events
    it('calls onSubmit with the text on its submit shortcut', async () => {
      const onSubmit = vi.fn()
      const screen = await render(() => (
        <Textarea aria-label="Message" submitShortcut="enter" onSubmit={onSubmit} />
      ))

      await userEvent.type(screen.getByRole('textbox'), 'Hi{Enter}')

      expect(onSubmit.mock.calls).toEqual([['Hi', expect.anything()]])
      expect(textareaOf(screen.container).value).toBe('Hi')
    })

    it('grows with its text with autoResize', async () => {
      const screen = await render(() => <Textarea aria-label="Message" autoResize />)
      const textarea = textareaOf(screen.container)
      const height = textarea.offsetHeight

      await userEvent.type(screen.getByRole('textbox'), 'a{Enter}b{Enter}c{Enter}d{Enter}e{Enter}f')

      await expect.poll(() => textarea.offsetHeight).toBeGreaterThan(height)
    })
  })
})
