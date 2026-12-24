import { beforeEach, describe, expect, it } from 'vitest'
import { render } from 'vitest-browser-vue'
import { userEvent } from 'vitest/browser'
import { defineComponent } from 'vue'
import { iconAttrsExclude, Item, type IconName, type ItemProps } from '@nono/ui'
import { one } from '@test/shared/dom'
import { iconMarkup } from '@test/shared/looks'
import { attrsTests, uiTests } from '@test/shared/ui'

const ROOT = '[data-ui="item-root"]'
const MEDIA = '[data-ui="item-media"]'
const ICON = '[data-ui="item-icon"]'
const CONTENT = '[data-ui="item-content"]'
const LABEL = '[data-ui="item-label"]'
const DESCRIPTION = '[data-ui="item-description"]'
const ACTIONS = '[data-ui="item-actions"]'

const label = 'Quarterly report'
const description = 'Updated two hours ago.'

const viewItem = (props: Record<string, unknown> = {}) => (
  <Item label={label} description={description} icon="fileText" {...props}>
    {{ actions: () => 'Actions' }}
  </Item>
)

const Section = defineComponent((_, { slots }) => () => <section>{slots.default?.()}</section>)

const expectSameLook = async (props: Record<string, unknown>, expected: ItemProps) => {
  const actual = (await render(viewItem(props))).container
  const reference = (await render(viewItem({ ...expected }))).container
  expect(actual.innerHTML).toBe(reference.innerHTML)
}

