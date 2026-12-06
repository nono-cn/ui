import { describe, expect, it, vi } from 'vitest'
import { render } from 'vitest-browser-vue'
import { Avatar, avatarSizes, avatarVariantNames, themeColors } from '@nono/ui'
import { attrsTests, uiTests } from '@test/shared/ui'
import { Part } from '@test/showcase/Part'
import { showcase } from '@test/showcase/showcase'

const ROOT = '[data-ui="avatar-root"]'
const IMAGE = '[data-ui="avatar-image"]'
const FALLBACK = '[data-ui="avatar-fallback"]'
const TEXT = '[data-ui="avatar-text"]'

const IMAGE_URL = `data:image/svg+xml,${encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" width="64" height="64"><rect width="64" height="64" fill="#6366f1"/><circle cx="32" cy="26" r="12" fill="#fff"/><rect x="12" y="42" width="40" height="22" rx="11" fill="#fff"/></svg>',
)}`
const BROKEN_URL = 'data:image/png;base64,'

const colors = [...themeColors, '#db2777']
const fallbacks: [string, Record<string, unknown>][] = [
  ['default', {}],
  ["variant 'ghost'", { variant: 'ghost' }],
  ["size 'xxl'", { size: 'xxl' }],
  ["color ''", { color: '' }],
]

const textView = (props: Record<string, unknown>) => (
  <Avatar image={BROKEN_URL} text="AL" {...props} />
)
const iconView = (props: Record<string, unknown>) => <Avatar {...props} />

async function renderAvatar(props: Record<string, unknown> = {}) {
  const screen = await render(() => <Avatar {...props} />)
  const node = (selector: string) => () => screen.container.querySelector(selector)

  return { root: node(ROOT), image: node(IMAGE), fallback: node(FALLBACK), text: node(TEXT) }
}

describe('Avatar', () => {
  showcase({
    stories: {
      ...Object.fromEntries(
        avatarVariantNames.map((variant) => [
          `Variant ${variant}`,
          () =>
            colors.map((color) => (
              <Part name={color} caption>
                <Avatar text="AL" variant={variant} color={color} />
              </Part>
            )),
        ]),
      ),
      Sizes: () =>
        avatarSizes.map((size) => (
          <Part name={size} caption>
            <Avatar image={IMAGE_URL} size={size} />
            <Avatar text="AL" size={size} />
            <Avatar size={size} />
          </Part>
        )),
      Content: () => [
        <Part name="image + text + icon" caption>
          <Avatar image={IMAGE_URL} text="AL" icon="heart" />
        </Part>,
        <Part name="broken image + text" caption>
          <Avatar image={BROKEN_URL} text="AL" />
        </Part>,
        <Part name="broken image + icon" caption>
          <Avatar image={BROKEN_URL} icon="heart" />
        </Part>,
        <Part name="text" caption>
          <Avatar text="AL" />
        </Part>,
        <Part name="text + icon" caption>
          <Avatar text="AL" icon="heart" />
        </Part>,
        <Part name="blank text" caption>
          <Avatar text="   " />
        </Part>,
        <Part name="none" caption>
          <Avatar />
        </Part>,
        <Part name="icon" caption>
          <Avatar icon="heart" />
        </Part>,
      ],
      Slots: () => [
        <Part name="default" caption>
          <Avatar>
            <strong>S</strong>
          </Avatar>
        </Part>,
        <Part name="default + text" caption>
          <Avatar text="AL">
            <strong>S</strong>
          </Avatar>
        </Part>,
        <Part name="default + icon" caption>
          <Avatar icon="heart">
            <strong>S</strong>
          </Avatar>
        </Part>,
      ],
      Fallbacks: () =>
        fallbacks.map(([name, props]) => (
          <Part name={name} caption>
            <Avatar text="AL" {...props} />
          </Part>
        )),
    },
  })

  describe('props', () => {
    describe('ui', () => {
      uiTests({
        name: 'avatar',
        nodes: ['root', 'image', 'fallback', 'text'],
        render: textView,
        kept: { image: ['src', 'aria-hidden'] },
      })
      uiTests({ name: 'avatar', nodes: ['icon'], render: iconView })

      it('ui.image keeps aria-hidden once the image loads', async () => {
        const onLoadingStatusChange = vi.fn()
        const { image } = await renderAvatar({
          image: IMAGE_URL,
          ui: { image: () => ({ 'aria-hidden': 'false' }) },
          onLoadingStatusChange,
        })

        await expect.poll(() => onLoadingStatusChange.mock.calls.flat()).toContain('loaded')
        expect(image()).not.toHaveAttribute('aria-hidden')
      })
    })

    describe('image', () => {
      it('is the src of an image without its own alt', async () => {
        const { image } = await renderAvatar({ image: IMAGE_URL })

        await expect.poll(image).toHaveAttribute('src', IMAGE_URL)
        expect(image()).toHaveAttribute('alt', '')
      })
    })

    describe('text', () => {
      it('is hidden from assistive technology', async () => {
        const { text } = await renderAvatar({ text: 'AL' })

        await expect.poll(text).toHaveAttribute('aria-hidden', 'true')
      })
    })

    describe('delay', () => {
      it('reaches the fallback', async () => {
        const onLoadingStatusChange = vi.fn()
        const { fallback } = await renderAvatar({
          image: BROKEN_URL,
          text: 'AL',
          delay: 60_000,
          onLoadingStatusChange,
        })

        await expect.poll(() => onLoadingStatusChange.mock.calls.flat()).toContain('error')
        expect(fallback()).toBeNull()
      })
    })
  })

  describe('attrs', () => {
    attrsTests({ name: 'avatar', render: textView })

    describe('role', () => {
      it('is img by default', async () => {
        const { root } = await renderAvatar({ text: 'AL' })

        expect(root()).toHaveAttribute('role', 'img')
      })
    })
  })

  describe('emits', () => {
    describe('loadingStatusChange', () => {
      it('reaches the root', async () => {
        const onLoadingStatusChange = vi.fn()
        await renderAvatar({ image: IMAGE_URL, onLoadingStatusChange })

        await expect.poll(() => onLoadingStatusChange).toHaveBeenCalled()
      })
    })
  })
})
