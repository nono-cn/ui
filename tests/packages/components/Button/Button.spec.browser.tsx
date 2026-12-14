import { describe } from 'vitest'
import { Button, iconAttrsExclude } from '@nono/ui'
import buttonShowcases from '@test/packages/components/Button/Button.showcases'
import { snapshotShowcases } from '@test/shared/snapshots'
import { matchSpecScenarios } from '@test/shared/specs'
import { attrsTests, uiTests } from '@test/shared/ui'

const complete = { label: 'Button', icon: 'heart', trailingIcon: 'chevronDown' } as const

const viewButton = (props: Record<string, unknown> = {}) => <Button {...complete} {...props} />

const viewPendingButton = (props: Record<string, unknown> = {}) =>
  viewButton({ pending: true, ...props })

describe('Button', () => {
  describe('showcases', () => {
    snapshotShowcases(buttonShowcases)
    matchSpecScenarios(buttonShowcases, 'button')
  })

  describe('behaviors', () => {
    uiTests({
      name: 'button',
      nodes: ['root', 'leading', 'icon', 'label', 'trailing', 'trailingIcon'],
      render: viewButton,
      kept: { icon: iconAttrsExclude, trailingIcon: iconAttrsExclude },
    })

    uiTests({
      name: 'button',
      nodes: ['loadingIcon'],
      render: viewPendingButton,
      kept: { loadingIcon: iconAttrsExclude },
    })

    attrsTests({ name: 'button', render: viewButton })
  })
})
