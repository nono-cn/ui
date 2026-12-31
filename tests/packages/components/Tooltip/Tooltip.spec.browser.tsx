import { beforeEach, describe, expect, it, vi } from 'vitest'
import { render } from 'vitest-browser-vue'
import { userEvent } from 'vitest/browser'
import {
  TooltipArrow,
  TooltipContent,
  Tooltip as TooltipRoot,
  TooltipShortcut,
  TooltipTrigger,
} from '@ui-sdk/vue/tooltip'
import { ref } from 'vue'
import {
  Kbd,
  Tooltip,
  type TooltipContentState,
  type TooltipProps,
  type TooltipShortcutState,
  type TooltipTriggerState,
} from '@nono/ui'
import { all, focused, one } from '@test/shared/dom'
import { kbdText } from '@test/shared/looks'
import { received } from '@test/shared/received'
import { setMotion } from '@test/shared/states'
import { color, expectStyle, radius, shadow, spacing, text } from '@test/shared/styles'
import { uiTests } from '@test/shared/ui'

const CONTENT = '[data-ui="tooltip-content"]'
const SHORTCUT = '[data-ui="tooltip-shortcut"]'
const ARROW = '[data-ui="tooltip-arrow"]'
const TRIGGER = '[data-testid="trigger"]'

const viewTooltip = (props: Record<string, unknown> = {}) => (
  <div style="padding: 20rem">
    <Tooltip text="Add to library" {...props}>
      <button type="button" data-testid="trigger">
        Library
      </button>
    </Tooltip>
  </div>
)

const renderOpen = async (props: Record<string, unknown> = {}) => {
  await render(viewTooltip({ defaultOpen: true, ...props }))
  await expect.poll(() => one(CONTENT)!.hasAttribute('data-side')).toBe(true)
}

const renderExposed = async (props: Record<string, unknown> = {}) => {
  const expose = ref<InstanceType<typeof Tooltip>>()
  const onOpenChange = vi.fn()
  await render(() => viewTooltip({ ...props, onOpenChange, ref: expose }))
  return { tooltip: expose.value!, onOpenChange }
}

const focusTrigger = () => userEvent.keyboard('{Tab}')

