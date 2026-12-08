import { Button as ButtonRoot } from '@ui-sdk/vue/button'
import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import { userEvent } from 'vitest/browser'
import { render } from 'vitest-browser-vue'
import type { VNodeChild } from 'vue'
import { Button } from '@nono/ui'
import ButtonStories from '@/components/Button/__tests__/Button.stories.vue'
import { attrsTests, uiTests } from '@test/shared/ui'
import { showcase } from '@test/showcase/showcase'

const ROOT = '[data-ui="button-root"]'
const LEADING = '[data-ui="button-leading"]'
const ICON = '[data-ui="button-icon"]'
const LOADING_ICON = '[data-ui="button-loading-icon"]'

type Slots = Record<string, () => VNodeChild>

const viewButton = (props: Record<string, unknown> = {}, slots: Slots = {}) => (
  <Button label="Button" icon="heart" trailingIcon="chevronDown" {...props}>
    {slots}
  </Button>
)

const viewPendingButton = (props: Record<string, unknown> = {}, slots: Slots = {}) =>
  viewButton({ onClick: () => new Promise(() => {}), ...props }, slots)

const rootProps = (props: Record<string, unknown>) =>
  mount(Button, { props: { label: 'Button', ...props } })
    .findComponent(ButtonRoot)
    .props()

async function pressButton(container: HTMLElement) {
  await userEvent.click(container.querySelector(ROOT)!)
  await expect.poll(() => container.querySelector(`${ROOT}[data-pending]`)).not.toBeNull()
}

describe('Button', () => {
  showcase({ stories: ButtonStories })

  describe('props', () => {
    describe('ui', () => {
      uiTests({
        name: 'button',
        nodes: ['root', 'icon', 'label', 'trailingIcon'],
        render: viewButton,
      })
      uiTests({
        name: 'button',
        nodes: ['loadingIcon'],
        render: viewPendingButton,
        act: pressButton,
      })
    })

    describe('disabled', () => {
      it('passes disabled to the ui-sdk Button', () => {
        expect(rootProps({ disabled: true }).disabled).toBe(true)
      })
    })

    describe('focusableWhenDisabled', () => {
      it('passes focusableWhenDisabled to the ui-sdk Button', () => {
        expect(rootProps({ focusableWhenDisabled: true }).focusableWhenDisabled).toBe(true)
      })
    })

    describe('type', () => {
      it('passes type to the ui-sdk Button', () => {
        expect(rootProps({ type: 'submit' }).type).toBe('submit')
      })
    })

    describe('pendingAnnouncement', () => {
      it('passes pendingAnnouncement to the ui-sdk Button', () => {
        expect(rootProps({ pendingAnnouncement: 'pending-announcement' }).pendingAnnouncement).toBe(
          'pending-announcement',
        )
      })
    })

    describe('onClick', () => {
      it('passes onClick to the ui-sdk Button', () => {
        const onClick = () => {}

        expect(rootProps({ onClick }).onClick).toBe(onClick)
      })

      it('shows the loading icon in place of the icon while pending', async () => {
        const { container } = await render(() => viewPendingButton())

        await pressButton(container)

        expect(container.querySelector(LOADING_ICON)).not.toBeNull()
        expect(container.querySelector(ICON)).toBeNull()
      })

      it('shows the leading node while pending without an icon', async () => {
        const { container } = await render(() => viewPendingButton({ icon: undefined }))

        expect(container.querySelector(LEADING)).toBeNull()

        await pressButton(container)

        expect(container.querySelector(LEADING)).not.toBeNull()
      })

      it('shows the icon again once the promise settles', async () => {
        let resolve!: () => void
        const promise = new Promise<void>((done) => (resolve = done))
        const { container } = await render(() => viewButton({ onClick: () => promise }))

        await pressButton(container)
        resolve()

        await expect.poll(() => container.querySelector(LOADING_ICON)).toBeNull()
        expect(container.querySelector(ICON)).not.toBeNull()
      })
    })
  })

  describe('attrs', () => {
    attrsTests({ name: 'button', render: viewButton })
  })

  describe('slots', () => {
    describe('loading', () => {
      it('replaces the loading icon while pending', async () => {
        const { container } = await render(() =>
          viewPendingButton({}, { loading: () => <span data-testid="loading-slot" /> }),
        )

        await pressButton(container)

        expect(container.querySelector(`${LEADING} [data-testid="loading-slot"]`)).not.toBeNull()
        expect(container.querySelector(LOADING_ICON)).toBeNull()
      })
    })
  })
})
