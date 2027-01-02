import { beforeEach, describe, expect, it } from 'vitest'
import { render } from 'vitest-browser-vue'
import { defineComponent } from 'vue'
import { Icon, Kbd, themeColors, useShortcut, type KbdSize, type KbdState } from '@nono/ui'
import { KbdRoot } from '@/components/Kbd/anatomy'
import { customTokens, expectFill, expectTokens } from '@test/shared/colors'
import { one } from '@test/shared/dom'
import { kbdText } from '@test/shared/looks'
import { reactivityTests } from '@test/shared/reactivity'
import {
  alpha,
  expectFitWidth,
  expectStyle,
  radius,
  spacing,
  text,
  weight,
} from '@test/shared/styles'
import { attrsTest, uiTest } from '@test/shared/ui'

const ROOT = '[data-ui="kbd-root"]'

const viewKbd = (props: Record<string, unknown> = {}) => <Kbd shortcut="k" {...props} />

const hintText = async (shortcut: string) => {
  const Hint = defineComponent(() => {
    const { text } = useShortcut(shortcut, () => {})
    return () => text.value
  })
  return (await render(Hint)).container.textContent
}

type Line = [fact: string, styles: Parameters<typeof expectStyle>[1]]

const sizes: { size: KbdSize; lines: Line[]; icons: [fact: string, side: string] }[] = [
  {
    size: 'sm',
    lines: [
      ['it is the smallest', { height: spacing(4) }],
      ['it is at least as wide as it is tall', { minWidth: spacing(4) }],
      ['it has the tiniest text', { fontSize: '0.625rem' }],
    ],
    icons: ['its icons are the smallest', spacing(3)],
  },
  {
    size: 'md',
    lines: [
      ['it is medium', { height: spacing(5) }],
      ['it is at least as wide as it is tall', { minWidth: spacing(5) }],
      ['it has tiny text', { fontSize: '0.6875rem' }],
    ],
    icons: ['its icons are medium', spacing(3.5)],
  },
  {
    size: 'lg',
    lines: [
      ['it is the largest', { height: spacing(6) }],
      ['it is at least as wide as it is tall', { minWidth: spacing(6) }],
      ['it has extra small text', { fontSize: text('xs') }],
    ],
    icons: ['its icons are the largest', spacing(4)],
  },
]

