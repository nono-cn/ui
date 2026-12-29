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
import { color, expectStyle, leading, spacing, text, weight } from '@test/shared/styles'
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

      it('it is as wide as its container', async () => {
        await render(FieldSet)
        const column = 'display: flex; flex-direction: column; align-items: start; width: 20rem'
        one(ROOT)!.parentElement!.setAttribute('style', column)
        expectStyle(ROOT, { width: '100%' })
      })

      it('it never grows wider than its container, however long its content', async () => {
        await render(() => (
          <div style="width: 10rem">
            <FieldSet>
              <div style="width: 20rem" />
            </FieldSet>
          </div>
        ))
        const container = one(ROOT)!.parentElement!
        expect(one(ROOT)!.getBoundingClientRect().width).toBeCloseTo(
          container.getBoundingClientRect().width,
          1,
        )
      })

      it('what it holds below the legend is a column, well apart', async () => {
        await render(FieldSet)
        expect(one(ROOT)).toHaveStyle({ display: 'flex', flexDirection: 'column' })
        expectStyle(ROOT, { rowGap: spacing(6) })
      })

      it('its fields are a column, a bit further apart', async () => {
        await render(FieldSet)
        expect(one(GROUP)).toHaveStyle({ display: 'flex', flexDirection: 'column' })
        expectStyle(GROUP, { rowGap: spacing(7) })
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

      it('it is as wide as the field set, so that its slot can fill the line', () => {
        expectStyle(LEGEND, { width: '100%' })
      })

      it('it is apart from what follows', () => {
        expectStyle(LEGEND, { marginBottom: spacing(3) })
      })

      it('it has base text', () => {
        expectStyle(LEGEND, { fontSize: text('base') })
      })

      it('its lines are tight', () => {
        expectStyle(LEGEND, { lineHeight: leading('tight') })
      })

      it('it is semibold', () => {
        expectStyle(LEGEND, { fontWeight: weight('semibold') })
      })

      it('it is in the foreground color', () => {
        expectStyle(LEGEND, { color: color('foreground') })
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
      beforeEach(async () => {
        await render(FieldSet, { props: { legend, description } })
      })

      it('the description shows right under the legend', () => {
        expect(one(LEGEND)!.nextElementSibling).toBe(one(DESCRIPTION))
      })

      it('it pulls up toward the legend that comes right before it', () => {
        expectStyle(DESCRIPTION, { marginTop: spacing(-1.5) })
      })
    })
  })

  describe('Prop description', () => {
    describe('with description', () => {
      beforeEach(async () => {
        await render(FieldSet, { props: { description } })
      })

      it("the description is ui-sdk's FieldDescription, which shows Where we send your order.", () => {
        expect(received(DESCRIPTION, FieldDescription)).toBeDefined()
        expect(one(DESCRIPTION)!.textContent).toBe('Where we send your order.')
      })

      it('it shows right above the fields', () => {
        expect(one(DESCRIPTION)!.nextElementSibling).toBe(one(GROUP))
      })

      it('it starts at the top of the field set, with no pull up', () => {
        expect(one(DESCRIPTION)!.getBoundingClientRect().top).toBeCloseTo(
          one(ROOT)!.getBoundingClientRect().top,
          1,
        )
      })

      it('it has small text', () => {
        expectStyle(DESCRIPTION, { fontSize: text('sm') })
      })

      it('it is in the muted color', () => {
        expectStyle(DESCRIPTION, { color: color('muted-foreground') })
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
      it('the slot content shows in the field group, with nothing around it', async () => {
        await render(() => (
          <FieldSet>
            <b>Slot</b>
          </FieldSet>
        ))
        expect(one(GROUP)!.innerHTML).toBe('<b>Slot</b>')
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
