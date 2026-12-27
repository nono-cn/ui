import { describe } from 'vitest'
import { Icon, IconTile, iconTileSizes, iconTileVariantNames } from '@nono/ui'
import {
  Cell,
  ColorHeader,
  Gallery,
  galleryColors,
  Header,
  itLooksLikeItsReference,
  Row,
  Section,
  SlotBox,
} from '@test/shared/gallery'

const IconTileGallery = () => (
  <Gallery>
    <Section title="Base">
      <Row title="in a sentence">
        <p class="text-sm">
          Saved in <IconTile icon="folder" size="xs" /> Reports
        </p>
      </Row>
      <Row title="does not shrink">
        <div class="flex w-48 items-center gap-3 border border-dashed p-2">
          <IconTile icon="heart" />
          <span class="min-w-0 truncate text-sm">Ada Lovelace, team lead of the design system</span>
        </div>
      </Row>
    </Section>
    <Section title="Variant × color">
      <ColorHeader />
      {iconTileVariantNames.map((variant) => (
        <Row title={variant}>
          {galleryColors.map((color) => (
            <Cell>
              <IconTile icon="heart" variant={variant} color={color} />
            </Cell>
          ))}
        </Row>
      ))}
    </Section>
    <Section title="Size">
      <Header titles={iconTileSizes} />
      {(['outline', 'frame'] as const).map((variant) => (
        <Row title={variant}>
          {iconTileSizes.map((size) => (
            <Cell>
              <IconTile icon="heart" variant={variant} size={size} />
            </Cell>
          ))}
        </Row>
      ))}
    </Section>
    <Section title="Slots">
      <Row title="default">
        <IconTile>{{ default: () => <SlotBox small /> }}</IconTile>
      </Row>
      <Row title="without default">
        <IconTile />
      </Row>
      <Row title="xs icon takes the tile's size">
        <IconTile>{{ default: () => <Icon name="heart" size="xs" /> }}</IconTile>
      </Row>
    </Section>
  </Gallery>
)

describe('IconTile visual', () => {
  itLooksLikeItsReference('icon-tile', IconTileGallery, { height: 1200 })
})
