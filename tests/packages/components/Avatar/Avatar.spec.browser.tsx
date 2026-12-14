import { describe, expect, it, vi } from 'vitest'
import { render } from 'vitest-browser-vue'
import { Avatar, avatarImageAttrsExclude, iconAttrsExclude } from '@nono/ui'
import avatarShowcases from '@test/packages/components/Avatar/Avatar.showcases'
import { snapshotShowcases } from '@test/shared/snapshots'
import { attrsTests, uiTests } from '@test/shared/ui'

const brokenImage = '/missing-avatar.png'

const viewAvatar = (props: Record<string, unknown> = {}) => (
  <Avatar image={brokenImage} text="AL" {...props} />
)

const viewIconAvatar = (props: Record<string, unknown> = {}) => <Avatar {...props} />

describe('Avatar', () => {
  describe('showcases', () => {
    snapshotShowcases(avatarShowcases)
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
