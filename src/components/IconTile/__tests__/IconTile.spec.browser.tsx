import { describe } from 'vitest'
import { IconTile, iconTileSizes, iconTileVariantNames, themeColors } from '@nono/ui'
import { attrsTests, uiTests } from '@test/shared/ui'
import { Part } from '@test/showcase/Part'
import { showcase } from '@test/showcase/showcase'

const colors = [...themeColors, '#db2777']
const fallbacks: [string, Record<string, unknown>][] = [
  ['default', {}],
  ["variant 'ghost'", { variant: 'ghost' }],
  ["size 'xxl'", { size: 'xxl' }],
  ["color ''", { color: '' }],
  ["elevated, color ''", { variant: 'elevated', color: '' }],
]

const view = (props: Record<string, unknown>) => <IconTile icon="heart" {...props} />

describe('IconTile', () => {
  showcase({
    stories: {
      ...Object.fromEntries(
        iconTileVariantNames.map((variant) => [
          `Variant ${variant}`,
          () =>
            colors.map((color) => (
              <Part name={color} caption>
                <IconTile icon="heart" variant={variant} color={color} />
              </Part>
            )),
        ]),
      ),
      Sizes: () => (
        <div style={{ display: 'grid', gap: '0.75rem', flexBasis: '100%' }}>
          {iconTileSizes.map((size) => (
            <Part name={size} title>
              <div style={{ display: 'flex', alignItems: 'end', gap: '1.5rem' }}>
                {iconTileVariantNames.map((variant) => (
                  <Part name={variant} caption>
                    <IconTile icon="heart" size={size} variant={variant} />
                  </Part>
                ))}
              </div>
            </Part>
          ))}
        </div>
      ),
      Content: () => [
        <Part name="icon" caption>
          <IconTile icon="heart" />
        </Part>,
        <Part name="none" caption>
          <IconTile />
        </Part>,
        <Part name="default slot" caption>
          <IconTile>
            <strong>A</strong>
          </IconTile>
        </Part>,
        <Part name="default slot + icon" caption>
          <IconTile icon="heart">
            <strong>A</strong>
          </IconTile>
        </Part>,
      ],
      Fallbacks: () =>
        fallbacks.map(([name, props]) => (
          <Part name={name} caption>
            <IconTile icon="heart" {...props} />
          </Part>
        )),
    },
  })

  describe('props', () => {
    describe('ui', () => {
      uiTests({ name: 'icon-tile', nodes: ['root', 'icon'], render: view })
    })
  })

  describe('attrs', () => {
    attrsTests({ name: 'icon-tile', render: view })
  })
})
