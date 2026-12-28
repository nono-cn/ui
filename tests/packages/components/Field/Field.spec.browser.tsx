import { beforeEach, describe, expect, it, vi } from 'vitest'
import { render } from 'vitest-browser-vue'
import { createSSRApp, h, ref, type VNodeChild } from 'vue'
import { renderToString } from 'vue/server-renderer'
import { FieldDescription, FieldError, FieldLabel, Field as FieldRoot } from '@ui-sdk/vue/field'
import { Field, fieldUiExclude, Input, type FieldProps } from '@nono/ui'
import { one } from '@test/shared/dom'
import { look } from '@test/shared/looks'
import { reactivityTests } from '@test/shared/reactivity'
import { received } from '@test/shared/received'
import { attrsTests, uiTests } from '@test/shared/ui'

const ROOT = '[data-ui="field-root"]'
const HEADER = '[data-ui="field-header"]'
const LABEL = '[data-ui="field-label"]'
const HINT = '[data-ui="field-hint"]'
const CONTAINER = '[data-ui="field-container"]'
const DESCRIPTION = '[data-ui="field-description"]'
const ERROR = '[data-ui="field-error"]'
const CONTROL = '[data-testid="control"]'
const INPUT = '[data-ui="input-root"]'

const label = 'Email'
const hint = 'Optional'
const description = 'We only use it to send receipts.'
const error = 'Enter a valid email.'

const viewField = (props: Record<string, unknown> = {}) => (
  <Field label={label} hint={hint} description={description} error={error} {...props}>
    <input />
  </Field>
)

const viewTexts = (props: Record<string, unknown>) => (
  <Field label={label} hint={hint} description={description} error={error} {...props} />
)

const viewRequired = (props: FieldProps) => (
  <Field {...props}>
    <input data-testid="control" required />
  </Field>
)

const browserMessage = () => (one(CONTROL) as HTMLInputElement).validationMessage

// ui-sdk also ties a native control once it is in the page: only the server's HTML shows what we do.
const serverHtml = async (view: () => VNodeChild) => {
  const container = document.createElement('div')
  container.innerHTML = await renderToString(createSSRApp({ render: view }))
  return container
}

