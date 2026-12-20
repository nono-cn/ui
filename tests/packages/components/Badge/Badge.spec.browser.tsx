import { describe } from 'vitest'
import { Badge, badgeSizes, badgeVariantNames, iconAttrsExclude, themeColors } from '@nono/ui'
import type { Showcase } from '@test/shared/showcases'
import { snapshotShowcases } from '@test/shared/snapshots'
import { slot, slotDot } from '@test/shared/slots'
import { attrsTests, uiTests } from '@test/shared/ui'

const label = 'Badge'
const icon = 'heart'
const trailingIcon = 'chevronDown'

const viewBadge = (props: Record<string, unknown> = {}) => (
  <Badge label="Badge" icon="heart" trailingIcon="chevronDown" {...props} />
)

describe('Badge', () => {
  describe('showcases', () => {
    snapshotShowcases(Badge, [
      // Base
      ['every badge', { props: { label } }],
      // Prop label
      ['with label', { props: { label } }],
      ['with label empty', {}],
      // Prop variant
      ...badgeVariantNames.map((variant): Showcase => [
        `with variant ${variant}`,
        { props: { label, variant } },
      ]),
      ['with variant unknown', { props: { label, variant: 'ghost' } }],
      // Prop color
      ...themeColors.map((color): Showcase => [`with color ${color}`, { props: { label, color } }]),
      ['with color custom token', { props: { label, color: 'custom' } }],
      ['with color not a token', { props: { label, color: '#db2777' } }],
      // Prop size
      ...badgeSizes.map((size): Showcase => [
        `with size ${size}`,
        { props: { label, icon, trailingIcon, size } },
      ]),
      ['with size unknown', { props: { label, icon, trailingIcon, size: 'xxl' } }],
      // Prop icon
      ['with icon', { props: { label, icon } }],
      ['with icon empty', { props: { label, icon: '' } }],
      // Prop trailingIcon
      ['with trailingIcon', { props: { label, trailingIcon } }],
      ['with trailingIcon empty', { props: { label, trailingIcon: '' } }],
      // Slot default
      ['with default slot', { slots: { default: slot('default') } }],
      // Slot leading
      ['with leading slot', { props: { label }, slots: { leading: slotDot('leading') } }],
      // Slot trailing
      ['with trailing slot', { props: { label }, slots: { trailing: slotDot('trailing') } }],
    ])
  })

  describe('behaviors', () => {
    uiTests({
      name: 'badge',
      nodes: ['root', 'leading', 'icon', 'label', 'trailing', 'trailingIcon'],
      render: viewBadge,
      kept: { icon: iconAttrsExclude, trailingIcon: iconAttrsExclude },
    })
    attrsTests({ name: 'badge', render: viewBadge })
  })
})
