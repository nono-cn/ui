import { beforeEach, describe, expect, it } from 'vitest'
import { render } from 'vitest-browser-vue'
import { Label as LabelRoot } from '@ui-sdk/vue/label'
import { Label, type LabelProps } from '@nono/ui'
import { one } from '@test/shared/dom'
import { received } from '@test/shared/received'
import {
  boxOf,
  color,
  expectCenteredRow,
  expectFitWidth,
  expectStyle,
  spacing,
  text,
  weight,
} from '@test/shared/styles'
import { attrsTest, uiTest } from '@test/shared/ui'

const ROOT = '[data-ui="label-root"]'

const viewLabel = (props: Record<string, unknown> = {}) => <Label label="Email" {...props} />

describe('Label', () => {
  describe('Base', () => {
    describe('every label', () => {
      beforeEach(async () => {
        await render(() => (
          <Label>
            <input type="checkbox" />
            <span>Email</span>
          </Label>
        ))
      })

      it("its root is ui-sdk's Label", () => {
        expect(received(ROOT, LabelRoot)).toBeDefined()
      })

      it('it sits in a line of text', () => {
        expect(one(ROOT)).toHaveStyle({ display: 'inline-flex' })
      })

      it('it is as wide as its content, not stretched by its container', () => {
        expectFitWidth(ROOT)
      })

      it('what it holds sits in a row, centered vertically', () => {
        ;(one(ROOT) as HTMLElement).style.height = '10rem'
        expectCenteredRow(ROOT, [`${ROOT} > input`, `${ROOT} > span`])
      })

      it('what it holds is a little apart', () => {
        expectStyle(ROOT, { gap: spacing(2) })
      })

      it('its text is small', () => {
        expectStyle(ROOT, { fontSize: text('sm') })
      })

      it('its text is semibold', () => {
        expectStyle(ROOT, { fontWeight: weight('semibold') })
      })

      it('its text is in the text color', () => {
        expectStyle(ROOT, { color: color('foreground') })
      })
    })

    describe('with a control before its text', () => {
      it('its text sits on the baseline of the line, not its control', async () => {
        const mark = (id: string) => <i id={id} style="display: inline-block" />
        await render(() => (
          <p>
            Line {mark('line')}
            <Label>
              <input type="checkbox" />
              <span>Email {mark('text')}</span>
            </Label>
          </p>
        ))
        expect(boxOf('#text').bottom).toBeCloseTo(boxOf('#line').bottom, 1)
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
      it.each(['', undefined])('it is an empty label, with no text, with %j', async (label) => {
        await render(Label, { props: { label } })
        expect(one(ROOT)!.textContent).toBe('')
      })
    })
  })

  describe('Prop ui', () => {
    describe('with ui', () => {
      uiTest({ name: 'label', nodes: { root: [LabelRoot] }, render: viewLabel })
    })
  })

  describe('Attrs', () => {
    describe('with attrs', () => {
      attrsTest({ name: 'label', render: viewLabel })
    })
  })

  describe('Slot default', () => {
    describe('with default slot', () => {
      it.each<LabelProps>([{ label: 'Email' }, { label: undefined }])(
        'the label shows the slot, without the text, with label $label',
        async (props) => {
          await render(() => <Label {...props}>{{ default: () => <b>Slot</b> }}</Label>)
          expect(one(ROOT)!.innerHTML).toBe('<b>Slot</b>')
        },
      )
    })
  })
})
