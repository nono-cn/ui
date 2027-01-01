import { beforeEach, describe, expect, it, onTestFinished, vi } from 'vitest'
import { render } from 'vitest-browser-vue'
import { userEvent } from 'vitest/browser'
import { Textarea as TextareaRoot } from '@ui-sdk/vue/textarea'
import { Field, Textarea, textareaUiExclude, themeColors, type TextareaSize } from '@nono/ui'
import { customTokens, expectFill, expectTokens } from '@test/shared/colors'
import { one } from '@test/shared/dom'
import { look } from '@test/shared/looks'
import { reactivityTests } from '@test/shared/reactivity'
import { received } from '@test/shared/received'
import { forceStates } from '@test/shared/states'
import {
  alpha,
  color,
  expectFullWidth,
  expectStyle,
  radius,
  spacing,
  text,
} from '@test/shared/styles'
import { attrsTests, uiTests } from '@test/shared/ui'

const ROOT = '[data-ui="textarea-root"]'

const defaultValue = 'Design systems'

const viewTextarea = (props: Record<string, unknown> = {}) => (
  <Textarea defaultValue={defaultValue} {...props} />
)

const rootLook = (container: Element) => look(container.querySelector(ROOT)!)

const focus = async () => {
  one(ROOT)!.setAttribute('data-force', 'focus')
  await forceStates()
}

type Line = [fact: string, styles: Parameters<typeof expectStyle>[1]]

