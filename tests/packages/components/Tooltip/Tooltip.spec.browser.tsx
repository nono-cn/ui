import { beforeEach, describe, expect, it } from 'vitest'
import { render } from 'vitest-browser-vue'
import { userEvent } from 'vitest/browser'
import { TooltipContent, TooltipTrigger } from '@ui-sdk/vue/tooltip'
import { Tooltip, type TooltipContentState, type TooltipSlots } from '@nono/ui'
import { one } from '@test/shared/dom'
import { received } from '@test/shared/received'
import { color, expectStyle, radius, shadow, spacing, text } from '@test/shared/styles'
import { attrsTests, uiTests } from '@test/shared/ui'

const CONTENT = '[data-ui="tooltip-content"]'
const TRIGGER = 'button'

type TooltipSlotProps = Parameters<NonNullable<TooltipSlots['default']>>[0]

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
      nodes: ['content'],
      kept: { content: ['id', 'role'] },
      render: viewTooltip,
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
})
