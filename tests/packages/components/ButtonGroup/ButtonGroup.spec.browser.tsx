import { partAttrs, partState } from '@ui-sdk/core/testing'
import { describe, expect, it } from 'vitest'
import { Button, ButtonGroup, buttonGroupAttrsExclude, buttonGroupSizes } from '@nono/ui'
import { buttonGroup, type ButtonGroupOptions } from '@/components/ButtonGroup/anatomy'
import type { Showcase } from '@test/shared/showcases'
import { snapshotShowcases } from '@test/shared/snapshots'
import { attrsTests, uiTests } from '@test/shared/ui'

const buttons = {
  default: () =>
    ['Copy', 'Paste', 'Cut'].map((label) => (
      <Button label={label} variant="outline" color="neutral" />
    )),
}

const createButtonGroup = (options: ButtonGroupOptions = {}) =>
  buttonGroup({ id: 'button-group', ...options })

const viewButtonGroup = (props: Record<string, unknown> = {}) => (
  <ButtonGroup {...props}>
    <Button label="Copy" />
    <Button label="Paste" />
  </ButtonGroup>
)

describe('ButtonGroup', () => {
  describe('showcases', () => {
    snapshotShowcases(ButtonGroup, [
      // Default
      ['every button group', { slots: buttons }],
      // Size
      ...buttonGroupSizes.map((size): Showcase => [
        `with size ${size}`,
        { props: { size }, slots: buttons },
      ]),
      ['with size unknown', { props: { size: 'xxl' }, slots: buttons }],
      [
        'with size and buttons with their own size',
        {
          props: { size: 'lg' },
          slots: {
            default: () =>
              (['xs', 'xl'] as const).map((size) => (
                <Button label={size} size={size} variant="outline" color="neutral" />
              )),
          },
        },
      ],
      // Orientation
      ['with orientation horizontal', { props: { orientation: 'horizontal' }, slots: buttons }],
      ['with orientation vertical', { props: { orientation: 'vertical' }, slots: buttons }],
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
  })

  describe('anatomy', () => {
    it('root is a group', () => {
      expect(partAttrs(createButtonGroup().part('root', {})).role).toBe('group')
    })

    it('root is horizontal by default', () => {
      const root = createButtonGroup().part('root', {})

      expect(partAttrs(root)['data-orientation']).toBe('horizontal')
      expect(partState(root).orientation).toBe('horizontal')
    })

    it('root takes the orientation option', () => {
      const root = createButtonGroup({ orientation: 'vertical' }).part('root', {})

      expect(partAttrs(root)['data-orientation']).toBe('vertical')
      expect(partState(root).orientation).toBe('vertical')
    })

    it('root follows the orientation option when it changes', () => {
      const instance = createButtonGroup({ orientation: 'horizontal' })

      instance.setOptions({ id: 'button-group', orientation: 'vertical' })
      const root = instance.part('root', {})

      expect(partAttrs(root)['data-orientation']).toBe('vertical')
      expect(partState(root).orientation).toBe('vertical')
    })

    it('root goes back to horizontal when the orientation option is removed', () => {
      const instance = createButtonGroup({ orientation: 'vertical' })

      instance.setOptions({ id: 'button-group' })
      const root = instance.part('root', {})

      expect(partAttrs(root)['data-orientation']).toBe('horizontal')
      expect(partState(root).orientation).toBe('horizontal')
    })
  })
})
