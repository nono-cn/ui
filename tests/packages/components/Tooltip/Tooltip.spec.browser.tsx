import { beforeEach, describe, expect, it, vi } from 'vitest'
import { render } from 'vitest-browser-vue'
import { userEvent } from 'vitest/browser'
import {
  TooltipContent,
  Tooltip as TooltipRoot,
  TooltipShortcut,
  TooltipTrigger,
} from '@ui-sdk/vue/tooltip'
import { Kbd, Tooltip, type TooltipContentState, type TooltipSlots } from '@nono/ui'
import { one } from '@test/shared/dom'
import { kbdText } from '@test/shared/looks'
import { received } from '@test/shared/received'
import { color, expectStyle, radius, shadow, spacing, text } from '@test/shared/styles'
import { attrsTests, uiTests } from '@test/shared/ui'

const CONTENT = '[data-ui="tooltip-content"]'
const SHORTCUT = '[data-ui="tooltip-shortcut"]'
const TRIGGER = 'button'

type TooltipSlotProps = Parameters<NonNullable<TooltipSlots['default']>>[0]
type ShortcutSlotProps = Parameters<NonNullable<TooltipSlots['shortcut']>>[0]

const viewTooltip = (props: Record<string, unknown> = {}) => (
  <div style="padding: 20rem">
    <Tooltip text="Add to library" {...props}>
      <button type="button">Library</button>
    </Tooltip>
  </div>
)

const focusTrigger = () => userEvent.keyboard('{Tab}')

const renderOpen = async () => {
  await render(() => viewTooltip())
  await focusTrigger()
  await expect.poll(() => one(CONTENT)!.hasAttribute('data-side')).toBe(true)
}

