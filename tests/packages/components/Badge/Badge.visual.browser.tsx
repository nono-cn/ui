import { describe } from 'vitest'
import { Badge, badgeSizes, badgeVariantNames } from '@nono/ui'
import {
  Cell,
  ColorHeader,
  Gallery,
  galleryColors,
  itLooksLikeItsReference,
  Row,
} from '@test/shared/gallery'

const BadgeGallery = () => (
  <Gallery>
    <ColorHeader />
    {badgeVariantNames.map((variant) => (
      <Row title={variant}>
        {galleryColors.map((color) => (
          <Cell>
            <Badge label={color} variant={variant} color={color} />
          </Cell>
        ))}
      </Row>
    ))}
    <Row title="size">
      {badgeSizes.map((size) => (
        <Badge label={size} size={size} />
      ))}
    </Row>
    <Row title="size + icons">
      {badgeSizes.map((size) => (
        <Badge label={size} size={size} variant="outline" icon="heart" trailingIcon="chevronDown" />
      ))}
    </Row>
    <Row title="icons">
      <Badge icon="heart" label="Leading" />
      <Badge trailingIcon="chevronDown" label="Trailing" />
      <Badge icon="heart" />
    </Row>
    <Row title="in a column">
      <div class="flex w-56 flex-col border border-dashed">
        <Badge label="As wide as its content" size="sm" />
      </div>
    </Row>
    <Row title="one line">
      <div class="flex w-24 border border-dashed">
        <Badge label="A label longer than its box" />
      </div>
    </Row>
  </Gallery>
)

describe('Badge visual', () => {
  itLooksLikeItsReference('badge', BadgeGallery)
})
