import { describe, expect, it } from 'vitest'
import { render } from 'vitest-browser-vue'
import { Label as LabelRoot } from '@ui-sdk/vue/label'
import { Label, type LabelProps } from '@nono/ui'
import { one } from '@test/shared/dom'
import { received } from '@test/shared/received'
import { attrsTests, uiTests } from '@test/shared/ui'

const ROOT = '[data-ui="label-root"]'

const viewLabel = (props: Record<string, unknown> = {}) => <Label label="Email" {...props} />

describe('Label', () => {
  describe('Ui', () => {
    uiTests({ name: 'label', nodes: ['root'], render: viewLabel })
  })

  describe('Attrs', () => {
    attrsTests({ name: 'label', render: viewLabel })
  })

  describe('Base', () => {
    describe('every label', () => {
      it("its root is ui-sdk's Label", async () => {
        await render(Label)
        expect(received(ROOT, LabelRoot)).toBeDefined()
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

  describe('Slot default', () => {
    describe('with default slot', () => {
      it.each<LabelProps>([{ label: 'Email' }, { label: undefined }])(
        'the slot content shows in place of the label text, with label $label',
        async (props) => {
          await render(() => <Label {...props}>{{ default: () => <b>Slot</b> }}</Label>)
          expect(one(ROOT)!.innerHTML).toBe('<b>Slot</b>')
        },
      )
    })
  })
})
