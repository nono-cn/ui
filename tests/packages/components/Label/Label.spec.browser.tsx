import { beforeEach, describe, expect, it, vi } from 'vitest'
import { render } from 'vitest-browser-vue'
import { userEvent } from 'vitest/browser'
import { ref } from 'vue'
import { Label } from '@nono/ui'
import { focused, one } from '@test/shared/dom'
import { attrsTests, uiTests } from '@test/shared/ui'

const ROOT = '[data-ui="label-root"]'
const CONTROL = '#control'

const viewLabel = (props: Record<string, unknown> = {}) => <Label label="Plan" {...props} />

const viewControl = (role: string, props: Record<string, unknown> = {}) => (
  <div id="control" role={role} tabindex={0} {...props} />
)

const viewWrapped = () => (
  <Label>{{ default: () => [<b>Plan</b>, viewControl('textbox', { class: 'h-8 w-40' })] }}</Label>
)

describe('Label', () => {
  describe('Ui', () => {
    uiTests({ name: 'label', nodes: ['root'], render: viewLabel })
  })

  describe('Attrs', () => {
    attrsTests({ name: 'label', render: viewLabel })
  })

  describe('Base', () => {
    describe('every label', () => {
      beforeEach(async () => {
        await render(Label)
      })

      it('it is a label', () => {
        expect(one(ROOT)!.tagName).toBe('LABEL')
      })

      it('it is as wide as its content, in a centered row with a gap', () => {
        expect(one(ROOT)).toHaveClass('inline-flex', 'items-center', 'gap-2')
      })

      it('its text is small, semibold weight and in the text color', () => {
        expect(one(ROOT)).toHaveClass('text-sm', 'font-semibold', 'text-foreground')
      })
    })
  })

  describe('Prop label', () => {
    describe('with label', () => {
      it('it shows Email', async () => {
        await render(Label, { props: { label: 'Email' } })
        expect(one(ROOT)!.textContent).toBe('Email')
      })
    })

    describe('with label empty', () => {
      it.each(['', undefined])('it is an empty label, with no text, with %s', async (label) => {
        await render(Label, { props: { label } })
        expect(one(ROOT)!.textContent).toBe('')
      })
    })
  })

  describe('Slot default', () => {
    describe('with default slot', () => {
      it.each(['Email', undefined])(
        'the slot content shows in place of the label text, with label %s',
        async (label) => {
          await render(() => <Label label={label}>{{ default: () => 'Slot' }}</Label>)
          expect(one(ROOT)!.textContent).toBe('Slot')
        },
      )
    })
  })

  describe('Behavior pointer', () => {
    describe('pressing the label clicks a control that gets checked', () => {
      const onClick = vi.fn()

      beforeEach(() => {
        onClick.mockClear()
      })

      it.each(['checkbox', 'switch', 'radio', 'radiogroup'])(
        'the control is clicked once, with role %s',
        async (role) => {
          await render(() => [viewLabel({ for: 'control' }), viewControl(role, { onClick })])
          await userEvent.click(one(ROOT)!)
          expect(onClick).toHaveBeenCalledTimes(1)
        },
      )
    })

    describe('pressing the label of a disabled control does nothing', () => {
      const onClick = vi.fn()

      beforeEach(async () => {
        onClick.mockClear()
        await render(() => [
          viewLabel({ for: 'control' }),
          viewControl('checkbox', { 'aria-disabled': 'true', onClick }),
        ])
        await userEvent.click(one(ROOT)!)
      })

      it('the control is neither focused nor clicked', async () => {
        await new Promise((resolve) => setTimeout(resolve, 100))
        expect(focused(CONTROL)).toBe(false)
        expect(onClick).not.toHaveBeenCalled()
      })
    })

    describe('pressing a button inside the label does not reach the control', () => {
      const onClick = vi.fn()

      beforeEach(async () => {
        onClick.mockClear()
        await render(() => [
          <Label {...{ for: 'control' }}>
            {{ default: () => ['Plan', <button type="button">Help</button>] }}
          </Label>,
          viewControl('checkbox', { onClick }),
        ])
        await userEvent.click(one(`${ROOT} button`)!)
      })

      it('the button is focused, and the control is not clicked', async () => {
        await new Promise((resolve) => setTimeout(resolve, 100))
        expect(focused(`${ROOT} button`)).toBe(true)
        expect(onClick).not.toHaveBeenCalled()
      })
    })

    describe('a double click does not select the text', () => {
      beforeEach(() => {
        getSelection()!.removeAllRanges()
      })

      it('its text is not selected', async () => {
        await render(Label, { props: { label: 'Plan' } })
        await userEvent.dblClick(one(ROOT)!)
        expect(getSelection()!.toString()).toBe('')
      })
    })
  })

  describe('Behavior focus', () => {
    describe('pressing the label focuses its control', () => {
      it.each([
        'checkbox',
        'switch',
        'radio',
        'slider',
        'spinbutton',
        'textbox',
        'combobox',
        'listbox',
      ])('the control is focused, with role %s', async (role) => {
        await render(() => [viewLabel({ for: 'control' }), viewControl(role)])
        await userEvent.click(one(ROOT)!)
        await expect.poll(() => focused(CONTROL)).toBe(true)
      })
    })

    describe('pressing the text around a wrapped control focuses it', () => {
      it('the control is focused', async () => {
        await render(viewWrapped)
        await userEvent.click(one(`${ROOT} b`)!)
        await expect.poll(() => focused(CONTROL)).toBe(true)
      })
    })
  })

  describe('Behavior announcements', () => {
    describe('a label names its control', () => {
      it.each([
        'checkbox',
        'switch',
        'radio',
        'radiogroup',
        'slider',
        'spinbutton',
        'textbox',
        'combobox',
        'listbox',
      ])(
        "the control is named by the label (aria-labelledby the label's id), with role %s",
        async (role) => {
          await render(() => [viewLabel({ for: 'control' }), viewControl(role)])
          await expect.poll(() => one(CONTROL)).toHaveAccessibleName('Plan')
          expect(one(CONTROL)).toHaveAttribute('aria-labelledby', one(ROOT)!.id)
        },
      )
    })

    describe('a label names the control it wraps', () => {
      it("the control is named by the label (aria-labelledby the label's id)", async () => {
        await render(viewWrapped)
        await expect.poll(() => one(CONTROL)).toHaveAccessibleName('Plan')
        expect(one(CONTROL)).toHaveAttribute('aria-labelledby', one(ROOT)!.id)
      })
    })

    describe('a label names a control that renders after it', () => {
      it('the control is named by the label', async () => {
        const shown = ref(false)
        await render(() => [viewLabel({ for: 'control' }), shown.value && viewControl('slider')])
        await new Promise((resolve) => setTimeout(resolve, 100))
        shown.value = true
        await expect.poll(() => one(CONTROL)).toHaveAccessibleName('Plan')
      })
    })

    describe('several labels name one control', () => {
      it('the control is named by both, in the order of the page', async () => {
        await render(() => [
          viewLabel({ for: 'control' }),
          viewLabel({ for: 'control', label: 'Monthly' }),
          viewControl('slider'),
        ])
        await expect.poll(() => one(CONTROL)).toHaveAccessibleName('Plan Monthly')
      })
    })

    describe('a control with a name of its own keeps it', () => {
      it.each([
        ['aria-label', 'Billing'],
        ['aria-labelledby', 'own-name'],
      ])('the control keeps its own name, with %s', async (attribute, value) => {
        await render(() => [
          <span id="own-name">Billing</span>,
          viewLabel({ for: 'control' }),
          viewControl('slider', { [attribute]: value }),
        ])
        await new Promise((resolve) => setTimeout(resolve, 100))
        expect(one(CONTROL)).toHaveAccessibleName('Billing')
      })
    })
  })
})
