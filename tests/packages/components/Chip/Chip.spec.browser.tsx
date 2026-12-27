import { beforeEach, describe, expect, it, vi } from 'vitest'
import { render } from 'vitest-browser-vue'
import { userEvent } from 'vitest/browser'
import { Chip, type ChipProps } from '@nono/ui'
import { ChipContent, ChipIndicator, ChipRoot } from '@/components/Chip/anatomy'
import { expectFill } from '@test/shared/colors'
import { one } from '@test/shared/dom'
import { reactivityTests } from '@test/shared/reactivity'
import { received } from '@test/shared/received'
import { attrsTests, uiTests } from '@test/shared/ui'

const ROOT = '[data-ui="chip-root"]'
const CONTENT = '[data-ui="chip-content"]'
const INDICATOR = '[data-ui="chip-indicator"]'

const viewChip = (props: Record<string, unknown> = {}) => (
  <Chip text="3" {...props}>
    {{ default: () => 'Content' }}
  </Chip>
)

const expectSameLook = async (props: Record<string, unknown>, expected: ChipProps) => {
  const actual = (await render(viewChip(props))).container
  const reference = (await render(viewChip({ ...expected }))).container
  expect(actual.innerHTML).toBe(reference.innerHTML)
}

describe('Chip', () => {
  describe('Ui', () => {
    uiTests({ name: 'chip', nodes: ['root', 'content', 'indicator'], render: viewChip })
  })

  describe('Attrs', () => {
    attrsTests({ name: 'chip', render: viewChip })
  })

  describe('Reactivity', () => {
    reactivityTests({ render: viewChip, changes: { show: [true, false] } })
  })

  describe('Base', () => {
    describe('every chip', () => {
      it('its root is ChipRoot, a div', async () => {
        await render(Chip)
        expect(received(ROOT, ChipRoot)).toBeDefined()
        expect(one(ROOT)!.tagName).toBe('DIV')
      })

      it('the indicator is ChipIndicator, a span', async () => {
        await render(viewChip())
        expect(received(INDICATOR, ChipIndicator)).toBeDefined()
        expect(one(INDICATOR)!.tagName).toBe('SPAN')
      })
    })
  })

  describe('Prop text', () => {
    describe('with text', () => {
      it('the indicator shows 99+', async () => {
        await render(Chip, { props: { text: '99+' } })
        expect(one(INDICATOR)!.textContent).toBe('99+')
      })
    })

    describe('with text zero', () => {
      it('the indicator shows 0', async () => {
        await render(Chip, { props: { text: 0 } })
        expect(one(INDICATOR)!.textContent).toBe('0')
      })
    })

    describe('with text empty', () => {
      it.each(['', undefined])('the indicator is empty with %j', async (text) => {
        await render(Chip, { props: { text } })
        expect(one(INDICATOR)!.textContent).toBe('')
      })
    })
  })

  describe('Prop color', () => {
    describe('with color unknown', () => {
      it.each([undefined, '', '#db2777', 'missing'])(
        'it looks like primary with %j',
        async (color) => {
          await render(viewChip({ color }))
          expectFill(one(ROOT)!, 'chip', 'primary')
        },
      )
    })
  })

  describe('Prop size', () => {
    describe('with size unknown', () => {
      it.each(['xxl', undefined])('it looks like md with %s', async (size) => {
        await expectSameLook({ size }, { size: 'md' })
      })
    })
  })

  describe('Prop position', () => {
    describe('with position unknown', () => {
      it.each(['center', undefined])('it looks like top-right with %s', async (position) => {
        await expectSameLook({ position }, { position: 'top-right' })
      })
    })
  })

  describe('Prop show', () => {
    describe('with show', () => {
      it('ChipRoot receives it', async () => {
        await render(viewChip({ show: false }))
        expect(received(ROOT, ChipRoot)).toMatchObject({ props: { show: false } })
      })
    })
  })

  describe('Slot default', () => {
    describe('with default slot', () => {
      it('the slot content shows in ChipContent, a div before the indicator', async () => {
        await render(() => <Chip>{{ default: () => <b>Slot</b> }}</Chip>)
        expect(received(CONTENT, ChipContent)).toBeDefined()
        expect(one(CONTENT)!.tagName).toBe('DIV')
        expect(one(CONTENT)!.innerHTML).toBe('<b>Slot</b>')
        expect(one(CONTENT)!.nextElementSibling).toBe(one(INDICATOR))
      })
    })

    describe('without default slot', () => {
      it('only the indicator shows, with no content node', async () => {
        await render(Chip)
        expect(one(INDICATOR)).not.toBeNull()
        expect(one(CONTENT)).toBeNull()
      })
    })
  })

  describe('Slot indicator', () => {
    describe('with indicator slot', () => {
      it.each<ChipProps>([{ text: '3' }, { text: undefined }])(
        'the slot content shows in the indicator, in place of the text, with text $text',
        async (props) => {
          await render(() => <Chip {...props}>{{ indicator: () => <b>Slot</b> }}</Chip>)
          expect(one(INDICATOR)!.innerHTML).toBe('<b>Slot</b>')
        },
      )
    })
  })

  describe('Behavior pointer', () => {
    describe('pressing the indicator presses the content under it', () => {
      const onClick = vi.fn()

      beforeEach(async () => {
        onClick.mockClear()
        await render(() => (
          <Chip text="3" inset>
            <button class="size-10" onClick={onClick} />
          </Chip>
        ))
        await userEvent.click(one(INDICATOR)!, { force: true })
      })

      it('the button is clicked', () => {
        expect(onClick).toHaveBeenCalledOnce()
      })
    })
  })
})