describe('Item', () => {
  describe('Ui', () => {
    uiTests({
      name: 'item',
      nodes: ['root', 'media', 'icon', 'content', 'label', 'description', 'actions'],
      render: viewItem,
      kept: { icon: iconAttrsExclude },
    })
  })

  describe('Attrs', () => {
    attrsTests({ name: 'item', render: viewItem })
  })

  describe('Prop label', () => {
    describe('with label', () => {
      it('the content shows Quarterly report, in a div', async () => {
        await render(Item, { props: { label } })
        expect(one(LABEL)!.tagName).toBe('DIV')
        expect(one(LABEL)!.parentElement).toBe(one(CONTENT))
        expect(one(LABEL)!.textContent).toBe('Quarterly report')
      })
    })

    describe('with label and description', () => {
      it('the label shows above the description', async () => {
        await render(Item, { props: { label, description } })
        expect(one(LABEL)!.nextElementSibling).toBe(one(DESCRIPTION))
      })
    })

    describe('with label empty', () => {
      it.each(['', undefined])('there is no label with %j', async (value) => {
        await render(Item, { props: { label: value, description } })
        expect(one(LABEL)).toBeNull()
      })
    })

    describe('with label and description empty', () => {
      it.each(['', undefined])('there is no content with %j', async (value) => {
        await render(Item, { props: { label: value, description: value, icon: 'fileText' } })
        expect(one(CONTENT)).toBeNull()
      })
    })
  })

  describe('Prop description', () => {
    describe('with description', () => {
      it('the content shows it, in a div', async () => {
        await render(Item, { props: { description } })
        expect(one(DESCRIPTION)!.tagName).toBe('DIV')
        expect(one(DESCRIPTION)!.parentElement).toBe(one(CONTENT))
        expect(one(DESCRIPTION)!.textContent).toBe('Updated two hours ago.')
      })
    })

    describe('with description empty', () => {
      it.each(['', undefined])('there is no description with %j', async (value) => {
        await render(Item, { props: { label, description: value } })
        expect(one(DESCRIPTION)).toBeNull()
      })
    })
  })

  describe('Prop icon', () => {
    describe('with icon', () => {
      beforeEach(async () => {
        await render(Item, { props: { label, icon: 'fileText' } })
      })

      it('the fileText icon shows before the content, in a div, the media', async () => {
        expect(one(MEDIA)!.tagName).toBe('DIV')
        expect(one(MEDIA)!.nextElementSibling).toBe(one(CONTENT))
        expect(one(ICON)!.parentElement).toBe(one(MEDIA))
        expect(one(ICON)!.innerHTML).toBe(await iconMarkup('fileText'))
      })

      it('the icon is hidden from screen readers', () => {
        expect(one(ICON)).toHaveAttribute('aria-hidden', 'true')
      })
    })

    describe('with icon empty', () => {
      it.each(['', undefined])('there is no media with %j', async (value) => {
        await render(Item, { props: { label, icon: value as IconName | undefined } })
        expect(one(MEDIA)).toBeNull()
      })
    })
  })

  describe('Prop variant', () => {
    describe('with variant unknown', () => {
      it.each(['ghost', undefined])('it looks like subtle with %s', async (variant) => {
        await expectSameLook({ variant }, { variant: 'subtle' })
      })
    })
  })

  describe('Prop size', () => {
    describe('with size unknown', () => {
      it.each(['xxl', undefined])('it looks like md with %s', async (size) => {
        await expectSameLook({ size }, { size: 'md' })
      })
    })
  })

  describe('Prop as', () => {
    describe('with as', () => {
      it.each([
        { as: 'li', tag: 'LI' },
        { as: 'article', tag: 'ARTICLE' },
        { as: 'button', tag: 'BUTTON' },
        { as: Section, tag: 'SECTION' },
      ])("the root is a $tag, with the item's parts inside it", async ({ as, tag }) => {
        await render(viewItem({ as }))
        expect(one(ROOT)!.tagName).toBe(tag)
        for (const part of [MEDIA, CONTENT, ACTIONS]) {
          expect(one(ROOT)).toContainElement(one(part) as HTMLElement)
        }
      })
    })

    describe('without as', () => {
      it('the root is a div', async () => {
        await render(viewItem())
        expect(one(ROOT)!.tagName).toBe('DIV')
      })
    })

    describe('with a pressable root', () => {
      describe.each([{ as: 'button' }, { as: 'a', href: '#report' }])('with as $as', (props) => {
        beforeEach(async () => {
          await render(viewItem(props))
        })

        it('it shows a pointer', () => {
          expect(getComputedStyle(one(ROOT)!).cursor).toBe('pointer')
        })

        it('its background and ring change smoothly', () => {
          expect(getComputedStyle(one(ROOT)!).transitionProperty).toBe(
            'background-color, box-shadow',
          )
        })
      })
    })

    describe('with a root that cannot be pressed', () => {
      it.each([{ as: 'li' }, { as: 'a' }])('it shows no pointer with %o', async (props) => {
        await render(viewItem(props))
        expect(getComputedStyle(one(ROOT)!).cursor).not.toBe('pointer')
      })

      it.each([{ as: 'li' }, { as: 'a' }])(
        'its background does not change on hover with %o',
        async (props) => {
          await render(viewItem(props))
          const background = () => getComputedStyle(one(ROOT)!).backgroundColor
          const atRest = background()
          await userEvent.hover(one(ROOT)!, { force: true })
          expect(one(ROOT)!.matches(':hover')).toBe(true)
          expect(background()).toBe(atRest)
        },
      )
    })

    describe('with a disabled root', () => {
      const cases = [
        { as: 'button', disabled: true },
        { as: 'button', 'aria-disabled': 'true' },
        { as: 'a', href: '#report', 'aria-disabled': 'true' },
      ]

      it.each(cases)('it shows a not-allowed cursor with %o', async (props) => {
        await render(viewItem(props))
        expect(getComputedStyle(one(ROOT)!).cursor).toBe('not-allowed')
      })

      it.each(cases)('its background does not change on hover with %o', async (props) => {
        await render(viewItem(props))
        const background = () => getComputedStyle(one(ROOT)!).backgroundColor
        const atRest = background()
        await userEvent.hover(one(ROOT)!, { force: true })
        expect(one(ROOT)!.matches(':hover')).toBe(true)
        expect(background()).toBe(atRest)
      })
    })
  })

  describe('Slot default', () => {
    describe('with default slot', () => {
      it.each<ItemProps>([
        { label, description },
        { label: undefined, description: undefined },
      ])('the slot content shows last in the content, with label $label', async (props) => {
        await render(() => <Item {...props}>{{ default: () => <b>Slot</b> }}</Item>)
        expect(one(CONTENT)!.lastElementChild!.outerHTML).toBe('<b>Slot</b>')
      })
    })
  })

  describe('Slot media', () => {
    describe('with media slot', () => {
      it.each<ItemProps>([{ icon: 'fileText' }, { icon: undefined }])(
        'the slot content shows in the media, in place of the icon, with icon $icon',
        async (props) => {
          await render(() => <Item {...props}>{{ media: () => <b>Slot</b> }}</Item>)
          expect(one(MEDIA)!.innerHTML).toBe('<b>Slot</b>')
        },
      )
    })
  })

  describe('Slot label', () => {
    describe('with label slot', () => {
      it.each<ItemProps>([{ label }, { label: undefined }])(
        'the slot content shows in the label, in place of its text, with label $label',
        async (props) => {
          await render(() => <Item {...props}>{{ label: () => <b>Slot</b> }}</Item>)
          expect(one(LABEL)!.innerHTML).toBe('<b>Slot</b>')
        },
      )
    })
  })

  describe('Slot description', () => {
    describe('with description slot', () => {
      it.each<ItemProps>([{ description }, { description: undefined }])(
        'the slot content shows in the description, in place of its text, with description $description',
        async (props) => {
          await render(() => <Item {...props}>{{ description: () => <b>Slot</b> }}</Item>)
          expect(one(DESCRIPTION)!.innerHTML).toBe('<b>Slot</b>')
        },
      )
    })
  })

  describe('Slot actions', () => {
    describe('with actions slot', () => {
      it('the slot content shows after the content, in a div', async () => {
        await render(() => <Item label={label}>{{ actions: () => <b>Slot</b> }}</Item>)
        expect(one(ACTIONS)!.tagName).toBe('DIV')
        expect(one(CONTENT)!.nextElementSibling).toBe(one(ACTIONS))
        expect(one(ACTIONS)!.innerHTML).toBe('<b>Slot</b>')
      })
    })

    describe('without actions slot', () => {
      it('there are no actions', async () => {
        await render(Item, { props: { label } })
        expect(one(ACTIONS)).toBeNull()
      })
    })
  })
})
