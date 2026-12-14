import { describe } from 'vitest'
import {
  iconAttrsExclude,
  IconTile,
  iconTileSizes,
  iconTileVariantNames,
  themeColors,
} from '@nono/ui'
import type { Showcase } from '@test/shared/showcases'
import { snapshotShowcases } from '@test/shared/snapshots'
import { slotDot } from '@test/shared/slots'
import { attrsTests, uiTests } from '@test/shared/ui'

const icon = 'heart'

const viewIconTile = (props: Record<string, unknown> = {}) => <IconTile icon="heart" {...props} />

describe('IconTile', () => {
  describe('showcases', () => {
    snapshotShowcases(IconTile, [
      // Default
      ['every icon tile', { props: { icon } }],
      // Icon
      ['with icon', { props: { icon } }],
      ['with icon empty', {}],
      // Variant
      ...iconTileVariantNames.map((variant): Showcase => [
        `with variant ${variant}`,
        { props: { icon, variant } },
      ]),
      ['with variant unknown', { props: { icon, variant: 'ghost' } }],
      // Color
      ...themeColors.map((color): Showcase => [`with color ${color}`, { props: { icon, color } }]),
      ['with color custom token', { props: { icon, color: 'custom' } }],
      ['with color not a token', { props: { icon, color: '#db2777' } }],
      [
        'with color primary and variant elevated',
        { props: { icon, variant: 'elevated', color: 'primary' } },
      ],
      [
        'with color empty and variant elevated',
        { props: { icon, variant: 'elevated', color: '  ' } },
      ],
      [
        'with color not a token and variant elevated',
        { props: { icon, variant: 'elevated', color: '#db2777' } },
      ],
      // Size
      ...iconTileSizes.map((size): Showcase => [`with size ${size}`, { props: { icon, size } }]),
      ['with size unknown', { props: { icon, size: 'xxl' } }],
      // Slots
      ['with default slot', { props: { icon }, slots: { default: slotDot('default') } }],
    ])
  })

  describe('behaviors', () => {
    uiTests({
      name: 'icon-tile',
      nodes: ['root', 'icon'],
      render: viewIconTile,
      kept: { icon: iconAttrsExclude },
    })
    attrsTests({ name: 'icon-tile', render: viewIconTile })
  })
})
