import { beforeEach, describe, expect, it } from 'vitest'
import { render } from 'vitest-browser-vue'
import { ref } from 'vue'
import { FieldDescription, FieldError, FieldLabel, Field as FieldRoot } from '@ui-sdk/vue/field'
import {
  Field,
  fieldUiExclude,
  Input,
  type FieldErrorItem,
  type FieldProps,
  type FieldSize,
} from '@nono/ui'
import { all, one } from '@test/shared/dom'
import { look } from '@test/shared/looks'
import { reactivityTests } from '@test/shared/reactivity'
import { received } from '@test/shared/received'
import {
  expectCenteredRow,
  expectCovers,
  expectStyle,
  spacing,
  text,
  weight,
} from '@test/shared/styles'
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
const errors = [{ message: 'Enter a valid email.' }]
const severalErrors = [...errors, { message: 'It is already taken.' }]

const viewField = (props: Record<string, unknown> = {}) => (
  <Field label={label} hint={hint} description={description} invalid errors={errors} {...props}>
    <input />
  </Field>
)

const viewTexts = (props: Record<string, unknown>) => (
  <Field label={label} hint={hint} description={description} invalid errors={errors} {...props} />
)

const viewRequired = (props: FieldProps) => (
  <Field {...props}>
    <input data-testid="control" required />
  </Field>
)

const texts = (selector: string) => all(selector).map((node) => node.textContent)

const browserMessage = () => (one(CONTROL) as HTMLInputElement).validationMessage

const boxOf = (selector: string) => one(selector)!.getBoundingClientRect()

const setStyle = (selector: string, style: string) => one(selector)!.setAttribute('style', style)

