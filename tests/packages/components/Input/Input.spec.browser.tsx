import { describe, expect, it, vi } from 'vitest'
import { userEvent } from 'vitest/browser'
import { render } from 'vitest-browser-vue'
import { defineComponent, h } from 'vue'
import { iconAttrsExclude, Input, provideLocale } from '@nono/ui'
import inputShowcases from '@test/packages/components/Input/Input.showcases'
import { snapshotShowcases } from '@test/shared/snapshots'
import { matchSpecScenarios } from '@test/shared/specs'
import { attrsTests, uiTests } from '@test/shared/ui'

const INPUT = '[data-ui="input-input"]'
const CLEAR = '[data-ui="input-clear"]'

const complete = {
  defaultValue: 'Design systems',
  icon: 'search',
  trailingIcon: 'chevronDown',
  clearable: true,
} as const

const viewInput = (props: Record<string, unknown> = {}) => <Input {...complete} {...props} />

const showClear = async (container: HTMLElement) => {
  await expect.poll(() => container.querySelector(CLEAR)).not.toBeNull()
}

describe('Input', () => {
  describe('showcases', () => {
    snapshotShowcases(inputShowcases)
    matchSpecScenarios(inputShowcases, 'input')
  })

  describe('behaviors', () => {
    uiTests({
      name: 'input',
      nodes: ['root', 'input', 'leading', 'icon', 'trailing', 'trailingIcon', 'clear', 'clearIcon'],
      render: viewInput,
      kept: {
        icon: iconAttrsExclude,
        trailingIcon: iconAttrsExclude,
        clearIcon: iconAttrsExclude,
      },
      act: showClear,
    })

    attrsTests({ name: 'input', node: 'input', render: viewInput })

    // emits
    it('emits update:modelValue as the text changes', async () => {
      const onUpdate = vi.fn()
      const screen = await render(() => <Input onUpdate:modelValue={onUpdate} />)

      await userEvent.type(screen.container.querySelector<HTMLElement>(INPUT)!, 'ab')

      expect(onUpdate.mock.calls).toEqual([['a'], ['ab']])
    })

    // i18n
    it('names the clear button with the clear message', async () => {
      const Root = defineComponent(() => {
        provideLocale('en', { messages: { clear: 'clear-message' } })
        return () => h(Input, complete)
      })
      const screen = await render(Root)

      await expect
        .poll(() => screen.container.querySelector(CLEAR)?.getAttribute('aria-label'))
        .toBe('clear-message')
    })
  })
})
