import { beforeEach, describe, expect, it, vi } from 'vitest'
import { render } from 'vitest-browser-vue'
import { userEvent } from 'vitest/browser'
import {
  TooltipArrow,
  TooltipContent,
  Tooltip as TooltipRoot,
  TooltipShortcut,
  TooltipTrigger,
  type TooltipController,
} from '@ui-sdk/vue/tooltip'
import { ref } from 'vue'
import { Kbd, Tooltip, type TooltipContentState, type TooltipSlots } from '@nono/ui'
import { one } from '@test/shared/dom'
import { kbdText } from '@test/shared/looks'
import { emitted, handed, received } from '@test/shared/received'
import { color, expectStyle, radius, shadow, spacing, text } from '@test/shared/styles'
import { attrsTest, uiTest } from '@test/shared/ui'

const CONTENT = '[data-ui="tooltip-content"]'
const SHORTCUT = '[data-ui="tooltip-shortcut"]'
const ARROW = '[data-ui="tooltip-arrow"]'
const TRIGGER = 'button'
const TRANSPARENT = 'rgba(0, 0, 0, 0)'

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

const renderOpen = async (props: Record<string, unknown> = {}) => {
  await render(() => viewTooltip(props))
  await focusTrigger()
  await expect.poll(() => one(CONTENT)!.hasAttribute('data-side')).toBe(true)
}

