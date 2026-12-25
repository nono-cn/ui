import { describe } from 'vitest'
import { IconTile, iconTileSizes, iconTileVariantNames } from '@nono/ui'
import {
  Cell,
  ColorHeader,
  Gallery,
  galleryColors,
  itLooksLikeItsReference,
  Row,
  Section,
} from '@test/shared/gallery'

const IconTileGallery = () => (
  <Gallery>
    <Section title="Base">
      <Row title="icon">
        <IconTile icon="heart" />
      </Row>
      <Row title="empty">
        <IconTile />
      </Row>
      <Row title="centered in line">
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
    <Section title="Color">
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
      <Row title="size">
        {iconTileSizes.map((size) => (
          <div class="flex flex-col items-center gap-1">
            <span class="text-xs text-muted-foreground">{size}</span>
            <IconTile icon="heart" size={size} />
          </div>
        ))}
      </Row>
      <Row title="size + frame">
        {iconTileSizes.map((size) => (
          <div class="flex flex-col items-center gap-1">
            <span class="text-xs text-muted-foreground">{size}</span>
            <IconTile icon="heart" size={size} variant="frame" />
          </div>
        ))}
      </Row>
    </Section>
  </Gallery>
)

describe('IconTile visual', () => {
  itLooksLikeItsReference('icon-tile', IconTileGallery)
})