const sizes: { size: FieldSize; fact: string; fontSize: string }[] = [
  { size: 'xs', fact: 'its texts are extra small', fontSize: text('xs') },
  { size: 'sm', fact: 'its texts are extra small', fontSize: text('xs') },
  { size: 'md', fact: 'its texts are small', fontSize: text('sm') },
  { size: 'lg', fact: 'its texts are small', fontSize: text('sm') },
  { size: 'xl', fact: 'its texts are base size', fontSize: text('base') },
]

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
      beforeEach(async () => {
        await render(viewField())
      })

      it("its root is ui-sdk's Field", () => {
        expect(received(ROOT, FieldRoot)).toBeDefined()
      })

      it('it is a full-width column', () => {
        const column = 'display: flex; flex-direction: column; align-items: start; width: 20rem'
        one(ROOT)!.parentElement!.setAttribute('style', column)
        expectStyle(ROOT, { width: '100%' })

        const boxes = [HEADER, CONTAINER, DESCRIPTION, ERROR].map(boxOf)
        boxes.slice(1).forEach((box, index) => {
          expect(box.top).toBeGreaterThanOrEqual(boxes[index]!.bottom)
        })
      })

      it('what it holds is a little apart', () => {
        expectStyle(ROOT, { rowGap: spacing(1.5) })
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

      it('it is in a header, a div that is the first thing in the field', () => {
        expect(one(HEADER)!.tagName).toBe('DIV')
        expect(one(LABEL)!.parentElement).toBe(one(HEADER))
        expect(one(ROOT)!.firstElementChild).toBe(one(HEADER))
      })

      it("its text can't be selected", () => {
        expect(one(LABEL)).toHaveStyle({ userSelect: 'none' })
      })

      it('it is semibold', () => {
        expectStyle(LABEL, { fontWeight: weight('semibold') })
      })

      it('it is in the foreground color', () => {
        expectStyle(LABEL, { color: 'var(--foreground)' })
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

      it('it is muted', () => {
        expectStyle(DESCRIPTION, { color: 'var(--muted-foreground)' })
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

      it('the header shows Optional after the label, in a span', () => {
        expect([...one(HEADER)!.children]).toEqual([one(LABEL), one(HINT)])
        expect(one(HINT)!.tagName).toBe('SPAN')
        expect(one(HINT)!.textContent).toBe('Optional')
      })

      it('the control is not described by it', () => {
        expect(one(CONTROL)).not.toHaveAccessibleDescription()
      })

      it('it is at the end of the row', () => {
        expect(boxOf(HINT).right).toBeCloseTo(boxOf(HEADER).right, 1)
      })

      it('it is muted', () => {
        expectStyle(HINT, { color: 'var(--muted-foreground)' })
      })

      it('what the header holds sits in a row, centered vertically and a little apart', () => {
        // With a height of their own: stretched to the header, they would look centered too.
        setStyle(HEADER, 'height: 10rem')
        setStyle(LABEL, 'height: 2rem')
        setStyle(HINT, 'height: 1rem')
        expectCenteredRow(HEADER, [LABEL, HINT])
        expectStyle(HEADER, { columnGap: spacing(2) })
      })
    })

    describe('with hint and label empty', () => {
      it.each(['', undefined])('the header shows only the hint with label %j', async (value) => {
        await render(Field, { props: { hint, label: value } })
        expect([...one(HEADER)!.children]).toEqual([one(HINT)])
      })

      it('the hint is still at the end of the row', async () => {
        await render(Field, { props: { hint } })
        expect(boxOf(HINT).left).toBeGreaterThan(boxOf(HEADER).left)
        expect(boxOf(HINT).right).toBeCloseTo(boxOf(HEADER).right, 1)
      })
    })

    describe('with hint empty', () => {
      it.each(['', undefined])('the header shows only the label with %j', async (value) => {
        await render(Field, { props: { hint: value, label } })
        expect([...one(HEADER)!.children]).toEqual([one(LABEL)])
      })
    })
  })

  describe('Prop invalid', () => {
    describe('with invalid', () => {
      it("ui-sdk's Field receives it", async () => {
        await render(Field, { props: { invalid: true } })
        expect(received(ROOT, FieldRoot)).toMatchObject({ props: { invalid: true } })
      })
    })

    describe('with invalid not given', () => {
      it("ui-sdk's Field receives no invalid", async () => {
        await render(Field)
        expect(received(ROOT, FieldRoot)!.props.invalid).toBeUndefined()
      })
    })
  })

  describe('Prop errors', () => {
    describe('with errors', () => {
      beforeEach(async () => {
        await render(Field, { props: { invalid: true, errors } })
      })

      it("the error is ui-sdk's FieldError, which shows Enter a valid email.", () => {
        expect(received(ERROR, FieldError)).toBeDefined()
        expect(texts(ERROR)).toEqual(['Enter a valid email.'])
      })

      it('it is under the control', () => {
        expect(one(CONTAINER)!.nextElementSibling).toBe(one(ERROR))
      })

      it('it is in the error color', () => {
        expectStyle(ERROR, { color: 'var(--error)' })
      })
    })

    describe('with several errors', () => {
      it('both show, in their order', async () => {
        await render(Field, { props: { invalid: true, errors: severalErrors } })
        expect(texts(ERROR)).toEqual(['Enter a valid email.', 'It is already taken.'])
      })
    })

    describe('with errors and description', () => {
      it('both show, the error after the description', async () => {
        await render(Field, { props: { invalid: true, errors, description } })
        expect([...one(ROOT)!.children]).toEqual([one(CONTAINER), one(DESCRIPTION), one(ERROR)])
      })
    })

    describe('with errors and match', () => {
      it('its FieldError receives it', async () => {
        await render(Field, { props: { errors: [{ ...errors[0], match: true }] } })
        expect(received(ERROR, FieldError)).toMatchObject({ props: { match: true } })
      })
    })

    describe("with errors over the browser's message", () => {
      it("the error shows its message, not the browser's", async () => {
        const given = ref<FieldErrorItem[]>([])
        await render(() => viewRequired({ invalid: true, errors: given.value }))
        expect(browserMessage()).not.toBe('')
        await expect.poll(() => texts(ERROR)).toEqual([browserMessage()])

        given.value = errors

        await expect.poll(() => texts(ERROR)).toEqual(['Enter a valid email.'])
      })
    })

    describe('with errors and an empty message', () => {
      it('only the one with a message shows', async () => {
        await render(Field, { props: { invalid: true, errors: [{ message: '' }, ...errors] } })
        expect(texts(ERROR)).toEqual(['Enter a valid email.'])
      })
    })

    describe('with errors empty', () => {
      it.each<{ value?: FieldErrorItem[] }>([
        { value: [] },
        { value: undefined },
        { value: [{ message: '' }, { message: '' }] },
      ])("there is one error, which shows the browser's message, with %j", async ({ value }) => {
        await render(() => viewRequired({ invalid: true, errors: value }))
        expect(browserMessage()).not.toBe('')
        await expect.poll(() => texts(ERROR)).toEqual([browserMessage()])
      })

      it('its FieldError receives no match', async () => {
        await render(() => viewRequired({ invalid: true }))
        expect(received(ERROR, FieldError)).toBeDefined()
        expect(received(ERROR, FieldError)!.props.match).toBeUndefined()
      })
    })

    describe("with errors empty and no browser's message", () => {
      it.each<{ value?: FieldErrorItem[] }>([{ value: [] }, { value: undefined }])(
        'the error has no text and takes no space with %j',
        async ({ value }) => {
          await render(() => (
            <Field invalid errors={value}>
              <input />
            </Field>
          ))
          expect(texts(ERROR)).toEqual([''])
          expect(one(ERROR)).toHaveStyle({ display: 'none' })
        },
      )
    })
  })

  describe('Prop name', () => {
    describe('with name', () => {
      it("ui-sdk's Field receives it", async () => {
        await render(Field, { props: { name: 'email' } })
        expect(received(ROOT, FieldRoot)).toMatchObject({ props: { name: 'email' } })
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
    describe.each(sizes)('with size $size', ({ size, fact, fontSize }) => {
      it(fact, async () => {
        await render(viewField({ size }))
        for (const selector of [LABEL, HINT, DESCRIPTION, ERROR]) {
          expectStyle(selector, { fontSize })
        }
      })
    })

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
      it('the slot content shows in a container, a div between the header and the description', async () => {
        await render(() => (
          <Field label={label} description={description}>
            <b>Slot</b>
          </Field>
        ))
        expect(one(CONTAINER)!.innerHTML).toBe('<b>Slot</b>')
        expect(one(CONTAINER)!.tagName).toBe('DIV')
        expect([...one(ROOT)!.children]).toEqual([one(HEADER), one(CONTAINER), one(DESCRIPTION)])
      })

      it('the container is the reference for what is positioned inside it', async () => {
        await render(() => (
          <Field label={label} description={description}>
            <div style="height: 2rem" />
            <b data-testid="over" style="position: absolute; inset: 0" />
          </Field>
        ))
        expectCovers('[data-testid="over"]', CONTAINER)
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

      it('what the label holds sits in a row, centered vertically and a little apart', async () => {
        const viewLabel = () => [
          <b data-testid="tall" style="width: 1rem; height: 3rem" />,
          <b data-testid="short" style="width: 1rem; height: 1rem" />,
        ]
        await render(() => <Field>{{ label: viewLabel }}</Field>)
        expectCenteredRow(LABEL, ['[data-testid="tall"]', '[data-testid="short"]'])
        expectStyle(LABEL, { columnGap: spacing(2) })
      })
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

    const slot = '<b data-testid="slot">Slot</b>'

    const viewErrorSlot = (props: FieldProps, required = true) => (
      <Field {...props}>
        {{
          default: () => <input data-testid="control" required={required} />,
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
        await render(() => viewErrorSlot({ invalid: true, errors: severalErrors }))
      })

      it('the slot content shows in each error, in place of its text', () => {
        expect(all(ERROR).map((node) => node.innerHTML)).toEqual([slot, slot])
      })

      it('it receives the message of each', () => {
        expect([...new Set(messages)]).toEqual(['Enter a valid email.', 'It is already taken.'])
      })
    })

    describe("with error slot and a browser's message", () => {
      it("it receives the browser's message in message", async () => {
        await render(() => viewErrorSlot({ invalid: true }))
        expect(browserMessage()).not.toBe('')
        await expect.poll(() => messages.at(-1)).toBe(browserMessage())
      })
    })

    describe('with error slot and no message', () => {
      beforeEach(async () => {
        await render(() => viewErrorSlot({ invalid: true }, false))
      })

      it('the slot content shows in the error', () => {
        expect(all(ERROR).map((node) => node.innerHTML)).toEqual([slot])
        expect(one(ERROR)).toBeVisible()
      })

      it('it receives an empty message', () => {
        expect(browserMessage()).toBe('')
        expect(messages.at(-1)).toBe('')
      })
    })

    describe('with error slot and no error', () => {
      it('the slot content does not show', async () => {
        await render(() => viewErrorSlot({ errors }))
        expect(one(ROOT)).not.toBeNull()
        expect(one('[data-testid="slot"]')).toBeNull()
      })
    })
  })
})
