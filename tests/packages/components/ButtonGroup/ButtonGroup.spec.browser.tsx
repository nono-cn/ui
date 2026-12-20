import { describe } from 'vitest'
import {
  Button,
  ButtonGroup,
  buttonGroupAttrsExclude,
  buttonGroupOrientations,
  buttonGroupSizes,
} from '@nono/ui'
import { reactivityTests } from '@test/shared/reactivity'
import type { Showcase } from '@test/shared/showcases'
import { snapshotShowcases } from '@test/shared/snapshots'
import { attrsTests, uiTests } from '@test/shared/ui'

const buttons = {
  default: () =>
    ['Copy', 'Paste', 'Cut'].map((label) => (
      <Button label={label} variant="outline" color="neutral" />
    )),
}

const viewButtonGroup = (props: Record<string, unknown> = {}) => (
  <ButtonGroup {...props}>
    <Button label="Copy" />
    <Button label="Paste" />
  </ButtonGroup>
)

describe('ButtonGroup', () => {
  describe('showcases', () => {
    snapshotShowcases(ButtonGroup, [
      // Base
      ['every button group', { slots: buttons }],
      // Prop size
      ...buttonGroupSizes.map((size): Showcase => [
        `with size ${size}`,
        { props: { size }, slots: buttons },
      ]),
      ['with size unknown', { props: { size: 'xxl' }, slots: buttons }],
      // Prop orientation
      ...buttonGroupOrientations.map((orientation): Showcase => [
        `with orientation ${orientation}`,
        { props: { orientation }, slots: buttons },
      ]),
      ['with orientation unknown', { props: { orientation: 'diagonal' }, slots: buttons }],
    ])
  })

  describe('behaviors', () => {
    uiTests({
      name: 'button-group',
      nodes: ['root'],
      render: viewButtonGroup,
      kept: { root: buttonGroupAttrsExclude },
    })
    attrsTests({ name: 'button-group', render: viewButtonGroup, kept: buttonGroupAttrsExclude })
    reactivityTests({
      render: viewButtonGroup,
      changes: { orientation: ['horizontal', 'vertical'], size: ['sm', 'lg'] },
    })
  })
})
