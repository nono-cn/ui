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

const text = 'AL'
const brokenImage = '/missing-avatar.png'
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

describe('Avatar', () => {
  describe('showcases', () => {
    snapshotShowcases(Avatar, [
      // Default
      ['every avatar', { props: { text } }],
      // Image
      ['with image', { props: { image: avatarImage, text }, until: status('loaded') }],
      ['with image broken', { props: { image: brokenImage, text }, until: status('error') }],
      ['with image empty', { props: { image: '', text } }],
      // Text
      ['with text', { props: { text } }],
      ['with text empty', { props: { text: '  ' } }],
      // Icon
      ['with icon user', {}],
      ['with icon', { props: { icon: 'heart' } }],
      ['with icon and text', { props: { icon: 'heart', text } }],
      // Variant
      ...avatarVariantNames.map((variant): Showcase => [
        `with variant ${variant}`,
        { props: { text, variant } },
      ]),
      ['with variant unknown', { props: { text, variant: 'ghost' } }],
      // Color
      ...themeColors.map((color): Showcase => [`with color ${color}`, { props: { text, color } }]),
      ['with color custom token', { props: { text, color: 'custom' } }],
      ['with color not a token', { props: { text, color: '#db2777' } }],
      // Size
      ...avatarSizes.map((size): Showcase => [`with size ${size}`, { props: { text, size } }]),
      ['with size unknown', { props: { text, size: 'xxl' } }],
      // Delay
      ['with delay', { props: { text, delay: 1000 } }],
      // Slots
      ['with default slot', { props: { text, icon: 'heart' }, slots }],
      // AvatarGroup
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

    it('emits loadingStatusChange with the status and its details', async () => {
      const onChange = vi.fn()
      await render(() => <Avatar image={brokenImage} onLoadingStatusChange={onChange} />)

      await expect.poll(() => onChange.mock.calls.length).toBeGreaterThan(0)
      expect(onChange).toHaveBeenCalledWith(
        expect.any(String),
        expect.objectContaining({ reason: expect.any(String) }),
      )
    })
  })
})
