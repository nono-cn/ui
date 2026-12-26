import { beforeEach, describe, expect, it, vi } from 'vitest'
import { render } from 'vitest-browser-vue'
import { userEvent } from 'vitest/browser'
import { Chip, type ChipProps } from '@nono/ui'
import { expectFill } from '@test/shared/colors'
import { one } from '@test/shared/dom'
import { reactivityTests } from '@test/shared/reactivity'
import { attrsTests, uiTests } from '@test/shared/ui'

const ROOT = '[data-ui="chip-root"]'
const CONTENT = '[data-ui="chip-content"]'
const INDICATOR = '[data-ui="chip-indicator"]'

const viewChip = (props: Record<string, unknown> = {}) => (
  <Chip {...props}>{{ default: () => <span>Content</span> }}</Chip>
)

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
      beforeEach(async () => {
        await render(Chip)
      })

      it('it is a div', () => {
        expect(one(ROOT)!.tagName).toBe('DIV')
      })
    })
  })

  describe('Prop text', () => {
    describe('with text', () => {
      beforeEach(async () => {
        await render(Chip, { props: { text: '99+' } })
      })

      it('the indicator shows 99+', () => {
        expect(one(INDICATOR)).toHaveTextContent(/^99\+$/)
      })
    })

    describe('with text zero', () => {
      beforeEach(async () => {
        await render(Chip, { props: { text: 0 } })
      })

      it('the indicator shows 0', () => {
        expect(one(INDICATOR)).toHaveTextContent(/^0$/)
      })
    })

    describe('with text empty', () => {
      it.each(['', undefined])('the indicator shows no text with %j', async (text) => {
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
        const unknown = (await render(viewChip({ size, text: 3 }))).container
        const md = (await render(viewChip({ size: 'md', text: 3 }))).container
        expect(unknown.innerHTML).toBe(md.innerHTML)
      })
    })
  })

  describe('Prop position', () => {
    describe('with position unknown', () => {
      it.each(['center', undefined])('it looks like top-right with %s', async (position) => {
        const unknown = (await render(viewChip({ position }))).container
        const topRight = (await render(viewChip({ position: 'top-right' }))).container
        expect(unknown.innerHTML).toBe(topRight.innerHTML)
      })
    })
  })

  describe('Prop show', () => {
    describe('with show', () => {
      it.each([true, undefined])('the indicator is a span with %s', async (show) => {
        await render(viewChip({ show }))
        expect(one(INDICATOR)!.tagName).toBe('SPAN')
      })
    })

    describe('without show', () => {
      beforeEach(async () => {
        await render(viewChip({ show: false }))
      })

      it('only the content shows, with no indicator', () => {
        expect(one(CONTENT)).toHaveTextContent('Content')
        expect(one(INDICATOR)).toBeNull()
      })
    })
  })

  describe('Slot default', () => {
    describe('with default slot', () => {
      beforeEach(async () => {
        await render(() => <Chip>{{ default: () => <b>Slot</b> }}</Chip>)
      })

      it('the slot content shows in a div', () => {
        expect(one(CONTENT)!.tagName).toBe('DIV')
        expect(one(CONTENT)!.innerHTML).toBe('<b>Slot</b>')
      })
    })

    describe('without default slot', () => {
      beforeEach(async () => {
        await render(Chip)
      })

      it('only the indicator shows, with no content node', () => {
        expect(one(INDICATOR)).not.toBeNull()
        expect(one(CONTENT)).toBeNull()
      })
    })
  })

  describe('Slot indicator', () => {
    describe('with indicator slot', () => {
      it.each<ChipProps>([{ text: 3 }, { text: undefined }])(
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
