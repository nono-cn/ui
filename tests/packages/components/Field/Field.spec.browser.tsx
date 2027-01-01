import { beforeEach, describe, expect, it, vi } from 'vitest'
import { render } from 'vitest-browser-vue'
import { userEvent } from 'vitest/browser'
import { h, ref } from 'vue'
import { FieldDescription, FieldError, FieldLabel, Field as FieldRoot } from '@ui-sdk/vue/field'
import {
  Checkbox,
  Field,
  fieldIndicators,
  fieldUiExclude,
  Input,
  themeColors,
  type FieldErrorItem,
  type FieldIndicator,
  type FieldProps,
  type FieldSize,
} from '@nono/ui'
import { customTokens, expectFill, expectTokens } from '@test/shared/colors'
import { all, one } from '@test/shared/dom'
import { reactivityTests } from '@test/shared/reactivity'
import { received } from '@test/shared/received'
import { forceStates } from '@test/shared/states'
import {
  alpha,
  boxOf,
  color,
  expectCenteredRow,
  expectFullWidth,
  expectStyle,
  radius,
  spacing,
  text,
  topmostAt,
  weight,
} from '@test/shared/styles'
import { attrsTests, uiTests } from '@test/shared/ui'

const ROOT = '[data-ui="field-root"]'
const BODY = '[data-ui="field-body"]'
const HEADER = '[data-ui="field-header"]'
const LABEL = '[data-ui="field-label"]'
const HINT = '[data-ui="field-hint"]'
const CONTAINER = '[data-ui="field-container"]'
const DESCRIPTION = '[data-ui="field-description"]'
const ERROR = '[data-ui="field-error"]'
const CONTROL = '[data-testid="control"]'
const INPUT = '[data-ui="input-root"]'
const CHECKBOX = '[data-ui="checkbox-root"]'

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
      nodes: ['root', 'body', 'header', 'label', 'hint', 'description', 'container', 'error'],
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
      changes: { size: ['xs', 'xl'], color: ['info', 'success'] },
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

      it('it is a full-width grid', () => {
        expect(one(ROOT)).toHaveStyle({ display: 'grid' })
        expectFullWidth(ROOT)
      })

      it('what it holds is a little apart', () => {
        expectStyle(ROOT, { gap: spacing(1.5) })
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
        expect(one(BODY)!.firstElementChild).toBe(one(HEADER))
      })

      it("its text can't be selected", () => {
        expect(one(LABEL)).toHaveStyle({ userSelect: 'none' })
      })

      it('it is semibold', () => {
        expectStyle(LABEL, { fontWeight: weight('semibold') })
      })

      it('it is in the foreground color', () => {
        expectStyle(LABEL, { color: color('foreground') })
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
        expectStyle(DESCRIPTION, { color: color('muted-foreground') })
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
        expectStyle(HINT, { color: color('muted-foreground') })
      })

      it('what the header holds sits in a row, centered vertically and a little apart', () => {
        ;(one(HEADER) as HTMLElement).style.height = '10rem'
        expectCenteredRow(HEADER, [LABEL, HINT])
        expectStyle(HEADER, { gap: spacing(2) })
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
        expect(one(BODY)!.nextElementSibling).toBe(one(ERROR))
      })

      it('it is in the error color', () => {
        expectStyle(ERROR, { color: color('error') })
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
        expect([...one(BODY)!.children]).toEqual([one(CONTAINER), one(DESCRIPTION)])
        expect([...one(ROOT)!.children]).toEqual([one(BODY), one(ERROR)])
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

  describe('Prop variant', () => {
    const onCheckedChange = vi.fn()

    const renderCard = (
      props: Record<string, unknown> = {},
      control: Record<string, unknown> = {},
    ) => {
      onCheckedChange.mockClear()
      return render(() => (
        <Field variant="card" label={label} description={description} {...props}>
          <Checkbox onCheckedChange={onCheckedChange} {...control} />
        </Field>
      ))
    }

    const hover = async () => {
      one(BODY)!.setAttribute('data-force', 'hover')
      await forceStates()
    }

    const press = async (x: number, y: number) => {
      const root = boxOf(ROOT)
      await userEvent.click(one(ROOT)!, { position: { x: x - root.left, y: y - root.top } })
    }

    describe('with variant list', () => {
      it('the header, the control and the description are in a div that draws no box', async () => {
        await render(viewField({ variant: 'list' }))
        expect(one(BODY)!.tagName).toBe('DIV')
        expect([...one(BODY)!.children]).toEqual([one(HEADER), one(CONTAINER), one(DESCRIPTION)])
        expect(one(BODY)).toHaveStyle({ display: 'contents' })
      })
    })

    describe('with variant card', () => {
      it('the header, the control and the description are in the card, a div', async () => {
        await renderCard()
        expect(one(BODY)!.tagName).toBe('DIV')
        expect([...one(BODY)!.children]).toEqual([one(HEADER), one(CONTAINER), one(DESCRIPTION)])
      })

      it('the errors are under the card, outside it, and pressing them does not reach the control', async () => {
        await renderCard({ invalid: true, errors })
        expect(one(BODY)!.contains(one(ERROR))).toBe(false)
        const { left, top, height } = boxOf(ERROR)
        expect(top).toBeGreaterThanOrEqual(boxOf(BODY).bottom)
        await press(left + 10, top + height / 2)
        expect(onCheckedChange).not.toHaveBeenCalled()
      })

      it('pressing the description reaches the control, once', async () => {
        await renderCard()
        const { left, top, height } = boxOf(DESCRIPTION)
        await press(left + 10, top + height / 2)
        expect(onCheckedChange).toHaveBeenCalledOnce()
      })

      it('pressing the empty space next to the control reaches the control, once', async () => {
        await renderCard()
        const { top, height } = boxOf(CONTAINER)
        await press(boxOf(CHECKBOX).right + 20, top + height / 2)
        expect(onCheckedChange).toHaveBeenCalledOnce()
      })

      it('pressing the padding of the card reaches the control, once', async () => {
        await renderCard()
        const { right, bottom } = boxOf(BODY)
        await press(right - 6, bottom - 6)
        expect(onCheckedChange).toHaveBeenCalledOnce()
      })

      it('pressing the border of the card reaches the control, once', async () => {
        await renderCard()
        const { left, top, height } = boxOf(BODY)
        await press(left, top + height / 2)
        expect(onCheckedChange).toHaveBeenCalledOnce()
      })

      it('the control receives its own presses, not the card', async () => {
        await renderCard()
        expect(topmostAt(CHECKBOX)).toBe(one(CHECKBOX))
      })

      it('what it holds is a little apart', async () => {
        await renderCard()
        expectStyle(BODY, { rowGap: spacing(1.5) })
      })

      it('it has a border in the border color', async () => {
        await renderCard()
        expect(one(BODY)).toHaveStyle({ borderStyle: 'solid', borderWidth: '1px' })
        expectStyle(BODY, { borderColor: color('border') })
      })

      it('it has rounded corners', async () => {
        await renderCard()
        expectStyle(BODY, { borderRadius: radius('lg') })
      })

      it('it has no background, and a muted one on hover', async () => {
        await renderCard()
        expectStyle(BODY, { backgroundColor: 'transparent' })
        await hover()
        expectStyle(BODY, { backgroundColor: alpha('--muted', 50) })
      })

      it('its colors change smoothly', async () => {
        await renderCard()
        expect(one(BODY)).toHaveStyle({ transitionProperty: 'background-color, border-color' })
      })

      it('it has a pointer cursor, its label too', async () => {
        await renderCard()
        expect(one(BODY)).toHaveStyle({ cursor: 'pointer' })
        expect(one(LABEL)).toHaveStyle({ cursor: 'pointer' })
      })
    })

    describe('with variant card and size', () => {
      it.each<{ size: FieldSize; padding: number }>([
        { size: 'xs', padding: 2.5 },
        { size: 'sm', padding: 3 },
        { size: 'md', padding: 3.5 },
        { size: 'lg', padding: 4 },
        { size: 'xl', padding: 4.5 },
      ])('its padding grows with the size, with $size', async ({ size, padding }) => {
        await renderCard({ size })
        expectStyle(BODY, { padding: spacing(padding) })
      })
    })

    describe('with variant card and orientation horizontal', () => {
      beforeEach(async () => {
        await renderCard({ orientation: 'horizontal', invalid: true, errors })
      })

      it('the control is next to the label, a little apart, inside the card', () => {
        expect(boxOf(CHECKBOX).left).toBeGreaterThan(boxOf(BODY).left)
        expect(boxOf(LABEL).left).toBeGreaterThan(boxOf(CHECKBOX).right)
        expect(boxOf(CHECKBOX).top).toBeLessThan(boxOf(LABEL).bottom)
        expectStyle(BODY, { columnGap: spacing(2) })
      })

      it('the texts take the space the control leaves', () => {
        expect(boxOf(CONTAINER).width).toBeCloseTo(boxOf(CHECKBOX).width, 1)
      })

      it('the errors start at the edge of the card, not under the label', () => {
        expect(boxOf(ERROR).left).toBeCloseTo(boxOf(BODY).left, 1)
      })
    })

    describe('with variant card and a checked control', () => {
      describe.each([true, 'indeterminate'])('with modelValue %s', (modelValue) => {
        beforeEach(async () => {
          await renderCard({}, { modelValue })
        })

        it('its border is in the text tone of the color', () => {
          expectStyle(BODY, { borderColor: 'var(--field-color-text)' })
        })

        it('its background is the color at 10%, on hover too', async () => {
          expectStyle(BODY, { backgroundColor: alpha('--field-color', 10) })
          await hover()
          expectStyle(BODY, { backgroundColor: alpha('--field-color', 10) })
        })
      })
    })

    describe('with variant card and invalid', () => {
      it.each([false, true])(
        'its border is in the error color, with its control checked %s',
        async (modelValue) => {
          await renderCard({ invalid: true }, { modelValue })
          expectStyle(BODY, { borderColor: color('error') })
        },
      )
    })

    describe('with variant card and a disabled control', () => {
      describe.each([
        { by: 'the field', field: { disabled: true }, control: {} },
        { by: 'itself', field: {}, control: { disabled: true } },
      ])('disabled by $by', ({ field, control }) => {
        beforeEach(async () => {
          await renderCard(field, control)
        })

        it('it has a not-allowed cursor', () => {
          expect(one(BODY)).toHaveStyle({ cursor: 'not-allowed' })
        })

        it('it has no background on hover', async () => {
          await hover()
          expectStyle(BODY, { backgroundColor: 'transparent' })
        })
      })
    })

    describe('with variant card and a read-only control', () => {
      beforeEach(async () => {
        await renderCard({}, { readOnly: true })
      })

      it('it has the default cursor', () => {
        expect(one(BODY)).toHaveStyle({ cursor: 'default' })
      })

      it('it has no background on hover', async () => {
        await hover()
        expectStyle(BODY, { backgroundColor: 'transparent' })
      })
    })

    describe('with variant card and a control both disabled and read-only', () => {
      it('it has a not-allowed cursor', async () => {
        await renderCard({}, { disabled: true, readOnly: true })
        expect(one(BODY)).toHaveStyle({ cursor: 'not-allowed' })
      })
    })

    describe('with variant card and a link or a button', () => {
      describe.each([
        { slot: 'label', tag: 'a' },
        { slot: 'label', tag: 'button' },
        { slot: 'description', tag: 'a' },
        { slot: 'description', tag: 'button' },
      ])('$tag in the $slot', ({ slot, tag }) => {
        const onPress = vi.fn()

        beforeEach(async () => {
          onPress.mockClear()
          onCheckedChange.mockClear()
          await render(() => (
            <Field variant="card" label={label}>
              {{
                default: () => <Checkbox onCheckedChange={onCheckedChange} />,
                [slot]: () =>
                  h(tag, { href: '#terms', 'data-testid': 'link', onClick: onPress }, 'Terms'),
              }}
            </Field>
          ))
          await userEvent.click(one('[data-testid="link"]')!)
        })

        it('the link or the button receives the press', () => {
          expect(onPress).toHaveBeenCalledOnce()
        })

        it('the control does not change', () => {
          expect(onCheckedChange).not.toHaveBeenCalled()
        })
      })
    })

    describe('with variant unknown', () => {
      it.each(['table', undefined])('it looks like list with %s', async (variant) => {
        const unknown = (await render(viewTexts({ variant }))).container
        const list = (await render(viewTexts({ variant: 'list' }))).container
        expect(unknown.innerHTML).toBe(list.innerHTML)
      })
    })
  })

  describe('Prop color', () => {
    describe.each(themeColors)('with color %s', (color) => {
      it(`it uses the --${color} tokens`, async () => {
        await render(viewField({ color }))
        expectTokens(one(ROOT)!, 'field', color)
      })
    })

    describe('with color custom token', () => {
      it('it uses --custom, --custom-foreground and --custom-text', async () => {
        await render(() => <div style={customTokens}>{viewField({ color: 'custom' })}</div>)
        expectTokens(one(ROOT)!, 'field', 'custom')
      })
    })

    describe('with color unknown', () => {
      it.each([undefined, '', '#db2777', 'missing'])(
        'it looks like primary with %j',
        async (color) => {
          await render(viewField({ color }))
          expectFill(one(ROOT)!, 'field', 'primary')
        },
      )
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
  })

  describe('Prop orientation', () => {
    const middle = ({ top, height }: DOMRect) => top + height / 2

    describe('with orientation vertical', () => {
      it('the header, the control, the description and the errors are one under the other, in that order', async () => {
        await render(viewField({ orientation: 'vertical' }))
        const boxes = [HEADER, CONTAINER, DESCRIPTION, ERROR].map(boxOf)
        boxes.slice(1).forEach((box, index) => {
          expect(box.top).toBeGreaterThanOrEqual(boxes[index]!.bottom)
        })
      })
    })

    describe('with orientation vertical and indicator', () => {
      it('it looks like one without indicator', async () => {
        const given = (await render(viewTexts({ orientation: 'vertical', indicator: 'end' })))
          .container
        const without = (await render(viewTexts({ orientation: 'vertical' }))).container
        expect(given.innerHTML).toBe(without.innerHTML)
      })
    })

    describe.each<{ indicator: FieldIndicator; place: string }>([
      { indicator: 'start', place: 'before' },
      { indicator: 'end', place: 'after' },
    ])('with orientation horizontal and indicator $indicator', ({ indicator, place }) => {
      const onCheckedChange = vi.fn()

      const gap = () => {
        const [control, text] = [boxOf(CONTAINER), boxOf(LABEL)]
        return indicator === 'start' ? [control.right, text.left] : [text.right, control.left]
      }

      beforeEach(async () => {
        onCheckedChange.mockClear()
        await render(() => (
          <Field
            label={label}
            description={description}
            invalid
            errors={errors}
            orientation="horizontal"
            indicator={indicator}
          >
            <Checkbox onCheckedChange={onCheckedChange} />
          </Field>
        ))
      })

      it(`the control is ${place} the label, a little apart`, () => {
        const [from, to] = gap()
        expect(to).toBeGreaterThan(from!)
        expectStyle(ROOT, { columnGap: spacing(2) })
      })

      it('the control is centered on the label', () => {
        expect(middle(boxOf(CHECKBOX))).toBeCloseTo(middle(boxOf(LABEL)), 1)
      })

      it('the description and the errors are under the label, aligned with it', () => {
        expect(boxOf(DESCRIPTION).top).toBeGreaterThanOrEqual(boxOf(LABEL).bottom)
        expect(boxOf(ERROR).top).toBeGreaterThanOrEqual(boxOf(DESCRIPTION).bottom)
        expect(boxOf(DESCRIPTION).left).toBeCloseTo(boxOf(LABEL).left, 1)
        expect(boxOf(ERROR).left).toBeCloseTo(boxOf(LABEL).left, 1)
      })

      it('the texts take the space the control leaves', () => {
        const [from, to] = gap()
        const space = boxOf(ROOT).width - boxOf(CHECKBOX).width - (to! - from!)
        for (const selector of [HEADER, LABEL, DESCRIPTION, ERROR]) {
          expect(boxOf(selector).width).toBeCloseTo(space, 1)
        }
      })

      it('pressing the space between the control and the label reaches the control, once', async () => {
        const root = boxOf(ROOT)
        const [from, to] = gap()
        const position = { x: (from! + to!) / 2 - root.left, y: middle(boxOf(LABEL)) - root.top }
        await userEvent.click(one(ROOT)!, { position })
        expect(onCheckedChange).toHaveBeenCalledOnce()
      })
    })

    describe('with orientation horizontal and a label of several lines', () => {
      describe.each(fieldIndicators)('with indicator %s', (indicator) => {
        it.each(sizes)(
          'the control is centered on its first line, with size $size',
          async ({ size }) => {
            await render(() => (
              <Field
                label={description}
                orientation="horizontal"
                indicator={indicator}
                size={size}
                style="width: 8rem"
              >
                <Checkbox />
              </Field>
            ))
            const line = parseFloat(getComputedStyle(one(LABEL)!).lineHeight)
            expect(boxOf(LABEL).height).toBeGreaterThan(line * 1.5)
            expect(middle(boxOf(CHECKBOX))).toBeCloseTo(boxOf(LABEL).top + line / 2, 1)
          },
        )
      })
    })

    describe('with orientation horizontal and a tall control', () => {
      it.each(fieldIndicators)(
        'the header is centered on the control, with indicator %s',
        async (indicator) => {
          await render(() => (
            <Field label={label} orientation="horizontal" indicator={indicator}>
              <Input size="xl" />
            </Field>
          ))
          expect(boxOf(INPUT).height).toBeGreaterThan(boxOf(HEADER).height)
          expect(middle(boxOf(HEADER))).toBeCloseTo(middle(boxOf(INPUT)), 1)
        },
      )
    })

    describe('with orientation unknown', () => {
      it.each(['diagonal', undefined])('it looks like vertical with %s', async (orientation) => {
        const unknown = (await render(viewTexts({ orientation }))).container
        const vertical = (await render(viewTexts({ orientation: 'vertical' }))).container
        expect(unknown.innerHTML).toBe(vertical.innerHTML)
      })
    })

    describe('with indicator unknown', () => {
      it.each(['top', undefined])('it looks like start with %s', async (indicator) => {
        const horizontal = { orientation: 'horizontal' }
        const unknown = (await render(viewTexts({ ...horizontal, indicator }))).container
        const start = (await render(viewTexts({ ...horizontal, indicator: 'start' }))).container
        expect(unknown.innerHTML).toBe(start.innerHTML)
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
        expect([...one(BODY)!.children]).toEqual([one(HEADER), one(CONTAINER), one(DESCRIPTION)])
      })

      it('the container is the reference for what is positioned inside it', async () => {
        await render(viewField())
        expect(one(CONTAINER)).toHaveStyle({ position: 'relative' })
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
        await render(() => <Field>{{ label: () => [<b>Icon</b>, <span>Email</span>] }}</Field>)
        ;(one(LABEL) as HTMLElement).style.height = '10rem'
        expectCenteredRow(LABEL, [`${LABEL} > b`, `${LABEL} > span`])
        expectStyle(LABEL, { gap: spacing(2) })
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
