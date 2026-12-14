import { describe } from 'vitest'
import { Button, ButtonGroup, buttonGroupAttrsExclude } from '@nono/ui'
import buttonGroupShowcases from '@test/packages/components/ButtonGroup/ButtonGroup.showcases'
import { snapshotShowcases } from '@test/shared/snapshots'
import { matchSpecScenarios } from '@test/shared/specs'
import { attrsTests, uiTests } from '@test/shared/ui'

const viewButtonGroup = (props: Record<string, unknown> = {}) => (
  <ButtonGroup {...props}>
    <Button label="Copy" />
    <Button label="Paste" />
  </ButtonGroup>
)

describe('ButtonGroup', () => {
  describe('showcases', () => {
    snapshotShowcases(buttonGroupShowcases)
    matchSpecScenarios(buttonGroupShowcases, 'button-group')
  })

  describe('behaviors', () => {
    uiTests({
      name: 'button-group',
      nodes: ['root'],
      render: viewButtonGroup,
      kept: { root: buttonGroupAttrsExclude },
    })

    attrsTests({ name: 'button-group', render: viewButtonGroup, kept: buttonGroupAttrsExclude })
  })
})
