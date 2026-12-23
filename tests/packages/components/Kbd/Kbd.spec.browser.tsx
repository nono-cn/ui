import { beforeEach, describe, expect, it } from 'vitest'
import { render } from 'vitest-browser-vue'
import { defineComponent } from 'vue'
import { Kbd, useShortcut, type KbdState, type KbdVariant } from '@nono/ui'
import { expectFill } from '@test/shared/colors'
import { one } from '@test/shared/dom'
import { kbdText } from '@test/shared/looks'
import { reactivityTests } from '@test/shared/reactivity'
import { attrsTests, uiTests } from '@test/shared/ui'

const ROOT = '[data-ui="kbd-root"]'

const shortcutText = async (shortcut: string) => {
  const Hint = defineComponent(() => {
    const { text } = useShortcut(shortcut, () => {})
    return () => text.value
  })
  return (await render(Hint)).container.textContent
}

const viewKbd = (props: Record<string, unknown> = {}) => <Kbd shortcut="k" {...props} />

describe('Kbd', () => {
  describe('Ui', () => {
    uiTests({ name: 'kbd', nodes: ['root'], render: viewKbd })
  })

  describe('Attrs', () => {
    attrsTests({ name: 'kbd', render: viewKbd })
  })

  describe('Reactivity', () => {
    reactivityTests({ render: viewKbd, changes: { shortcut: ['k', 'j'] } })
  })

  describe('Base', () => {
    describe('every kbd', () => {
      beforeEach(async () => {
        await render(Kbd)
      })

      it('it is a kbd', () => {
        expect(one(ROOT)!.tagName).toBe('KBD')
      })
    })
  })

  describe('Prop shortcut', () => {
    describe('with shortcut', () => {
      it('it shows the text that useShortcut gives for it', async () => {
        const expected = await shortcutText('mod+k')
        await render(Kbd, { props: { shortcut: 'mod+k' } })
        await expect.poll(() => one(ROOT)!.textContent).toBe(expected)
      })
    })

    describe('with shortcut empty', () => {
      it.each(['', undefined])('it is an empty kbd, with no text, with %s', async (shortcut) => {
        await render(Kbd, { props: { shortcut } })
        expect(one(ROOT)!.textContent).toBe('')
      })
    })
  })

  describe('Prop variant', () => {
    describe('with variant unknown', () => {
      it.each(['ghost', undefined])('it looks like subtle with %s', async (variant) => {
        const unknown = (await render(viewKbd({ variant: variant as KbdVariant | undefined })))
          .container
        const subtle = (await render(viewKbd({ variant: 'subtle' }))).container
        expect(unknown.innerHTML).toBe(subtle.innerHTML)
      })
    })
  })

  describe('Prop color', () => {
    describe('with color unknown', () => {
      it.each([undefined, '#db2777'])('it looks like neutral with %s', async (color) => {
        const unknown = (await render(viewKbd({ color }))).container
        const neutral = (await render(viewKbd({ color: 'neutral' }))).container
        expect(unknown.innerHTML).toBe(neutral.innerHTML)
      })

      it('where the theme does not define --missing, its fill is neutral', async () => {
        await render(Kbd, { props: { color: 'missing' } })
        expectFill(one(ROOT)!, 'kbd', 'neutral')
      })
    })
  })

  describe('Prop size', () => {
    describe('with size unknown', () => {
      it.each(['xxl', undefined])('it looks like md with %s', async (size) => {
        const unknown = (await render(viewKbd({ size }))).container
        const md = (await render(viewKbd({ size: 'md' }))).container
        expect(unknown.innerHTML).toBe(md.innerHTML)
      })
    })
  })

  describe('Slot default', () => {
    describe('with default slot', () => {
      const received: KbdState[] = []

      beforeEach(() => {
        received.length = 0
      })

      it.each(['mod+k', undefined])(
        'the slot content shows in place of the shortcut text, with shortcut %s',
        async (shortcut) => {
          await render(() => <Kbd shortcut={shortcut}>{{ default: () => <b>Slot</b> }}</Kbd>)
          expect(one(ROOT)!.querySelector('b')).toHaveTextContent('Slot')
          expect(one(ROOT)).toHaveTextContent(/^Slot$/)
        },
      )

      it.each(['mod+k', undefined])(
        'it receives text, the shortcut as the kbd shows it without the slot, with shortcut %s',
        async (shortcut) => {
          await render(() => (
            <Kbd shortcut={shortcut}>
              {{
                default: (state: KbdState) => {
                  received.push(state)
                  return <b>Slot</b>
                },
              }}
            </Kbd>
          ))
          const expected = await kbdText(shortcut ?? '')
          await expect.poll(() => received.at(-1)?.text).toBe(expected)
        },
      )
    })
  })
})