describe('Kbd', () => {
  describe('Base', () => {
    describe('every kbd', () => {
      beforeEach(async () => {
        await render(() => <Kbd>{{ default: () => <b>Slot</b> }}</Kbd>)
      })

      it('it is a kbd', () => {
        expect(one(ROOT)!.tagName).toBe('KBD')
      })

      it('page translators leave its text as it is', () => {
        expect(one(ROOT)).toHaveAttribute('translate', 'no')
      })

      it('it sits in a line of text, centered on it', () => {
        expect(one(ROOT)).toHaveStyle({ display: 'inline-flex', verticalAlign: 'middle' })
      })

      it('it is as wide as its content', () => {
        expectFitWidth(ROOT)
      })

      it('it does not shrink', () => {
        expect(one(ROOT)).toHaveStyle({ flexShrink: '0' })
      })

      it('it centers its content', () => {
        expect(one(ROOT)).toHaveStyle({ alignItems: 'center', justifyContent: 'center' })
      })

      it('it sets the nodes it holds a little apart', () => {
        expectStyle(ROOT, { gap: spacing(1) })
      })

      it('it has a small side padding', () => {
        expectStyle(ROOT, { paddingInline: spacing(1) })
      })

      it('it has a border and rounded corners', () => {
        expect(one(ROOT)).toHaveStyle({ borderStyle: 'solid', borderWidth: '1px' })
        expectStyle(ROOT, { borderRadius: radius('md') })
      })

      it('its text stays on one line', () => {
        expect(one(ROOT)).toHaveStyle({ whiteSpace: 'nowrap' })
      })

      it('its text is in the code font', () => {
        // The code font is the body font by default: only another one tells them apart.
        one(ROOT)!.parentElement!.setAttribute('style', '--font-code: serif')
        expect(one(ROOT)).toHaveStyle({ fontFamily: 'serif' })
      })

      it('its text is medium weight', () => {
        expectStyle(ROOT, { fontWeight: weight('medium') })
      })

      it('its text is uppercase', () => {
        expect(one(ROOT)).toHaveStyle({ textTransform: 'uppercase' })
      })
    })
  })

  describe('Prop shortcut', () => {
    describe('with shortcut', () => {
      it('it shows the text that useShortcut gives for it', async () => {
        const expected = await hintText('mod+k')
        await render(Kbd, { props: { shortcut: 'mod+k' } })
        expect(expected).not.toBe('')
        await expect.poll(() => one(ROOT)!.textContent).toBe(expected)
      })
    })

    describe('with shortcut empty', () => {
      it.each(['', undefined])('it is an empty kbd, with no text, with %j', async (shortcut) => {
        await render(Kbd, { props: { shortcut } })
        expect(one(ROOT)!.textContent).toBe('')
      })
    })
  })

  describe('Prop variant', () => {
    describe('with variant solid', () => {
      beforeEach(async () => {
        await render(viewKbd({ variant: 'solid' }))
      })

      it('it has no visible border', () => {
        expect(one(ROOT)).toHaveStyle({ borderColor: 'rgba(0, 0, 0, 0)' })
      })

      it('it is filled with the color', () => {
        expectStyle(ROOT, { backgroundColor: 'var(--kbd-color)' })
      })

      it("its text is in the color's foreground", () => {
        expectStyle(ROOT, { color: 'var(--kbd-color-foreground)' })
      })
    })

    describe('with variant outline', () => {
      beforeEach(async () => {
        await render(viewKbd({ variant: 'outline' }))
      })

      it('it has a border in the text tone at 40%', () => {
        expectStyle(ROOT, { borderColor: alpha('--kbd-color-text', 40) })
      })

      it('it has no background', () => {
        expect(one(ROOT)).toHaveStyle({ backgroundColor: 'rgba(0, 0, 0, 0)' })
      })

      it('its text is in the text tone', () => {
        expectStyle(ROOT, { color: 'var(--kbd-color-text)' })
      })
    })

    describe('with variant soft', () => {
      beforeEach(async () => {
        await render(viewKbd({ variant: 'soft' }))
      })

      it('it has no visible border', () => {
        expect(one(ROOT)).toHaveStyle({ borderColor: 'rgba(0, 0, 0, 0)' })
      })

      it('its background is the color at 10%', () => {
        expectStyle(ROOT, { backgroundColor: alpha('--kbd-color', 10) })
      })

      it('its text is in the text tone', () => {
        expectStyle(ROOT, { color: 'var(--kbd-color-text)' })
      })
    })

    describe('with variant subtle', () => {
      beforeEach(async () => {
        await render(viewKbd({ variant: 'subtle' }))
      })

      it('it has a border in the text tone at 20%', () => {
        expectStyle(ROOT, { borderColor: alpha('--kbd-color-text', 20) })
      })

      it('its background is the color at 10%', () => {
        expectStyle(ROOT, { backgroundColor: alpha('--kbd-color', 10) })
      })

      it('its text is in the text tone', () => {
        expectStyle(ROOT, { color: 'var(--kbd-color-text)' })
      })
    })

    describe('with variant unknown', () => {
      it.each(['ghost', undefined])('it looks like subtle with %s', async (variant) => {
        const unknown = (await render(viewKbd({ variant }))).container
        const subtle = (await render(viewKbd({ variant: 'subtle' }))).container
        expect(unknown.innerHTML).toBe(subtle.innerHTML)
      })
    })
  })

  describe('Prop color', () => {
    describe.each(themeColors)('with color %s', (color) => {
      it(`it uses the --${color} tokens`, async () => {
        await render(viewKbd({ color }))
        expectTokens(one(ROOT)!, 'kbd', color)
      })
    })

    describe('with color custom token', () => {
      it('it uses --custom, --custom-foreground and --custom-text', async () => {
        await render(() => <div style={customTokens}>{viewKbd({ color: 'custom' })}</div>)
        expectTokens(one(ROOT)!, 'kbd', 'custom')
      })
    })

    describe('with color unknown', () => {
      it.each([undefined, '', '#db2777', 'missing'])(
        'it looks like neutral with %j',
        async (color) => {
          await render(viewKbd({ color }))
          expectFill(one(ROOT)!, 'kbd', 'neutral')
        },
      )
    })
  })

  describe('Prop size', () => {
    describe.each(sizes)('with size $size', ({ size, lines, icons: [iconsFact, side] }) => {
      it.each(lines)('%s', async (_, styles) => {
        await render(viewKbd({ size }))
        expectStyle(ROOT, styles)
      })

      it(iconsFact, async () => {
        await render(() => (
          <Kbd size={size}>
            <Icon name="search" size="xl" />
          </Kbd>
        ))
        expectStyle(`${ROOT} svg`, { width: side, height: side })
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

  describe('Prop ui', () => {
    describe('with ui', () => {
      uiTest({ name: 'kbd', nodes: { root: [KbdRoot] }, render: viewKbd })
    })
  })

  describe('Attrs', () => {
    describe('with attrs', () => {
      attrsTest({ name: 'kbd', render: viewKbd })
    })
  })

  describe('Slot default', () => {
    describe('with default slot', () => {
      const states: KbdState[] = []

      beforeEach(() => {
        states.length = 0
      })

      it.each(['mod+k', undefined])(
        'the kbd shows the slot, without the shortcut, with shortcut %s',
        async (shortcut) => {
          await render(() => <Kbd shortcut={shortcut}>{{ default: () => <b>Slot</b> }}</Kbd>)
          expect(one(ROOT)!.innerHTML).toBe('<b>Slot</b>')
        },
      )

      it.each(['mod+k', undefined])(
        'the slot receives text, the shortcut as the kbd shows it without the slot, with shortcut %s',
        async (shortcut) => {
          const expected = await kbdText(shortcut ?? '')
          await render(() => (
            <Kbd shortcut={shortcut}>
              {{
                default: (state: KbdState) => {
                  states.push(state)
                  return <b>Slot</b>
                },
              }}
            </Kbd>
          ))
          await expect.poll(() => states.at(-1)).toEqual({ text: expected })
        },
      )
    })
  })

  describe('Reactivity', () => {
    reactivityTests({ render: viewKbd, changes: { shortcut: ['k', 'j'] } })
  })
})
