import { setPlatform } from '@ui-sdk/core/testing'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { render } from 'vitest-browser-vue'
import { userEvent } from 'vitest/browser'
import { defineComponent, nextTick, ref } from 'vue'
import { useShortcut, type ShortcutHint, type ShortcutKeys } from '@nono/ui'

const handler = vi.fn()

const shortcutOf = async (keys: ShortcutKeys) => {
  let hint!: ShortcutHint
  const Child = defineComponent(() => {
    hint = useShortcut(keys, handler)
    return () => null
  })
  const { unmount } = await render(Child)
  return { hint, unmount }
}

// The text comes inside a left-to-right isolate, which is not visible.
const visible = (text: string) => text.replace(/[\u2066\u2069]/g, '')

describe('useShortcut', () => {
  beforeEach(() => {
    handler.mockClear()
    setPlatform('other')
  })

  afterEach(() => {
    setPlatform('other')
  })

  describe('text', () => {
    it.each([
      ['apple', 'mod+k', '⌘K'],
      ['apple', 'mod+shift+k', '⇧⌘K'],
      ['apple', 'enter', '↩'],
      ['other', 'mod+k', 'Ctrl+K'],
      ['other', 'mod+shift+k', 'Ctrl+Shift+K'],
      ['other', 'enter', 'Enter'],
    ] as const)('on %s, %s reads %s', async (platform, keys, expected) => {
      setPlatform(platform)
      const { hint } = await shortcutOf(keys)
      await expect.poll(() => visible(hint.text.value)).toBe(expected)
    })

    it.each(['', null, undefined])('it is empty with %j', async (keys) => {
      const { hint } = await shortcutOf(keys)
      expect(hint.text.value).toBe('')
    })

    it('it follows its keys', async () => {
      const keys = ref('mod+k')
      const { hint } = await shortcutOf(keys)
      keys.value = 'mod+j'
      await expect.poll(() => visible(hint.text.value)).toBe('Ctrl+J')
    })
  })

  describe('ariaKeyshortcuts', () => {
    it.each([
      ['apple', 'Meta+K'],
      ['other', 'Control+K'],
    ] as const)('on %s, mod+k is %s', async (platform, expected) => {
      setPlatform(platform)
      const { hint } = await shortcutOf('mod+k')
      await expect.poll(() => hint.ariaKeyshortcuts.value).toBe(expected)
    })

    it.each(['', null, undefined])('it is empty with %j', async (keys) => {
      const { hint } = await shortcutOf(keys)
      expect(hint.ariaKeyshortcuts.value).toBe('')
    })
  })

  describe('handler', () => {
    it('it runs when its keys are pressed', async () => {
      await shortcutOf('mod+k')
      await userEvent.keyboard('{Control>}k{/Control}')
      expect(handler).toHaveBeenCalledOnce()
    })

    it('it does not run with other keys', async () => {
      await shortcutOf('mod+k')
      await userEvent.keyboard('{Control>}j{/Control}')
      expect(handler).not.toHaveBeenCalled()
    })

    it('it follows its keys', async () => {
      const keys = ref('mod+k')
      await shortcutOf(keys)
      keys.value = 'mod+j'
      await nextTick()
      await userEvent.keyboard('{Control>}k{/Control}')
      expect(handler).not.toHaveBeenCalled()
      await userEvent.keyboard('{Control>}j{/Control}')
      expect(handler).toHaveBeenCalledOnce()
    })

    it('it stops when the component unmounts', async () => {
      const { unmount } = await shortcutOf('mod+k')
      await unmount()
      await userEvent.keyboard('{Control>}k{/Control}')
      expect(handler).not.toHaveBeenCalled()
    })
  })
})
