import { describe, expect, it, vi } from 'vitest'
import { render } from 'vitest-browser-vue'
import type { VNodeChild } from 'vue'
import avatarImage from '@docs/assets/avatar.svg'
import {
  Avatar,
  AvatarGroup,
  avatarImageAttrsExclude,
  avatarSizes,
  avatarVariantNames,
  iconAttrsExclude,
  themeColors,
} from '@nono/ui'
import type { Showcase } from '@test/shared/showcases'
import { snapshotShowcases } from '@test/shared/snapshots'
import { slot } from '@test/shared/slots'
import { attrsTests, uiTests } from '@test/shared/ui'

const ROOT = '[data-ui="avatar-root"]'

const text = 'AL'
const brokenImage = 'data:image/png;base64,broken'
const slots = { default: slot('', '', 's') }

const status = (value: string) => (element: Element) =>
  element.getAttribute('data-loading-status') === value

const avatarGroup = (avatar: VNodeChild) => (
  <AvatarGroup variant="solid" color="success" size="lg">
    {avatar}
  </AvatarGroup>
)

const viewAvatar = (props: Record<string, unknown> = {}) => (
  <Avatar image={brokenImage} text="AL" {...props} />
)

const viewIconAvatar = (props: Record<string, unknown> = {}) => <Avatar {...props} />

const renderRoot = async (props: Record<string, unknown>) => {
  const { container } = await render(() => <Avatar {...props} />)
  return container.querySelector(ROOT)!
}

describe('Avatar', () => {
  describe('showcases', () => {
    snapshotShowcases(Avatar, [
      // Base
      ['every avatar', { props: { text } }],
      // Prop image
      ['with image', { props: { image: avatarImage, text }, until: status('loaded') }],
      ['with image broken', { props: { image: brokenImage, text }, until: status('error') }],
      ['with image empty', { props: { image: '', text } }],
      // Prop text
      ['with text', { props: { text } }],
      ['with text empty', { props: { text: '  ' } }],
      // Prop icon
      ['with icon user', {}],
      ['with icon', { props: { icon: 'heart' } }],
      ['with icon and text', { props: { icon: 'heart', text } }],
      // Prop variant
      ...avatarVariantNames.map((variant): Showcase => [
        `with variant ${variant}`,
        { props: { text, variant } },
      ]),
      ['with variant unknown', { props: { text, variant: 'ghost' } }],
      // Prop color
      ...themeColors.map((color): Showcase => [`with color ${color}`, { props: { text, color } }]),
      ['with color custom token', { props: { text, color: 'custom' } }],
      ['with color not a token', { props: { text, color: '#db2777' } }],
      // Prop size
      ...avatarSizes.map((size): Showcase => [`with size ${size}`, { props: { text, size } }]),
      ['with size unknown', { props: { text, size: 'xxl' } }],
      // Prop delay
      ['with delay', { props: { text, delay: 1000 } }],
      // Slot default
      ['with default slot', { props: { text, icon: 'heart' }, slots }],
      // Context AvatarGroup
      ['in avatarGroup', { props: { text }, wrap: avatarGroup }],
      [
        'in avatarGroup with own variant and color',
        { props: { text, variant: 'outline', color: 'error' }, wrap: avatarGroup },
      ],
      ['in avatarGroup with own size', { props: { text, size: 'xs' }, wrap: avatarGroup }],
    ])
  })

  describe('behaviors', () => {
    uiTests({
      name: 'avatar',
      nodes: ['root', 'image', 'fallback', 'text'],
      render: viewAvatar,
      kept: { image: avatarImageAttrsExclude },
    })
    uiTests({
      name: 'avatar',
      nodes: ['icon'],
      render: viewIconAvatar,
      kept: { icon: iconAttrsExclude },
    })
    attrsTests({ name: 'avatar', render: viewAvatar })

    // Emit loadingStatusChange
    it.each([
      ['loaded', 'image-load', avatarImage],
      ['error', 'image-error', brokenImage],
    ])('emits loadingStatusChange with %s and its reason', async (value, reason, image) => {
      const onChange = vi.fn()
      await render(() => <Avatar image={image} onLoadingStatusChange={onChange} />)

      await expect.poll(() => onChange.mock.lastCall?.[0]).toBe(value)
      expect(onChange).toHaveBeenLastCalledWith(value, expect.objectContaining({ reason }))
    })

    // Behavior announcements
    it.each([
      ['no name', {}],
      ['an empty aria-label', { 'aria-label': '' }],
    ])('is hidden from screen readers with %s', async (_, props) => {
      const root = await renderRoot(props)

      expect(root.getAttribute('aria-hidden')).toBe('true')
      expect(root.hasAttribute('role')).toBe(false)
    })

    it.each([
      ['aria-label', { 'aria-label': 'Ada Lovelace' }],
      ['aria-labelledby', { 'aria-labelledby': 'name' }],
      ['an aria-label from ui.root', { ui: { root: () => ({ 'aria-label': 'Ada Lovelace' }) } }],
    ])('is an image with %s', async (_, props) => {
      const root = await renderRoot(props)

      expect(root.getAttribute('role')).toBe('img')
      expect(root.hasAttribute('aria-hidden')).toBe(false)
    })

    it('keeps a role of its own without hiding', async () => {
      const root = await renderRoot({ role: 'presentation' })

      expect(root.getAttribute('role')).toBe('presentation')
      expect(root.hasAttribute('aria-hidden')).toBe(false)
    })
  })
})