describe('Tooltip', () => {
  describe('Ui', () => {
    uiTests({
      name: 'tooltip',
      nodes: ['content', 'shortcut', 'arrow'],
      kept: { content: ['id', 'role'] },
      render: (props) => viewTooltip({ shortcut: 'mod+s', arrow: true, ...props }),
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

      it('it is never wider than the room there is', () => {
        expectStyle(CONTENT, { maxWidth: 'var(--available-width)' })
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

      it('it has a medium shadow', () => {
        expectStyle(CONTENT, { boxShadow: shadow('md') })
      })

      it('its text is extra small', () => {
        expectStyle(CONTENT, { fontSize: text('xs') })
      })

      it('its lines have a similar length', () => {
        expect(one(CONTENT)).toHaveStyle({ textWrapStyle: 'balance' })
      })

      it('its opacity and its scale change smoothly', async () => {
        await setMotion('no-preference')
        expect(one(CONTENT)).toHaveStyle({ transitionProperty: 'opacity, scale' })
      })

      it('it grows from its trigger', () => {
        expectStyle(CONTENT, { transformOrigin: 'var(--transform-origin)' })
      })

      it('it starts to open transparent and slightly smaller', async () => {
        await setMotion('no-preference')
        one(CONTENT)!.setAttribute('data-starting-style', '')
        expect(one(CONTENT)).toHaveStyle({ opacity: '0' })
        expectStyle(CONTENT, { scale: '95%' })
      })

      it('it ends closing transparent and slightly smaller', async () => {
        await setMotion('no-preference')
        one(CONTENT)!.removeAttribute('data-starting-style')
        one(CONTENT)!.setAttribute('data-ending-style', '')
        expect(one(CONTENT)).toHaveStyle({ opacity: '0' })
        expectStyle(CONTENT, { scale: '95%' })
      })

      it.each(['data-starting-style', 'data-ending-style'])(
        'it opens and closes at its full size when the user prefers reduced motion, with %s',
        (attribute) => {
          one(CONTENT)!.setAttribute(attribute, '')
          expect(one(CONTENT)).toHaveStyle({ opacity: '0', scale: 'none' })
        },
      )

      it('it does not animate when it opens at once', async () => {
        const { tooltip } = await renderExposed()
        tooltip.setOpen(true)
        const last = () => all(CONTENT).at(-1)!
        await expect.poll(() => last().hasAttribute('data-instant')).toBe(true)
        expect(last()).toHaveStyle({ transitionProperty: 'none' })
      })
    })
  })

  describe('Prop text', () => {
    describe('with text', () => {
      it('the content shows Add to library', async () => {
        await render(viewTooltip({ text: 'Add to library' }))
        expect(one(CONTENT)!.textContent).toBe('Add to library')
      })
    })
  })

  describe('Prop shortcut', () => {
    describe('with shortcut', () => {
      beforeEach(async () => {
        await render(viewTooltip({ shortcut: 'mod+s' }))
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
        await render(viewTooltip({ shortcut }))
        expect(one(CONTENT)!.textContent).toBe('Add to library')
        expect(one(SHORTCUT)).toBeNull()
      })

      it.each(['', undefined])(
        'there is no shortcut with %j and the shortcut slot',
        async (shortcut) => {
          await render(() => (
            <Tooltip text="Save" shortcut={shortcut}>
              {{
                default: () => <button type="button">Save</button>,
                shortcut: () => <span>Keys</span>,
              }}
            </Tooltip>
          ))
          expect(one(CONTENT)!.textContent).toBe('Save')
          expect(one(SHORTCUT)).toBeNull()
        },
      )
    })
  })

  describe('Prop open', () => {
    describe('with open', () => {
      it("ui-sdk's Tooltip receives it", async () => {
        await render(viewTooltip({ open: true }))
        expect(received(CONTENT, TooltipRoot)).toMatchObject({ props: { open: true } })
      })
    })

    describe('without open', () => {
      it("ui-sdk's Tooltip receives none", async () => {
        await render(viewTooltip())
        expect(received(CONTENT, TooltipRoot)!.props.open).toBeUndefined()
      })
    })

    describe('opening updates the model', () => {
      it('it emits update:open once, with true', async () => {
        const onUpdate = vi.fn()
        await render(viewTooltip({ 'onUpdate:open': onUpdate }))
        await focusTrigger()
        expect(onUpdate).toHaveBeenCalledExactlyOnceWith(true)
      })
    })
  })

  describe('Prop defaultOpen', () => {
    describe('with defaultOpen', () => {
      it("ui-sdk's Tooltip receives it", async () => {
        await render(viewTooltip({ defaultOpen: true }))
        expect(received(CONTENT, TooltipRoot)).toMatchObject({ props: { defaultOpen: true } })
      })
    })
  })

  describe('Prop delay', () => {
    describe('with delay', () => {
      it("ui-sdk's Tooltip receives it", async () => {
        await render(viewTooltip({ delay: 100 }))
        expect(received(CONTENT, TooltipRoot)).toMatchObject({ props: { delay: 100 } })
      })
    })
  })

  describe('Prop closeDelay', () => {
    describe('with closeDelay', () => {
      it("ui-sdk's Tooltip receives it", async () => {
        await render(viewTooltip({ closeDelay: 200 }))
        expect(received(CONTENT, TooltipRoot)).toMatchObject({ props: { closeDelay: 200 } })
      })
    })
  })

  describe('Prop disabled', () => {
    describe('with disabled', () => {
      it("ui-sdk's Tooltip receives it", async () => {
        await render(viewTooltip({ disabled: true }))
        expect(received(CONTENT, TooltipRoot)).toMatchObject({ props: { disabled: true } })
      })
    })
  })

  describe('Prop toggleable', () => {
    describe('with toggleable', () => {
      it("ui-sdk's Tooltip receives it", async () => {
        await render(viewTooltip({ toggleable: true }))
        expect(received(CONTENT, TooltipRoot)).toMatchObject({ props: { toggleable: true } })
      })
    })
  })

  describe('Prop closeOnPress', () => {
    describe('with closeOnPress false', () => {
      it("ui-sdk's Tooltip receives it", async () => {
        await render(viewTooltip({ closeOnPress: false }))
        expect(received(CONTENT, TooltipRoot)).toMatchObject({ props: { closeOnPress: false } })
      })
    })

    describe('without closeOnPress', () => {
      it("ui-sdk's Tooltip receives none", async () => {
        await render(viewTooltip())
        expect(received(CONTENT, TooltipRoot)!.props.closeOnPress).toBeUndefined()
      })
    })
  })

  describe('Prop type', () => {
    describe('with type', () => {
      it("ui-sdk's Tooltip receives it", async () => {
        await render(viewTooltip({ type: 'label' }))
        expect(received(CONTENT, TooltipRoot)).toMatchObject({ props: { type: 'label' } })
      })
    })
  })

  describe('Prop side', () => {
    describe('with side', () => {
      it("ui-sdk's TooltipContent receives it", async () => {
        await render(viewTooltip({ side: 'bottom' }))
        expect(received(CONTENT, TooltipContent)).toMatchObject({ props: { side: 'bottom' } })
      })
    })

    describe('with side unknown', () => {
      it.each(['center', undefined])(
        "ui-sdk's TooltipContent receives top with %s",
        async (side) => {
          await render(viewTooltip({ side }))
          expect(received(CONTENT, TooltipContent)).toMatchObject({ props: { side: 'top' } })
        },
      )
    })
  })

  describe('Prop align', () => {
    describe('with align', () => {
      it("ui-sdk's TooltipContent receives it", async () => {
        await render(viewTooltip({ align: 'start' }))
        expect(received(CONTENT, TooltipContent)).toMatchObject({ props: { align: 'start' } })
      })
    })

    describe('with align unknown', () => {
      it.each(['top', undefined])(
        "ui-sdk's TooltipContent receives center with %s",
        async (align) => {
          await render(viewTooltip({ align }))
          expect(received(CONTENT, TooltipContent)).toMatchObject({ props: { align: 'center' } })
        },
      )
    })
  })

  describe('Prop sideOffset', () => {
    describe('with sideOffset', () => {
      it.each([
        { sideOffset: 0, arrow: true },
        { sideOffset: 0, arrow: false },
        { sideOffset: 12, arrow: true },
        { sideOffset: 12, arrow: false },
      ])(
        "ui-sdk's TooltipContent receives $sideOffset, with arrow $arrow",
        async ({ sideOffset, arrow }) => {
          await render(viewTooltip({ sideOffset, arrow }))
          expect(received(CONTENT, TooltipContent)).toMatchObject({ props: { sideOffset } })
        },
      )
    })

    describe('without sideOffset and with arrow', () => {
      it("ui-sdk's TooltipContent receives 8", async () => {
        await render(viewTooltip({ arrow: true }))
        expect(received(CONTENT, TooltipContent)).toMatchObject({ props: { sideOffset: 8 } })
      })
    })

    describe('without sideOffset and arrow', () => {
      it("ui-sdk's TooltipContent receives no sideOffset", async () => {
        await render(viewTooltip())
        expect(received(CONTENT, TooltipContent)!.props.sideOffset).toBeUndefined()
      })
    })
  })

  describe('Prop alignOffset', () => {
    describe('with alignOffset', () => {
      it("ui-sdk's TooltipContent receives it", async () => {
        await render(viewTooltip({ alignOffset: 12 }))
        expect(received(CONTENT, TooltipContent)).toMatchObject({ props: { alignOffset: 12 } })
      })
    })
  })

  describe('Prop collisionPadding', () => {
    describe('with collisionPadding', () => {
      it("ui-sdk's TooltipContent receives it", async () => {
        await render(viewTooltip({ collisionPadding: 16 }))
        expect(received(CONTENT, TooltipContent)).toMatchObject({ props: { collisionPadding: 16 } })
      })
    })
  })

  describe('Prop anchor', () => {
    describe('with anchor', () => {
      it("ui-sdk's TooltipContent receives it", async () => {
        await render(viewTooltip({ anchor: '#field' }))
        expect(received(CONTENT, TooltipContent)).toMatchObject({ props: { anchor: '#field' } })
      })
    })
  })

  describe('Prop container', () => {
    describe('with container', () => {
      it("ui-sdk's Tooltip receives it", async () => {
        await render(viewTooltip({ container: document.body }))
        expect(received(CONTENT, TooltipRoot)!.props.container).toBe(document.body)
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
        hidden: { borderTopColor: 'rgba(0, 0, 0, 0)', borderLeftColor: 'rgba(0, 0, 0, 0)' },
      },
      {
        side: 'right',
        edge: 'left',
        shown: ['bottom', 'left'],
        half: { left: '-5px' },
        border: { borderBottomColor: color('border'), borderLeftColor: color('border') },
        hidden: { borderTopColor: 'rgba(0, 0, 0, 0)', borderRightColor: 'rgba(0, 0, 0, 0)' },
      },
      {
        side: 'bottom',
        edge: 'top',
        shown: ['top', 'left'],
        half: { top: '-5px' },
        border: { borderTopColor: color('border'), borderLeftColor: color('border') },
        hidden: { borderRightColor: 'rgba(0, 0, 0, 0)', borderBottomColor: 'rgba(0, 0, 0, 0)' },
      },
      {
        side: 'left',
        edge: 'right',
        shown: ['top', 'right'],
        half: { right: '-5px' },
        border: { borderTopColor: color('border'), borderRightColor: color('border') },
        hidden: { borderBottomColor: 'rgba(0, 0, 0, 0)', borderLeftColor: 'rgba(0, 0, 0, 0)' },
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

    describe('with arrow and arrowPadding', () => {
      it("ui-sdk's TooltipContent receives arrowPadding", async () => {
        await render(viewTooltip({ arrow: true, arrowPadding: 12 }))
        expect(received(CONTENT, TooltipContent)).toMatchObject({ props: { arrowPadding: 12 } })
      })
    })

    describe('without arrow', () => {
      it('there is no arrow', async () => {
        await render(viewTooltip())
        expect(one(CONTENT)).not.toBeNull()
        expect(one(ARROW)).toBeNull()
      })
    })
  })

  describe('Emit openChange', () => {
    describe('openChange', () => {
      it('the tooltip emits it once, with the same values', async () => {
        const onOpenChange = vi.fn()
        await render(viewTooltip({ onOpenChange }))
        await focusTrigger()
        expect(onOpenChange).toHaveBeenCalledExactlyOnceWith(
          true,
          expect.objectContaining({ reason: 'trigger-focus' }),
        )
      })
    })
  })

  describe('Emit openChangeComplete', () => {
    describe('openChangeComplete', () => {
      it('the tooltip emits it once, with the same value', async () => {
        const onOpenChangeComplete = vi.fn()
        await render(viewTooltip({ onOpenChangeComplete }))
        await focusTrigger()
        await expect.poll(() => onOpenChangeComplete.mock.calls).toEqual([[true]])
      })
    })
  })

  describe('Slot default', () => {
    describe('with default slot', () => {
      beforeEach(async () => {
        await render(() => (
          <section>
            <Tooltip text="Opens the library">
              <a href="#library" data-testid="trigger">
                Library
              </a>
            </Tooltip>
          </section>
        ))
      })

      it("the link is ui-sdk's TooltipTrigger", () => {
        expect(received(TRIGGER, TooltipTrigger)).toBeDefined()
      })

      it('there is no element of the tooltip around it', () => {
        expect(one(TRIGGER)!.parentElement!.tagName).toBe('SECTION')
      })

      it('it has no type', () => {
        expect(one(TRIGGER)).not.toHaveAttribute('type')
      })
    })

    describe('with default slot and a type', () => {
      it('the button keeps it', async () => {
        await render(() => (
          <Tooltip text="Saves the changes">
            <button type="submit" data-testid="trigger">
              Save
            </button>
          </Tooltip>
        ))
        expect(one(TRIGGER)).toHaveAttribute('type', 'submit')
      })
    })

    describe('with default slot and an aria-describedby', () => {
      it('the button is described by its own and by the content, in that order', async () => {
        await render(() => (
          <Tooltip text="Saves the changes">
            <button type="button" aria-describedby="help" data-testid="trigger">
              Save
            </button>
          </Tooltip>
        ))
        expect(one(TRIGGER)).toHaveAttribute('aria-describedby', `help ${one(CONTENT)!.id}`)
      })
    })

    describe('with default slot and an open', () => {
      it('it receives open as false before and as true after', async () => {
        const slotProps: TooltipTriggerState[] = []
        await render(() => (
          <Tooltip text="Add to library">
            {{
              default: (props: TooltipTriggerState) => {
                slotProps.push(props)
                return <button type="button">Library</button>
              },
            }}
          </Tooltip>
        ))
        expect(slotProps.at(-1)).toEqual({ open: false })
        await focusTrigger()
        await expect.poll(() => slotProps.at(-1)).toEqual({ open: true })
      })
    })
  })

  describe('Slot content', () => {
    describe('with content slot', () => {
      it.each<TooltipProps>([{ text: 'Add to library' }, { text: undefined }])(
        'the slot content shows in the content, in place of the text, with text $text',
        async (props) => {
          await render(() => (
            <Tooltip {...props}>
              {{
                default: () => <button type="button">Library</button>,
                content: () => <b>Slot</b>,
              }}
            </Tooltip>
          ))
          expect(one(`${CONTENT} > b`)).not.toBeNull()
          expect(one(CONTENT)!.textContent).toBe('Slot')
        },
      )

      it('it receives the same props as the default slot', async () => {
        const slotProps: TooltipContentState[] = []
        await render(() => (
          <Tooltip>
            {{
              default: () => <button type="button">Library</button>,
              content: (props: TooltipContentState) => {
                slotProps.push(props)
                return <b>Slot</b>
              },
            }}
          </Tooltip>
        ))
        expect(slotProps.at(-1)).toEqual({ open: false })
        await focusTrigger()
        await expect.poll(() => slotProps.at(-1)).toEqual({ open: true })
      })
    })
  })

  describe('Slot shortcut', () => {
    describe('with shortcut slot', () => {
      const slotProps: TooltipShortcutState[] = []

      beforeEach(async () => {
        slotProps.length = 0
        await render(() => (
          <Tooltip text="Save" shortcut="mod+s">
            {{
              default: () => <button type="button">Save</button>,
              shortcut: (props: TooltipShortcutState) => {
                slotProps.push(props)
                return <span>Keys</span>
              },
            }}
          </Tooltip>
        ))
      })

      it('the span shows in place of the Kbd', () => {
        expect(one(SHORTCUT)!.tagName).toBe('SPAN')
        expect(one(CONTENT)!.textContent).toBe('SaveKeys')
      })

      it("the span is ui-sdk's TooltipShortcut", () => {
        expect(received(SHORTCUT, TooltipShortcut)).toBeDefined()
      })

      it('the slot receives text, the shortcut as a Kbd shows it', async () => {
        const keys = await kbdText('mod+s')
        await expect.poll(() => slotProps.at(-1)).toEqual({ text: keys })
      })
    })
  })

  describe('Expose setOpen, close, toggle, isOpen and focus', () => {
    describe('the methods of the controller', () => {
      const cause = { reason: 'trigger-press', event: new MouseEvent('click') } as const

      it('setOpen reaches it, with its value and options, and returns what it returns', async () => {
        const { tooltip, onOpenChange } = await renderExposed()
        expect(tooltip.setOpen(true, cause)).toBe(true)
        expect(onOpenChange).toHaveBeenCalledExactlyOnceWith(true, expect.objectContaining(cause))
      })

      it('close reaches it, with its options, and returns what it returns', async () => {
        const { tooltip, onOpenChange } = await renderExposed({ defaultOpen: true })
        expect(tooltip.close(cause)).toBe(true)
        expect(onOpenChange).toHaveBeenCalledExactlyOnceWith(false, expect.objectContaining(cause))
      })

      it('toggle reaches it, with its options, and returns what it returns', async () => {
        const { tooltip, onOpenChange } = await renderExposed({ defaultOpen: true })
        expect(tooltip.toggle(cause)).toBe(true)
        expect(onOpenChange).toHaveBeenCalledExactlyOnceWith(false, expect.objectContaining(cause))
      })

      it('isOpen returns whether it is open', async () => {
        const { tooltip } = await renderExposed({ defaultOpen: true })
        expect(tooltip.isOpen()).toBe(true)
      })

      it('focus reaches it', async () => {
        const { tooltip } = await renderExposed()
        tooltip.focus()
        expect(focused(TRIGGER)).toBe(true)
      })
    })
  })
})