describe('Tooltip', () => {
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

    describe('update:open', () => {
      it('the tooltip emits it once, with the same value', async () => {
        const onUpdate = vi.fn()
        await render(() => viewTooltip({ 'onUpdate:open': onUpdate }))
        const values = emitted(CONTENT, TooltipRoot, 'update:open')
        expect(onUpdate).toHaveBeenCalledExactlyOnceWith(...values)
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

    describe('without defaultOpen', () => {
      it("ui-sdk's Tooltip receives none", async () => {
        await render(() => viewTooltip())
        expect(received(CONTENT, TooltipRoot)!.props.defaultOpen).toBeUndefined()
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
      it.each([
        { sideOffset: 12, arrow: false },
        { sideOffset: 0, arrow: true },
      ])(
        "ui-sdk's TooltipContent receives $sideOffset with arrow $arrow",
        async ({ sideOffset, arrow }) => {
          await render(() => viewTooltip({ sideOffset, arrow }))
          expect(received(CONTENT, TooltipContent)).toMatchObject({ props: { sideOffset } })
        },
      )
    })

    describe('without sideOffset and with arrow', () => {
      it("ui-sdk's TooltipContent receives 8", async () => {
        await render(() => viewTooltip({ arrow: true }))
        expect(received(CONTENT, TooltipContent)).toMatchObject({ props: { sideOffset: 8 } })
      })
    })

    describe('without sideOffset and arrow', () => {
      it("ui-sdk's TooltipContent receives none", async () => {
        await render(() => viewTooltip())
        expect(received(CONTENT, TooltipContent)!.props.sideOffset).toBeUndefined()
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

  describe('Prop arrow', () => {
    describe('with arrow', () => {
      beforeEach(async () => {
        await renderOpen({ arrow: true })
      })

      it("ui-sdk's TooltipArrow renders inside the content", () => {
        expect(received(ARROW, TooltipArrow)).toBeDefined()
        expect(one(CONTENT)).toContainElement(one(ARROW) as HTMLElement)
      })

      it('it is a small square', () => {
        expectStyle(ARROW, { width: spacing(2.5), height: spacing(2.5) })
      })

      it('it is tilted, so that a corner points at the trigger', () => {
        expect(one(ARROW)).toHaveStyle({ rotate: '45deg' })
      })

      it('it has the popover background', () => {
        expectStyle(ARROW, { backgroundColor: color('popover') })
      })

      it('the pointer goes through it', () => {
        expect(one(ARROW)).toHaveStyle({ pointerEvents: 'none' })
      })
    })

    describe.each([
      {
        side: 'top',
        edge: 'bottom',
        shown: ['right', 'bottom'],
        half: { bottom: '-5px' },
        border: { borderRightColor: color('border'), borderBottomColor: color('border') },
        hidden: { borderTopColor: TRANSPARENT, borderLeftColor: TRANSPARENT },
      },
      {
        side: 'right',
        edge: 'left',
        shown: ['bottom', 'left'],
        half: { left: '-5px' },
        border: { borderBottomColor: color('border'), borderLeftColor: color('border') },
        hidden: { borderTopColor: TRANSPARENT, borderRightColor: TRANSPARENT },
      },
      {
        side: 'bottom',
        edge: 'top',
        shown: ['top', 'left'],
        half: { top: '-5px' },
        border: { borderTopColor: color('border'), borderLeftColor: color('border') },
        hidden: { borderRightColor: TRANSPARENT, borderBottomColor: TRANSPARENT },
      },
      {
        side: 'left',
        edge: 'right',
        shown: ['top', 'right'],
        half: { right: '-5px' },
        border: { borderTopColor: color('border'), borderRightColor: color('border') },
        hidden: { borderBottomColor: TRANSPARENT, borderLeftColor: TRANSPARENT },
      },
    ])('with arrow and side $side', ({ side, edge, shown, half, border, hidden }) => {
      beforeEach(async () => {
        await renderOpen({ arrow: true, side })
        await expect.poll(() => one(ARROW)!.getAttribute('data-side')).toBe(side)
      })

      it(`the arrow is half out of the content's ${edge} edge`, () => {
        expect(one(ARROW)).toHaveStyle(half)
      })

      it(`only its ${shown.join(' and ')} sides show a border`, () => {
        expect(one(ARROW)).toHaveStyle({ borderStyle: 'solid', borderWidth: '1px', ...hidden })
        expectStyle(ARROW, border)
      })
    })

    describe('without arrow', () => {
      it('there is no arrow', async () => {
        await render(() => viewTooltip())
        expect(one(ARROW)).toBeNull()
      })
    })
  })

  describe('Prop arrowPadding', () => {
    describe('with arrowPadding', () => {
      it("ui-sdk's TooltipContent receives it", async () => {
        await render(() => viewTooltip({ arrowPadding: 12 }))
        expect(received(CONTENT, TooltipContent)).toMatchObject({ props: { arrowPadding: 12 } })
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

  describe('Prop ui', () => {
    describe('with ui', () => {
      uiTest({
        name: 'tooltip',
        nodes: { content: ['id', 'role'], shortcut: [Kbd], arrow: [] },
        states: { content: TooltipContent, shortcut: TooltipShortcut, arrow: TooltipArrow },
        render: (props) => viewTooltip({ shortcut: 'mod+s', arrow: true, ...props }),
      })
    })
  })

  describe('Attrs', () => {
    describe('with attrs', () => {
      attrsTest({
        name: 'tooltip',
        node: 'trigger',
        exclude: ['type'],
        ui: false,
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
  })

  describe('Emit openChange', () => {
    describe('openChange', () => {
      it('the tooltip emits it once, with the same values', async () => {
        const onOpenChange = vi.fn()
        await render(() => viewTooltip({ onOpenChange }))
        const values = emitted(CONTENT, TooltipRoot, 'openChange')
        expect(onOpenChange).toHaveBeenCalledExactlyOnceWith(...values)
      })
    })
  })

  describe('Emit openChangeComplete', () => {
    describe('openChangeComplete', () => {
      it('the tooltip emits it once, with the same value', async () => {
        const onOpenChangeComplete = vi.fn()
        await render(() => viewTooltip({ onOpenChangeComplete }))
        const values = emitted(CONTENT, TooltipRoot, 'openChangeComplete')
        expect(onOpenChangeComplete).toHaveBeenCalledExactlyOnceWith(...values)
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

      it("the slot receives the state of ui-sdk's trigger (open)", async () => {
        const { state } = await handed(TRIGGER, TooltipTrigger)
        expect(slotProps.at(-1)!.state).toBe(state)
      })

      it("the slot receives the props of ui-sdk's trigger", async () => {
        const { props } = await handed(TRIGGER, TooltipTrigger)
        expect(slotProps.at(-1)!.props).toBe(props)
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

      it("the slot receives the state of ui-sdk's content (open, instant)", async () => {
        const { state } = await handed(CONTENT, TooltipContent)
        expect(states.at(-1)).toBe(state)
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

      it("the slot receives the state of ui-sdk's shortcut (text)", async () => {
        const { state } = await handed(SHORTCUT, TooltipShortcut)
        expect(slotProps.at(-1)!.state).toBe(state)
      })

      it("the slot receives the props of ui-sdk's shortcut", async () => {
        const { props } = await handed(SHORTCUT, TooltipShortcut)
        expect(slotProps.at(-1)!.props).toBe(props)
      })
    })

    describe('with shortcut slot and without shortcut', () => {
      it('there is no shortcut', async () => {
        await render(() => (
          <Tooltip text="Save">
            {{
              default: () => <button type="button">Save</button>,
              shortcut: () => <b>Keys</b>,
            }}
          </Tooltip>
        ))
        expect(one(SHORTCUT)).toBeNull()
      })
    })
  })

  describe('Expose setOpen, close, toggle, isOpen and focus', () => {
    describe('the methods of the controller', () => {
      it.each(['setOpen', 'close', 'toggle', 'isOpen', 'focus'] as const)(
        "%s is the controller's own",
        async (method) => {
          const expose = ref<InstanceType<typeof Tooltip>>()
          await render(() => viewTooltip({ ref: expose }))
          const { controller } = received(CONTENT, TooltipRoot)!.props as {
            controller: TooltipController
          }
          expect(expose.value![method]).toBe(controller[method])
        },
      )
    })
  })
})