const sizes: { size: TextareaSize; lines: Line[] }[] = [
  {
    size: 'xs',
    lines: [
      ['its minimum height is the shortest', { minHeight: spacing(12) }],
      ['its padding is the tightest', { paddingInline: spacing(2), paddingBlock: spacing(1) }],
      ['it has extra small text', { fontSize: text('xs') }],
    ],
  },
  {
    size: 'sm',
    lines: [
      ['its minimum height is short', { minHeight: spacing(14) }],
      ['its padding is small', { paddingInline: spacing(2.5), paddingBlock: spacing(1.5) }],
      ['it has small text', { fontSize: text('sm') }],
    ],
  },
  {
    size: 'md',
    lines: [
      ['its minimum height is medium', { minHeight: spacing(16) }],
      ['its padding is medium', { paddingInline: spacing(3), paddingBlock: spacing(2) }],
      ['it has base text', { fontSize: text('base') }],
    ],
  },
  {
    size: 'lg',
    lines: [
      ['its minimum height is tall', { minHeight: spacing(20) }],
      ['its padding is large', { paddingInline: spacing(3.5), paddingBlock: spacing(2.5) }],
      ['it has large text', { fontSize: text('lg') }],
    ],
  },
  {
    size: 'xl',
    lines: [
      ['its minimum height is the tallest', { minHeight: spacing(24) }],
      ['its padding is the widest', { paddingInline: spacing(4), paddingBlock: spacing(3) }],
      ['it has extra large text', { fontSize: text('xl') }],
    ],
  },
]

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
        await render(viewTextarea({ placeholder: 'Write a message' }))
      })

      it("its root is ui-sdk's Textarea", () => {
        expect(received(ROOT, TextareaRoot)).toBeDefined()
      })

      it('its rows are set to three', () => {
        expect(one(ROOT)).toHaveAttribute('rows', '3')
      })

      it('it is a full-width block', () => {
        expect(one(ROOT)).toHaveStyle({ display: 'block' })
        expectFullWidth(ROOT)
      })

      it('it has a border and rounded corners', () => {
        expect(one(ROOT)).toHaveStyle({ borderStyle: 'solid', borderWidth: '1px' })
        expectStyle(ROOT, { borderRadius: radius('md') })
      })

      it('its text is in the text color', () => {
        expectStyle(ROOT, { color: color('foreground') })
      })

      it('its placeholder is muted', () => {
        expectStyle(`${ROOT}::placeholder`, { color: color('muted-foreground') })
      })

      it('its colors change smoothly', () => {
        expect(one(ROOT)).toHaveStyle({
          transitionProperty: 'color, background-color, border-color, box-shadow',
        })
      })

      it('keyboard focus shows a border in the text tone', async () => {
        await focus()
        expectStyle(ROOT, { borderColor: 'var(--textarea-color-text)' })
      })

      it('keyboard focus shows a ring in the text tone at 30%, with no outline', async () => {
        await focus()
        expect(one(ROOT)).toHaveStyle({ outlineStyle: 'none' })
        expectStyle(ROOT, { boxShadow: `0 0 0 3px ${alpha('--textarea-color-text', 30)}` })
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
    describe('with variant outline', () => {
      beforeEach(async () => {
        await render(viewTextarea({ variant: 'outline' }))
      })

      it('it has a border in the input border color', () => {
        expectStyle(ROOT, { borderColor: color('input') })
      })

      it('it has no background in light mode', () => {
        expect(one(ROOT)).toHaveStyle({ backgroundColor: 'rgba(0, 0, 0, 0)' })
      })

      it('its background is the input border color at 30% in dark mode', () => {
        const page = document.documentElement
        page.setAttribute('data-color-scheme', 'dark')
        onTestFinished(() => page.removeAttribute('data-color-scheme'))
        expectStyle(ROOT, { backgroundColor: alpha('--input', 30) })
      })
    })

    describe('with variant soft', () => {
      beforeEach(async () => {
        await render(viewTextarea({ variant: 'soft' }))
      })

      it('it has no visible border', () => {
        expect(one(ROOT)).toHaveStyle({ borderColor: 'rgba(0, 0, 0, 0)' })
      })

      it('its background is muted at 50%', () => {
        expectStyle(ROOT, { backgroundColor: alpha('--muted', 50) })
      })

      it('its background is fully muted on keyboard focus', async () => {
        await focus()
        expectStyle(ROOT, { backgroundColor: color('muted') })
      })
    })

    describe('with variant subtle', () => {
      beforeEach(async () => {
        await render(viewTextarea({ variant: 'subtle' }))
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
        await render(viewTextarea({ variant: 'plain' }))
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
        const unknown = (await render(viewTextarea({ variant }))).container
        const outline = (await render(viewTextarea({ variant: 'outline' }))).container
        expect(unknown.innerHTML).toBe(outline.innerHTML)
      })
    })
  })

  describe('Prop color', () => {
    describe.each(themeColors)('with color %s', (color) => {
      it(`it uses the --${color} tokens`, async () => {
        await render(viewTextarea({ color }))
        expectTokens(one(ROOT)!, 'textarea', color)
      })
    })

    describe('with color custom token', () => {
      it('it uses --custom, --custom-foreground and --custom-text', async () => {
        await render(() => <div style={customTokens}>{viewTextarea({ color: 'custom' })}</div>)
        expectTokens(one(ROOT)!, 'textarea', 'custom')
      })
    })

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
    describe.each(sizes)('with size $size', ({ size, lines }) => {
      it.each(lines)('%s', async (_, styles) => {
        await render(viewTextarea({ size }))
        expectStyle(ROOT, styles)
      })
    })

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
      beforeEach(async () => {
        await render(Textarea, { props: { autoResize: true } })
      })

      it("ui-sdk's Textarea receives it", () => {
        expect(received(ROOT, TextareaRoot)).toMatchObject({ props: { autoResize: true } })
      })

      it('it has no resize handle', () => {
        expect(one(ROOT)).toHaveStyle({ resize: 'none' })
      })
    })

    describe('without autoResize', () => {
      it.each([false, undefined])(
        'it keeps the resize handle of the browser with %s',
        async (autoResize) => {
          await render(Textarea, { props: { autoResize } })
          expect(one(ROOT)).not.toHaveStyle({ resize: 'none' })
        },
      )
    })
  })

  describe('Prop highlight', () => {
    describe('with highlight', () => {
      it('its border is in the text tone', async () => {
        await render(viewTextarea({ highlight: true }))
        expectStyle(ROOT, { borderColor: 'var(--textarea-color-text)' })
      })
    })

    describe('with highlight and variant plain', () => {
      it('its border is in the text tone', async () => {
        await render(viewTextarea({ highlight: true, variant: 'plain' }))
        expectStyle(ROOT, { borderColor: 'var(--textarea-color-text)' })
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
      it("ui-sdk's Textarea receives it", async () => {
        await render(Textarea, { props: { readOnly: true } })
        expect(received(ROOT, TextareaRoot)).toMatchObject({ props: { readOnly: true } })
      })
    })

    describe('with readOnly not given', () => {
      it("ui-sdk's Textarea receives no readOnly", async () => {
        await render(Textarea)
        expect(received(ROOT, TextareaRoot)!.props.readOnly).toBeUndefined()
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

    describe('in field with color', () => {
      it('it uses the --success tokens', async () => {
        await render(() => (
          <Field color="success">
            <Textarea />
          </Field>
        ))
        expectTokens(one(ROOT)!, 'textarea', 'success')
      })
    })

    describe('in field with own color', () => {
      it('it uses the --info tokens', async () => {
        await render(() => (
          <Field color="success">
            <Textarea color="info" />
          </Field>
        ))
        expectTokens(one(ROOT)!, 'textarea', 'info')
      })
    })

    describe('in field disabled', () => {
      it('it looks like a textarea with disabled', async () => {
        await render(() => (
          <Field disabled>
            <Textarea />
          </Field>
        ))
        expect(one(ROOT)).toHaveStyle({ opacity: '0.5', cursor: 'not-allowed' })
      })
    })

    describe('in field invalid', () => {
      beforeEach(async () => {
        await render(() => (
          <Field invalid>
            <Textarea />
          </Field>
        ))
      })

      it('its border is in the error color', () => {
        expectStyle(ROOT, { borderColor: color('error') })
      })

      it('it has no ring without focus', () => {
        expect(one(ROOT)).toHaveStyle({ boxShadow: 'none' })
      })

      it('keyboard focus keeps the border in the error color', async () => {
        await focus()
        expectStyle(ROOT, { borderColor: color('error') })
      })

      it('keyboard focus shows a ring in the error color at 30%', async () => {
        await focus()
        expectStyle(ROOT, { boxShadow: `0 0 0 3px ${alpha('--error', 30)}` })
      })
    })

    describe('in field invalid with highlight', () => {
      it('its border is in the error color, in place of the text tone', async () => {
        await render(() => (
          <Field invalid>
            <Textarea highlight />
          </Field>
        ))
        expectStyle(ROOT, { borderColor: color('error') })
      })
    })

    describe('with aria-invalid', () => {
      it('it looks like a textarea in an invalid Field', async () => {
        await render(viewTextarea({ 'aria-invalid': 'true' }))
        expectStyle(ROOT, { borderColor: color('error') })
        expect(one(ROOT)).toHaveStyle({ boxShadow: 'none' })
        await focus()
        expectStyle(ROOT, {
          borderColor: color('error'),
          boxShadow: `0 0 0 3px ${alpha('--error', 30)}`,
        })
      })
    })
  })
})