describe('Tooltip', () => {
  describe('Ui', () => {
    uiTests({
      name: 'tooltip',
      nodes: ['content', 'shortcut'],
      kept: { content: ['id', 'role'] },
      render: (props) => viewTooltip({ shortcut: 'mod+s', ...props }),
    })
  })

  describe('Attrs', () => {
    attrsTests({
      name: 'tooltip',
      node: 'trigger',
      listeners: true,
      render: (props) => (
        <Tooltip text="Add to library" {...props}>
          <button type="button" data-ui="tooltip-trigger">
            Library
          </button>
        </Tooltip>
      ),
    })
  })

  describe('Base', () => {
    describe('every tooltip', () => {
      beforeEach(async () => {
        await renderOpen()
      })

      it("its content is ui-sdk's TooltipContent", () => {
        expect(received(CONTENT, TooltipContent)).toBeDefined()
      })

      it('it is a row with a small gap, centered vertically', () => {
        expect(one(CONTENT)).toHaveStyle({ display: 'flex', alignItems: 'center' })
        expectStyle(CONTENT, { gap: spacing(1.5) })
      })

      it('it is never wider than 16rem, nor than the room there is', () => {
        const content = one(CONTENT) as HTMLElement
        content.style.setProperty('--available-width', '1000px')
        expectStyle(CONTENT, { maxWidth: '16rem' })
        content.style.setProperty('--available-width', '100px')
        expectStyle(CONTENT, { maxWidth: '100px' })
      })

      it('it has a small padding', () => {
        expectStyle(CONTENT, { paddingInline: spacing(2), paddingBlock: spacing(1) })
      })

      it('it has rounded corners', () => {
        expectStyle(CONTENT, { borderRadius: radius('md') })
      })

      it('it has a border in the border color', () => {
        expect(one(CONTENT)).toHaveStyle({ borderStyle: 'solid', borderWidth: '1px' })
        expectStyle(CONTENT, { borderColor: color('border') })
      })

      it('it has the popover background and text', () => {
        expectStyle(CONTENT, {
          backgroundColor: color('popover'),
          color: color('popover-foreground'),
        })
      })

      it('it has a small shadow', () => {
        expectStyle(CONTENT, { boxShadow: shadow('sm') })
      })

      it('its text is extra small', () => {
        expectStyle(CONTENT, { fontSize: text('xs') })
      })

      it('its lines have a similar length', () => {
        expect(one(CONTENT)).toHaveStyle({ textWrapStyle: 'balance' })
      })
    })
  })

  describe('Prop text', () => {
    describe('with text', () => {
      it('the content shows Add to library', async () => {
        await render(() => viewTooltip({ text: 'Add to library' }))
        expect(one(CONTENT)!.textContent).toBe('Add to library')
      })
    })
  })

  describe('Prop shortcut', () => {
    describe('with shortcut', () => {
      beforeEach(async () => {
        await render(() => viewTooltip({ shortcut: 'mod+s' }))
      })

      it("ui-sdk's Tooltip receives it", () => {
        expect(received(CONTENT, TooltipRoot)).toMatchObject({ props: { shortcut: 'mod+s' } })
      })

      it('our Kbd shows inside the content, after the text', async () => {
        const keys = await kbdText('mod+s')
        expect(one(CONTENT)).toContainElement(one(SHORTCUT) as HTMLElement)
        await expect.poll(() => one(CONTENT)!.textContent).toBe(`Add to library${keys}`)
      })

      it('that Kbd receives the shortcut, with size sm', () => {
        expect(received(SHORTCUT, Kbd)).toMatchObject({ props: { shortcut: 'mod+s', size: 'sm' } })
      })

      it("that Kbd is ui-sdk's TooltipShortcut", () => {
        expect(received(SHORTCUT, TooltipShortcut)).toBeDefined()
      })
    })

    describe('with shortcut empty', () => {
      it.each(['', undefined])('there is no shortcut with %j', async (shortcut) => {
        await render(() => viewTooltip({ shortcut }))
        expect(one(SHORTCUT)).toBeNull()
      })
    })
  })

  describe('Prop open', () => {
    describe('with open', () => {
      it("ui-sdk's Tooltip receives it", async () => {
        await render(() => viewTooltip({ open: true }))
        expect(received(CONTENT, TooltipRoot)).toMatchObject({ props: { open: true } })
      })
    })

    describe('without open', () => {
      it("ui-sdk's Tooltip receives none", async () => {
        await render(() => viewTooltip())
        expect(received(CONTENT, TooltipRoot)!.props.open).toBeUndefined()
      })
    })

    describe('opening updates the model', () => {
      it('it emits update:open once, with true', async () => {
        const onUpdate = vi.fn()
        await render(() => viewTooltip({ 'onUpdate:open': onUpdate }))
        await focusTrigger()
        expect(onUpdate).toHaveBeenCalledExactlyOnceWith(true)
      })
    })
  })

  describe('Prop defaultOpen', () => {
    describe('with defaultOpen', () => {
      it("ui-sdk's Tooltip receives it", async () => {
        await render(() => viewTooltip({ defaultOpen: true }))
        expect(received(CONTENT, TooltipRoot)).toMatchObject({ props: { defaultOpen: true } })
      })
    })
  })

  describe('Prop delay', () => {
    describe('with delay', () => {
      it("ui-sdk's Tooltip receives it", async () => {
        await render(() => viewTooltip({ delay: 100 }))
        expect(received(CONTENT, TooltipRoot)).toMatchObject({ props: { delay: 100 } })
      })
    })
  })

  describe('Prop closeDelay', () => {
    describe('with closeDelay', () => {
      it("ui-sdk's Tooltip receives it", async () => {
        await render(() => viewTooltip({ closeDelay: 200 }))
        expect(received(CONTENT, TooltipRoot)).toMatchObject({ props: { closeDelay: 200 } })
      })
    })
  })

  describe('Prop disabled', () => {
    describe('with disabled', () => {
      it("ui-sdk's Tooltip receives it", async () => {
        await render(() => viewTooltip({ disabled: true }))
        expect(received(CONTENT, TooltipRoot)).toMatchObject({ props: { disabled: true } })
      })
    })
  })

  describe('Prop toggleable', () => {
    describe('with toggleable', () => {
      it("ui-sdk's Tooltip receives it", async () => {
        await render(() => viewTooltip({ toggleable: true }))
        expect(received(CONTENT, TooltipRoot)).toMatchObject({ props: { toggleable: true } })
      })
    })
  })

  describe('Prop closeOnPress', () => {
    describe('with closeOnPress', () => {
      it("ui-sdk's Tooltip receives it", async () => {
        await render(() => viewTooltip({ closeOnPress: false }))
        expect(received(CONTENT, TooltipRoot)).toMatchObject({ props: { closeOnPress: false } })
      })
    })

    describe('without closeOnPress', () => {
      it("ui-sdk's Tooltip receives none", async () => {
        await render(() => viewTooltip())
        expect(received(CONTENT, TooltipRoot)!.props.closeOnPress).toBeUndefined()
      })
    })
  })

  describe('Prop type', () => {
    describe('with type', () => {
      it("ui-sdk's Tooltip receives it", async () => {
        await render(() => viewTooltip({ type: 'label' }))
        expect(received(CONTENT, TooltipRoot)).toMatchObject({ props: { type: 'label' } })
      })
    })

    describe('with type unknown', () => {
      it.each(['title', undefined])("ui-sdk's Tooltip receives none with %s", async (type) => {
        await render(() => viewTooltip({ type }))
        expect(received(CONTENT, TooltipRoot)!.props.type).toBeUndefined()
      })
    })
  })

  describe('Prop side', () => {
    describe('with side', () => {
      it("ui-sdk's TooltipContent receives it", async () => {
        await render(() => viewTooltip({ side: 'bottom' }))
        expect(received(CONTENT, TooltipContent)).toMatchObject({ props: { side: 'bottom' } })
      })
    })

    describe('with side unknown', () => {
      it.each(['center', undefined])(
        "ui-sdk's TooltipContent receives top with %s",
        async (side) => {
          await render(() => viewTooltip({ side }))
          expect(received(CONTENT, TooltipContent)).toMatchObject({ props: { side: 'top' } })
        },
      )
    })
  })

  describe('Prop align', () => {
    describe('with align', () => {
      it("ui-sdk's TooltipContent receives it", async () => {
        await render(() => viewTooltip({ align: 'start' }))
        expect(received(CONTENT, TooltipContent)).toMatchObject({ props: { align: 'start' } })
      })
    })

    describe('with align unknown', () => {
      it.each(['top', undefined])(
        "ui-sdk's TooltipContent receives center with %s",
        async (align) => {
          await render(() => viewTooltip({ align }))
          expect(received(CONTENT, TooltipContent)).toMatchObject({ props: { align: 'center' } })
        },
      )
    })
  })

  describe('Prop sideOffset', () => {
    describe('with sideOffset', () => {
      it("ui-sdk's TooltipContent receives it", async () => {
        await render(() => viewTooltip({ sideOffset: 12 }))
        expect(received(CONTENT, TooltipContent)).toMatchObject({ props: { sideOffset: 12 } })
      })
    })
  })

  describe('Prop alignOffset', () => {
    describe('with alignOffset', () => {
      it("ui-sdk's TooltipContent receives it", async () => {
        await render(() => viewTooltip({ alignOffset: 12 }))
        expect(received(CONTENT, TooltipContent)).toMatchObject({ props: { alignOffset: 12 } })
      })
    })
  })

  describe('Prop collisionPadding', () => {
    describe('with collisionPadding', () => {
      it("ui-sdk's TooltipContent receives it", async () => {
        await render(() => viewTooltip({ collisionPadding: 16 }))
        expect(received(CONTENT, TooltipContent)).toMatchObject({ props: { collisionPadding: 16 } })
      })
    })
  })

  describe('Prop anchor', () => {
    describe('with anchor', () => {
      it("ui-sdk's TooltipContent receives it", async () => {
        await render(() => viewTooltip({ anchor: '#field' }))
        expect(received(CONTENT, TooltipContent)).toMatchObject({ props: { anchor: '#field' } })
      })
    })
  })

  describe('Prop container', () => {
    describe('with container', () => {
      it("ui-sdk's Tooltip receives it", async () => {
        await render(() => viewTooltip({ container: document.body }))
        expect(received(CONTENT, TooltipRoot)!.props.container).toBe(document.body)
      })
    })
  })

  describe('Emit openChange', () => {
    describe('openChange', () => {
      it('the tooltip emits it once, with the same values', async () => {
        const onOpenChange = vi.fn()
        await render(() => viewTooltip({ onOpenChange }))
        await focusTrigger()
        expect(onOpenChange).toHaveBeenCalledExactlyOnceWith(true, expect.anything())
      })
    })
  })

  describe('Emit openChangeComplete', () => {
    describe('openChangeComplete', () => {
      it('the tooltip emits it once, with the same value', async () => {
        const onOpenChangeComplete = vi.fn()
        await render(() => viewTooltip({ onOpenChangeComplete }))
        await focusTrigger()
        await expect.poll(() => onOpenChangeComplete.mock.calls).toEqual([[true]])
      })
    })
  })

  describe('Slot default', () => {
    describe('with default slot', () => {
      const slotProps: TooltipSlotProps[] = []

      beforeEach(async () => {
        await render(() => (
          <Tooltip text="Add to library">
            {{
              default: (props: TooltipSlotProps) => {
                slotProps.push(props)
                return <button type="button">Library</button>
              },
            }}
          </Tooltip>
        ))
      })

      it("its element is ui-sdk's TooltipTrigger", () => {
        expect(received(TRIGGER, TooltipTrigger)).toBeDefined()
      })

      it("the slot receives the state of ui-sdk's trigger (open)", () => {
        expect(slotProps.at(-1)!.state).toBeDefined()
      })

      it("the slot receives the props of ui-sdk's trigger", () => {
        expect(slotProps.at(-1)!.props).toBeDefined()
      })
    })
  })

  describe('Slot content', () => {
    describe('with content slot', () => {
      const states: TooltipContentState[] = []

      beforeEach(async () => {
        await render(() => (
          <Tooltip text="Add to library">
            {{
              default: () => <button type="button">Library</button>,
              content: ({ state }: { state: TooltipContentState }) => {
                states.push(state)
                return <b>Slot</b>
              },
            }}
          </Tooltip>
        ))
      })

      it('the content shows the slot, without the text', () => {
        expect(one(CONTENT)!.innerHTML).toContain('<b>Slot</b>')
        expect(one(CONTENT)!.textContent).toBe('Slot')
      })

      it("the slot receives the state of ui-sdk's content (open, instant, payload)", () => {
        expect(states.at(-1)).toBeDefined()
      })
    })
  })

  describe('Slot shortcut', () => {
    describe('with shortcut slot', () => {
      const slotProps: ShortcutSlotProps[] = []

      beforeEach(async () => {
        await render(() => (
          <Tooltip text="Save" shortcut="mod+s">
            {{
              default: () => <button type="button">Save</button>,
              shortcut: (props: ShortcutSlotProps) => {
                slotProps.push(props)
                return <b>Keys</b>
              },
            }}
          </Tooltip>
        ))
      })

      it('its element shows in place of the Kbd', () => {
        expect(one(SHORTCUT)!.tagName).toBe('B')
        expect(one(CONTENT)!.textContent).toBe('SaveKeys')
      })

      it("its element is ui-sdk's TooltipShortcut", () => {
        expect(received(SHORTCUT, TooltipShortcut)).toBeDefined()
      })

      it("the slot receives the state of ui-sdk's shortcut (text)", () => {
        expect(slotProps.at(-1)!.state).toBeDefined()
      })

      it("the slot receives the props of ui-sdk's shortcut", () => {
        expect(slotProps.at(-1)!.props).toBeDefined()
      })
    })
  })
})
