import { describe } from 'vitest'
import { Badge, badgeSizes, badgeVariantNames } from '@nono/ui'
import {
  Cell,
  ColorHeader,
  Gallery,
  galleryColors,
  itLooksLikeItsReference,
  Row,
  Section,
  SlotBox,
} from '@test/shared/gallery'

const BadgeGallery = () => (
  <Gallery>
    <Section title="Base">
      <Row title="in a column">
        <div class="flex w-56 flex-col border border-dashed">
          <Badge label="As wide as its content" size="sm" />
        </div>
      </Row>
      <Row title="in a sentence">
        <p class="text-sm">
          Marked as <Badge label="New" size="xs" /> since today
        </p>
      </Row>
      <Row title="one line">
        <div class="flex w-24 border border-dashed">
          <Badge label="A label longer than its box" icon="heart" trailingIcon="chevronDown" />
        </div>
      </Row>
    </Section>
    <Section title="Variant × color">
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
    </Section>
    <Section title="Size">
      <Row title="size">
        {badgeSizes.map((size) => (
          <Badge label={size} size={size} />
        ))}
      </Row>
      <Row title="size + icons">
        {badgeSizes.map((size) => (
          <Badge
            label={size}
            size={size}
            variant="outline"
            icon="heart"
            trailingIcon="chevronDown"
          />
        ))}
      </Row>
    </Section>
    <Section title="Icons">
      <Row title="icon">
        <Badge icon="heart" label="Leading" />
      </Row>
      <Row title="trailingIcon">
        <Badge trailingIcon="chevronDown" label="Trailing" />
      </Row>
    </Section>
    <Section title="Slots">
      <Row title="default">
        <Badge variant="outline" icon="heart" trailingIcon="chevronDown">
          {{ default: () => <SlotBox small /> }}
        </Badge>
      </Row>
      <Row title="leading">
        <Badge variant="outline" label="Leading">
          {{ leading: () => <SlotBox small /> }}
        </Badge>
      </Row>
      <Row title="trailing">
        <Badge variant="outline" label="Trailing">
          {{ trailing: () => <SlotBox small /> }}
        </Badge>
      </Row>
    </Section>
  </Gallery>
)

describe('Badge visual', () => {
  itLooksLikeItsReference('badge', BadgeGallery)
})
