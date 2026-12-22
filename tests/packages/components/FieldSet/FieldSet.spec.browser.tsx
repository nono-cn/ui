import { beforeEach, describe, expect, it } from 'vitest'
import { render } from 'vitest-browser-vue'
import { FieldSet, fieldSetAttrsExclude, type FieldSetProps } from '@nono/ui'
import { one } from '@test/shared/dom'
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

const expectNamedByLegend = () =>
  expect
    .poll(() => one(ROOT)!.getAttribute('aria-labelledby'))
    .toBe(one(LEGEND)!.getAttribute('id'))

const expectDescribedByDescription = () =>
  expect
    .poll(() => one(ROOT)!.getAttribute('aria-describedby'))
    .toBe(one(DESCRIPTION)!.getAttribute('id'))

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
      beforeEach(async () => {
        await render(FieldSet)
      })

      it('it is a fieldset', () => {
        expect(one(ROOT)!.localName).toBe('fieldset')
      })

      it('its fields sit in a div', () => {
        expect(one(GROUP)!.localName).toBe('div')
        expect(one(GROUP)!.parentElement).toBe(one(ROOT))
      })

      it('it is never disabled, even when given disabled', async () => {
        const { container } = await render(FieldSet, { attrs: { disabled: true } })
        expect(container.querySelector(ROOT)).not.toHaveAttribute('disabled')
      })
    })
  })

  describe('Prop legend', () => {
    describe('with legend', () => {
      beforeEach(async () => {
        await render(FieldSet, { props: { legend } })
      })

      it('a legend shows Shipping address at the top', () => {
        expect(one(LEGEND)!.localName).toBe('legend')
        expect(one(LEGEND)).toHaveTextContent(/^Shipping address$/)
        expect(one(ROOT)!.firstElementChild).toBe(one(LEGEND))
      })

      it('it names the group', async () => {
        await expectNamedByLegend()
      })
    })

    describe('with legend empty', () => {
      it.each(['', undefined])(
        'there is no legend and the group has no name with %j',
        async (value) => {
          await render(FieldSet, { props: { legend: value } })
          expect(one(LEGEND)).toBeNull()
          expect(one(ROOT)).not.toHaveAttribute('aria-labelledby')
        },
      )
    })

    describe('with legend and description', () => {
      beforeEach(async () => {
        await render(FieldSet, { props: { legend, description } })
      })

      it('the description shows right under the legend', () => {
        expect(one(LEGEND)!.nextElementSibling).toBe(one(DESCRIPTION))
      })
    })
  })

  describe('Prop description', () => {
    describe('with description', () => {
      beforeEach(async () => {
        await render(FieldSet, { props: { description } })
      })

      it('a p shows it', () => {
        expect(one(DESCRIPTION)!.localName).toBe('p')
        expect(one(DESCRIPTION)).toHaveTextContent(/^Where we send your order\.$/)
      })

      it('it describes the group', async () => {
        await expectDescribedByDescription()
      })
    })

    describe('with description empty', () => {
      it.each(['', undefined])(
        'there is no description and the group is not described with %j',
        async (value) => {
          await render(FieldSet, { props: { description: value } })
          expect(one(DESCRIPTION)).toBeNull()
          expect(one(ROOT)).not.toHaveAttribute('aria-describedby')
        },
      )
    })
  })

  describe('Slot default', () => {
    describe('with default slot', () => {
      beforeEach(async () => {
        await render(() => (
          <FieldSet legend={legend} description={description}>
            {{ default: () => <b>Slot</b> }}
          </FieldSet>
        ))
      })

      it('the slot content shows as the fields, below the legend and the description', () => {
        expect(one(GROUP)!.innerHTML).toBe('<b>Slot</b>')
        expect(one(DESCRIPTION)!.nextElementSibling).toBe(one(GROUP))
      })
    })
  })

  describe('Slot legend', () => {
    describe('with legend slot', () => {
      it.each<FieldSetProps>([{ legend }, { legend: undefined }])(
        'the slot content shows in the legend, which still names the group, with legend $legend',
        async (props) => {
          await render(() => <FieldSet {...props}>{{ legend: () => <b>Slot</b> }}</FieldSet>)
          expect(one(LEGEND)!.innerHTML).toBe('<b>Slot</b>')
          await expectNamedByLegend()
        },
      )
    })
  })

  describe('Slot description', () => {
    describe('with description slot', () => {
      it.each<FieldSetProps>([{ description }, { description: undefined }])(
        'the slot content shows in the description, which still describes the group, with description $description',
        async (props) => {
          await render(() => <FieldSet {...props}>{{ description: () => <b>Slot</b> }}</FieldSet>)
          expect(one(DESCRIPTION)!.innerHTML).toBe('<b>Slot</b>')
          await expectDescribedByDescription()
        },
      )
    })
  })
})
