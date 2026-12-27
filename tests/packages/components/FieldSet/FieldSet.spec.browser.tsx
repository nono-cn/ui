import { beforeEach, describe, expect, it } from 'vitest'
import { render } from 'vitest-browser-vue'
import {
  FieldDescription,
  FieldGroup,
  FieldLegend,
  FieldSet as FieldSetRoot,
} from '@ui-sdk/vue/field'
import { FieldSet, fieldSetAttrsExclude, type FieldSetProps } from '@nono/ui'
import { one } from '@test/shared/dom'
import { received } from '@test/shared/received'
import { attrsTests, uiTests } from '@test/shared/ui'

const ROOT = '[data-ui="field-set-root"]'
const LEGEND = '[data-ui="field-set-legend"]'
const DESCRIPTION = '[data-ui="field-set-description"]'
const GROUP = '[data-ui="field-set-group"]'

const legend = 'Shipping address'
const description = 'Where we send your order.'

const viewFieldSet = (props: Record<string, unknown> = {}) => (
  <FieldSet legend={legend} description={description} {...props} />
)

describe('FieldSet', () => {
  describe('Ui', () => {
    uiTests({
      name: 'field-set',
      nodes: ['root', 'legend', 'description', 'group'],
      render: viewFieldSet,
      kept: { root: fieldSetAttrsExclude },
    })
  })

  describe('Attrs', () => {
    attrsTests({ name: 'field-set', render: viewFieldSet, kept: fieldSetAttrsExclude })
  })

  describe('Base', () => {
    describe('every field set', () => {
      it("its root is ui-sdk's FieldSet", async () => {
        await render(FieldSet)
        expect(received(ROOT, FieldSetRoot)).toBeDefined()
      })

      it("its fields sit in ui-sdk's FieldGroup, inside it", async () => {
        await render(FieldSet)
        expect(received(GROUP, FieldGroup)).toBeDefined()
        expect(one(GROUP)!.parentElement).toBe(one(ROOT))
      })

      it.each([
        { given: 'nothing', props: {} },
        { given: 'disabled', props: { disabled: true } },
        { given: 'disabled in ui.root', props: { ui: { root: () => ({ disabled: true }) } } },
      ])("ui-sdk's FieldSet receives disabled as false when given $given", async ({ props }) => {
        await render(viewFieldSet(props))
        expect(received(ROOT, FieldSetRoot)).toMatchObject({ props: { disabled: false } })
      })
    })
  })

  describe('Prop legend', () => {
    describe('with legend', () => {
      beforeEach(async () => {
        await render(FieldSet, { props: { legend } })
      })

      it("the legend is ui-sdk's FieldLegend, which shows Shipping address", () => {
        expect(received(LEGEND, FieldLegend)).toBeDefined()
        expect(one(LEGEND)!.textContent).toBe('Shipping address')
      })

      it('it is the first thing in the field set', () => {
        expect(one(ROOT)!.firstElementChild).toBe(one(LEGEND))
      })
    })

    describe('with legend empty', () => {
      it.each(['', undefined])('there is no legend with %j', async (value) => {
        await render(FieldSet, { props: { legend: value } })
        expect(one(ROOT)).not.toBeNull()
        expect(one(LEGEND)).toBeNull()
      })
    })

    describe('with legend and description', () => {
      it('the description shows right under the legend', async () => {
        await render(FieldSet, { props: { legend, description } })
        expect(one(LEGEND)!.nextElementSibling).toBe(one(DESCRIPTION))
      })
    })
  })

  describe('Prop description', () => {
    describe('with description', () => {
      it("the description is ui-sdk's FieldDescription, which shows Where we send your order.", async () => {
        await render(FieldSet, { props: { description } })
        expect(received(DESCRIPTION, FieldDescription)).toBeDefined()
        expect(one(DESCRIPTION)!.textContent).toBe('Where we send your order.')
      })
    })

    describe('with description empty', () => {
      it.each(['', undefined])('there is no description with %j', async (value) => {
        await render(FieldSet, { props: { description: value } })
        expect(one(ROOT)).not.toBeNull()
        expect(one(DESCRIPTION)).toBeNull()
      })
    })
  })

  describe('Slot default', () => {
    describe('with default slot', () => {
      it('the slot content shows as the fields, below the legend and the description', async () => {
        await render(() => (
          <FieldSet legend={legend} description={description}>
            <b>Slot</b>
          </FieldSet>
        ))
        expect(one(GROUP)!.innerHTML).toBe('<b>Slot</b>')
        expect([...one(ROOT)!.children]).toEqual([one(LEGEND), one(DESCRIPTION), one(GROUP)])
      })
    })
  })

  describe('Slot legend', () => {
    describe('with legend slot', () => {
      it.each<FieldSetProps>([{ legend }, { legend: undefined }])(
        'the slot content shows in the legend, in place of its text, with legend $legend',
        async (props) => {
          await render(() => <FieldSet {...props}>{{ legend: () => <b>Slot</b> }}</FieldSet>)
          expect(one(LEGEND)!.innerHTML).toBe('<b>Slot</b>')
        },
      )
    })
  })

  describe('Slot description', () => {
    describe('with description slot', () => {
      it.each<FieldSetProps>([{ description }, { description: undefined }])(
        'the slot content shows in the description, in place of its text, with description $description',
        async (props) => {
          await render(() => <FieldSet {...props}>{{ description: () => <b>Slot</b> }}</FieldSet>)
          expect(one(DESCRIPTION)!.innerHTML).toBe('<b>Slot</b>')
        },
      )
    })
  })
})
