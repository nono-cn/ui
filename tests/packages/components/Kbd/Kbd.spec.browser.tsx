import { beforeEach, describe, expect, it } from 'vitest'
import { render } from 'vitest-browser-vue'
import { defineComponent } from 'vue'
import { Kbd, useShortcut, type KbdSize, type KbdState, type KbdVariant } from '@nono/ui'
import { expectFill, expectTokens } from '@test/shared/colors'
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

      it('it is as wide as its content, with its text centered', () => {
        expect(one(ROOT)).toHaveClass(
          'inline-flex',
          'w-fit',
          'items-center',
          'justify-center',
          'gap-1',
        )
      })

      it('it has a border and rounded corners', () => {
        expect(one(ROOT)).toHaveClass('rounded-md', 'border')
      })

      it('its text is monospace, medium weight and uppercase', () => {
        expect(one(ROOT)).toHaveClass('font-mono', 'font-medium', 'uppercase')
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
    describe('with variant solid', () => {
      beforeEach(async () => {
        await render(Kbd, { props: { variant: 'solid' } })
      })

      it('it has no visible border', () => {
        expect(one(ROOT)).toHaveClass('border-transparent')
      })

      it("it is filled with the color, with its text in the color's foreground", () => {
        expect(one(ROOT)).toHaveClass('bg-(--kbd-color)', 'text-(--kbd-color-foreground)')
      })
    })

    describe('with variant outline', () => {
      beforeEach(async () => {
        await render(Kbd, { props: { variant: 'outline' } })
      })

      it('it has a border in the text tone at 40%', () => {
        expect(one(ROOT)).toHaveClass('border-(--kbd-color-text)/40')
      })

      it('it has no background, with its text in the text tone', () => {
        expect(one(ROOT)).toHaveClass('bg-transparent', 'text-(--kbd-color-text)')
      })
    })

    describe('with variant soft', () => {
      beforeEach(async () => {
        await render(Kbd, { props: { variant: 'soft' } })
      })

      it('it has no visible border', () => {
        expect(one(ROOT)).toHaveClass('border-transparent')
      })

      it('its background is the color at 10%, with its text in the text tone', () => {
        expect(one(ROOT)).toHaveClass('bg-(--kbd-color)/10', 'text-(--kbd-color-text)')
      })
    })

    describe('with variant subtle', () => {
      beforeEach(async () => {
        await render(Kbd, { props: { variant: 'subtle' } })
      })

      it('it has a border in the text tone at 20%', () => {
        expect(one(ROOT)).toHaveClass('border-(--kbd-color-text)/20')
      })

      it('its background is the color at 10%, with its text in the text tone', () => {
        expect(one(ROOT)).toHaveClass('bg-(--kbd-color)/10', 'text-(--kbd-color-text)')
      })
    })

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
    describe.each(['primary', 'neutral', 'info', 'success', 'warning', 'error'])(
      'with color %s',
      (color) => {
        it(`it uses the --${color} tokens`, async () => {
          await render(Kbd, { props: { color } })
          expectTokens(one(ROOT)!, 'kbd', color)
        })
      },
    )

    describe('with color custom token', () => {
      it('it uses --custom, --custom-foreground and --custom-text', async () => {
        await render(() => (
          <div style="--custom: rgb(1, 2, 3); --custom-foreground: rgb(4, 5, 6); --custom-text: rgb(7, 8, 9)">
            <Kbd color="custom" />
          </div>
        ))
        expectTokens(one(ROOT)!, 'kbd', 'custom')
      })

      it('where the theme does not define --custom, it is neutral', async () => {
        await render(Kbd, { props: { color: 'custom' } })
        expectFill(one(ROOT)!, 'kbd', 'neutral')
      })
    })

    describe('with color not a token', () => {
      it.each(['#db2777', undefined])('it is neutral with %s', async (color) => {
        await render(Kbd, { props: { color } })
        expectTokens(one(ROOT)!, 'kbd', 'neutral')
      })
    })
  })

  describe('Prop size', () => {
    describe.each<{ size: KbdSize; looks: string; root: string[] }>([
      {
        size: 'sm',
        looks: 'the smallest, with tiny text',
        root: ['h-4', 'min-w-4', 'px-1', 'text-[10px]'],
      },
      {
        size: 'md',
        looks: 'medium, with tiny text',
        root: ['h-5', 'min-w-5', 'px-1', 'text-[11px]'],
      },
      {
        size: 'lg',
        looks: 'the largest, with extra small text',
        root: ['h-6', 'min-w-6', 'px-1', 'text-xs'],
      },
    ])('with size $size', ({ size, looks, root }) => {
      it(`it is ${looks}`, async () => {
        await render(Kbd, { props: { size } })
        expect(one(ROOT)).toHaveClass(...root)
      })
    })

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