describe('Field', () => {
  describe('Ui', () => {
    uiTests({
      name: 'field',
      nodes: ['root', 'header', 'label', 'hint', 'description', 'container', 'error'],
      render: viewField,
      kept: fieldUiExclude,
    })
  })

  describe('Attrs', () => {
    attrsTests({ name: 'field', render: viewField })
  })

  describe('Reactivity', () => {
    reactivityTests({
      render: viewField,
      changes: { name: ['email', 'contact'], disabled: [false, true] },
    })

    reactivityTests({
      render: (props) => (
        <Field {...props}>
          <Input />
        </Field>
      ),
      changes: { size: ['xs', 'xl'] },
    })
  })

  describe('Base', () => {
    describe('every field', () => {
      it("its root is ui-sdk's Field", async () => {
        await render(Field)
        expect(received(ROOT, FieldRoot)).toBeDefined()
      })
    })
  })

  describe('Prop label', () => {
    describe('with label', () => {
      beforeEach(async () => {
        await render(Field, { props: { label } })
      })

      it("the label is ui-sdk's FieldLabel, which shows Email", () => {
        expect(received(LABEL, FieldLabel)).toBeDefined()
        expect(one(LABEL)!.textContent).toBe('Email')
      })

      it('it is in a header, the first thing in the field', () => {
        expect(one(LABEL)!.parentElement).toBe(one(HEADER))
        expect(one(ROOT)!.firstElementChild).toBe(one(HEADER))
      })

      it("its text can't be selected", () => {
        expect(getComputedStyle(one(LABEL)!).userSelect).toBe('none')
      })
    })

    describe('with label empty', () => {
      it.each(['', undefined])('there is no label and no header with %j', async (value) => {
        await render(Field, { props: { label: value } })
        expect(one(ROOT)).not.toBeNull()
        expect(one(LABEL)).toBeNull()
        expect(one(HEADER)).toBeNull()
      })
    })
  })

  describe('Prop description', () => {
    describe('with description', () => {
      beforeEach(async () => {
        await render(Field, { props: { description } })
      })

      it("the description is ui-sdk's FieldDescription, which shows We only use it to send receipts.", () => {
        expect(received(DESCRIPTION, FieldDescription)).toBeDefined()
        expect(one(DESCRIPTION)!.textContent).toBe('We only use it to send receipts.')
      })

      it('it is under the control', () => {
        expect(one(CONTAINER)!.nextElementSibling).toBe(one(DESCRIPTION))
      })
    })

    describe('with description empty', () => {
      it.each(['', undefined])('there is no description with %j', async (value) => {
        await render(Field, { props: { description: value } })
        expect(one(ROOT)).not.toBeNull()
        expect(one(DESCRIPTION)).toBeNull()
      })
    })
  })

  describe('Prop hint', () => {
    describe('with hint', () => {
      beforeEach(async () => {
        await render(() => (
          <Field label={label} hint={hint}>
            <input data-testid="control" />
          </Field>
        ))
      })

      it('the header shows Optional after the label', () => {
        expect([...one(HEADER)!.children]).toEqual([one(LABEL), one(HINT)])
        expect(one(HINT)!.textContent).toBe('Optional')
      })

      it('the control is not described by it', () => {
        expect(one(CONTROL)).not.toHaveAccessibleDescription()
      })
    })

    describe('with hint and label empty', () => {
      it.each(['', undefined])('the header shows only the hint with label %j', async (value) => {
        await render(Field, { props: { hint, label: value } })
        expect([...one(HEADER)!.children]).toEqual([one(HINT)])
      })
    })

    describe('with hint empty', () => {
      it.each(['', undefined])('the header shows only the label with %j', async (value) => {
        await render(Field, { props: { hint: value, label } })
        expect([...one(HEADER)!.children]).toEqual([one(LABEL)])
      })
    })
  })

  describe('Prop error', () => {
    describe('with error', () => {
      beforeEach(async () => {
        await render(Field, { props: { error } })
      })

      it("ui-sdk's Field receives invalid as true", () => {
        expect(received(ROOT, FieldRoot)).toMatchObject({ props: { invalid: true } })
      })

      it("the error is ui-sdk's FieldError, which shows Enter a valid email.", () => {
        expect(received(ERROR, FieldError)).toBeDefined()
        expect(one(ERROR)!.textContent).toBe('Enter a valid email.')
      })

      it('it is under the control', () => {
        expect(one(CONTAINER)!.nextElementSibling).toBe(one(ERROR))
      })
    })

    describe('with error and description', () => {
      it('both show, the error after the description', async () => {
        await render(Field, { props: { error, description } })
        expect([...one(ROOT)!.children]).toEqual([one(CONTAINER), one(DESCRIPTION), one(ERROR)])
      })
    })

    describe("with error over the browser's message", () => {
      it("the error shows Enter a valid email., not the browser's message", async () => {
        const value = ref<string | boolean>(true)
        await render(() => viewRequired({ error: value.value }))
        expect(browserMessage()).not.toBe('')
        await expect.poll(() => one(ERROR)?.textContent).toBe(browserMessage())

        value.value = error

        await expect.poll(() => one(ERROR)?.textContent).toBe('Enter a valid email.')
      })
    })

    describe('with error true', () => {
      beforeEach(async () => {
        await render(() => (
          <Field error={true}>
            <input />
          </Field>
        ))
      })

      it("ui-sdk's Field receives invalid as true", () => {
        expect(received(ROOT, FieldRoot)).toMatchObject({ props: { invalid: true } })
      })

      it('the error has no text', () => {
        expect(one(ERROR)!.textContent).toBe('')
      })
    })

    describe("with error true and a browser's message", () => {
      it("the error shows the browser's message", async () => {
        await render(() => viewRequired({ error: true }))
        expect(browserMessage()).not.toBe('')
        await expect.poll(() => one(ERROR)?.textContent).toBe(browserMessage())
      })
    })

    describe('with error empty', () => {
      it.each(['', false])("ui-sdk's Field receives invalid as false with %j", async (value) => {
        await render(Field, { props: { error: value } })
        expect(received(ROOT, FieldRoot)).toMatchObject({ props: { invalid: false } })
      })
    })

    describe('with error not given', () => {
      it("ui-sdk's Field receives no invalid", async () => {
        await render(Field)
        expect(received(ROOT, FieldRoot)!.props.invalid).toBeUndefined()
      })
    })
  })

  describe('Prop name', () => {
    describe('with name', () => {
      it("ui-sdk's Field receives it", async () => {
        await render(Field, { props: { name: 'email' } })
        expect(received(ROOT, FieldRoot)).toMatchObject({ props: { name: 'email' } })
      })

      it('a native control in the default slot takes it', async () => {
        const html = await serverHtml(() => (
          <Field name="email">
            <input />
          </Field>
        ))
        expect(html.querySelector('input')).toHaveAttribute('name', 'email')
      })
    })

    describe("with name and the control's own name", () => {
      it("the control has the field's", async () => {
        await render(() => (
          <Field name="email">
            <input data-testid="control" name="contact" />
          </Field>
        ))
        expect(one(CONTROL)).toHaveAttribute('name', 'email')
      })
    })

    describe("with name empty and the control's own name", () => {
      const viewContact = (name?: string) => (
        <Field name={name}>
          <input data-testid="control" name="contact" />
        </Field>
      )

      it.each(['', undefined])("ui-sdk's Field receives no name with %j", async (name) => {
        await render(() => viewContact(name))
        expect(received(ROOT, FieldRoot)!.props.name).toBeUndefined()
      })

      it.each(['', undefined])('the control keeps its own with %j', async (name) => {
        await render(() => viewContact(name))
        expect(one(CONTROL)).toHaveAttribute('name', 'contact')
      })
    })
  })

  describe('Prop disabled', () => {
    describe('with disabled', () => {
      it("ui-sdk's Field receives it", async () => {
        await render(Field, { props: { disabled: true } })
        expect(received(ROOT, FieldRoot)).toMatchObject({ props: { disabled: true } })
      })
    })
  })

  describe('Prop size', () => {
    describe('with size unknown', () => {
      it.each(['xxl', undefined])('it looks like md with %s', async (size) => {
        const unknown = (await render(viewTexts({ size }))).container
        const md = (await render(viewTexts({ size: 'md' }))).container
        expect(unknown.innerHTML).toBe(md.innerHTML)
      })
    })

    describe('with size and a control', () => {
      it('the input looks like one with size xl', async () => {
        const alone = (await render(Input, { props: { size: 'xl' } })).container
        const inside = (
          await render(() => (
            <Field size="xl">
              <Input />
            </Field>
          ))
        ).container
        expect(look(inside.querySelector(INPUT)!)).toEqual(look(alone.querySelector(INPUT)!))
      })
    })
  })

  describe('Slot default', () => {
    describe('with default slot', () => {
      it('the slot content shows in a container, between the header and the description', async () => {
        await render(() => (
          <Field label={label} description={description}>
            <b>Slot</b>
          </Field>
        ))
        expect(one(CONTAINER)!.innerHTML).toBe('<b>Slot</b>')
        expect([...one(ROOT)!.children]).toEqual([one(HEADER), one(CONTAINER), one(DESCRIPTION)])
      })
    })

    describe.each(['input', 'select', 'textarea', 'button'])(
      'with default slot of a native control: %s',
      (tag) => {
        const onClick = vi.fn()

        const view = () => (
          <Field label={label} description={description} error={error}>
            {{ default: () => h(tag, { 'data-testid': 'control', title: 'own-title', onClick }) }}
          </Field>
        )

        beforeEach(() => {
          onClick.mockClear()
        })

        it("the server's HTML already ties it to the field", async () => {
          const html = await serverHtml(view)
          const control = html.querySelector(CONTROL)!
          const labelNode = html.querySelector<HTMLLabelElement>(LABEL)!
          const descriptionId = html.querySelector(DESCRIPTION)!.id
          const errorId = html.querySelector(ERROR)!.id

          expect(control.id).not.toBe('')
          expect(control.id).toBe(labelNode.htmlFor)
          expect(control).toHaveAttribute('aria-labelledby', labelNode.id)
          expect(control).toHaveAttribute('aria-describedby', `${descriptionId} ${errorId}`)
          expect(control).toHaveAttribute('aria-invalid', 'true')
        })

        it('it keeps its own attributes and listeners', async () => {
          await render(view)
          expect(one(CONTROL)).toHaveAttribute('title', 'own-title')

          const control = one(CONTROL) as HTMLElement
          control.click()

          expect(onClick).toHaveBeenCalledTimes(1)
        })
      },
    )

    describe('with default slot of a native control with a template ref', () => {
      it('the ref receives the input', async () => {
        const control = ref<HTMLInputElement>()
        await render(() => (
          <Field label={label}>
            <input data-testid="control" ref={control} />
          </Field>
        ))
        expect(control.value).toBe(one(CONTROL))
      })
    })

    describe('with default slot of several native controls', () => {
      let inputs: HTMLInputElement[]

      beforeEach(async () => {
        const html = await serverHtml(() => (
          <Field label={label} name="email">
            <input type="hidden" name="token" />
            <input name="first" />
            <input name="second" />
          </Field>
        ))
        inputs = [...html.querySelectorAll('input')]
      })

      it('only the first text input is tied to the field', () => {
        expect(inputs.map((input) => input.hasAttribute('aria-labelledby'))).toEqual([
          false,
          true,
          false,
        ])
      })

      it('the hidden input and the second text input keep their own name', () => {
        expect(inputs[0]).toHaveAttribute('name', 'token')
        expect(inputs[2]).toHaveAttribute('name', 'second')
      })
    })

    describe('with default slot of a native control inside another element', () => {
      it("the server's HTML has it as given, with nothing from the field", async () => {
        const html = await serverHtml(() => (
          <Field label={label} name="email">
            <div data-testid="control">
              <input name="contact" />
            </div>
          </Field>
        ))
        expect(html.querySelector(CONTROL)!.innerHTML).toBe('<input name="contact">')
      })
    })
  })

  describe('Slot label', () => {
    describe('with label slot', () => {
      it.each<FieldProps>([{ label }, { label: undefined }])(
        'the slot content shows in the label, in place of its text, with label $label',
        async (props) => {
          await render(() => <Field {...props}>{{ label: () => <b>Slot</b> }}</Field>)
          expect(one(LABEL)!.innerHTML).toBe('<b>Slot</b>')
        },
      )
    })
  })

  describe('Slot hint', () => {
    describe('with hint slot', () => {
      it.each<FieldProps>([{ hint }, { hint: undefined }])(
        'the slot content shows in the hint, in place of its text, with hint $hint',
        async (props) => {
          await render(() => <Field {...props}>{{ hint: () => <b>Slot</b> }}</Field>)
          expect(one(HINT)!.innerHTML).toBe('<b>Slot</b>')
        },
      )
    })
  })

  describe('Slot description', () => {
    describe('with description slot', () => {
      it.each<FieldProps>([{ description }, { description: undefined }])(
        'the slot content shows in the description, in place of its text, with description $description',
        async (props) => {
          await render(() => <Field {...props}>{{ description: () => <b>Slot</b> }}</Field>)
          expect(one(DESCRIPTION)!.innerHTML).toBe('<b>Slot</b>')
        },
      )
    })
  })

  describe('Slot error', () => {
    let messages: string[]

    const viewErrorSlot = (props: FieldProps) => (
      <Field {...props}>
        {{
          default: () => <input data-testid="control" required />,
          error: ({ message }: { message: string }) => {
            messages.push(message)
            return <b data-testid="slot">Slot</b>
          },
        }}
      </Field>
    )

    beforeEach(() => {
      messages = []
    })

    describe('with error slot', () => {
      beforeEach(async () => {
        await render(() => viewErrorSlot({ error }))
      })

      it('the slot content shows in the error, in place of its text', () => {
        expect(one(ERROR)!.innerHTML).toBe('<b data-testid="slot">Slot</b>')
      })

      it('it receives message, Enter a valid email.', () => {
        expect(messages.at(-1)).toBe('Enter a valid email.')
      })
    })

    describe("with error slot and a browser's message", () => {
      it("it receives the browser's message in message", async () => {
        await render(() => viewErrorSlot({ error: true }))
        expect(browserMessage()).not.toBe('')
        await expect.poll(() => messages.at(-1)).toBe(browserMessage())
      })
    })

    describe('with error slot and no error', () => {
      it('the slot content does not show', async () => {
        await render(() => viewErrorSlot({ error: '' }))
        expect(one(ROOT)).not.toBeNull()
        expect(one('[data-testid="slot"]')).toBeNull()
      })
    })
  })
})
