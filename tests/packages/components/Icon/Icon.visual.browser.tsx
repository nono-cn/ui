import { describe } from 'vitest'
import { Icon, iconNames, iconSizes } from '@nono/ui'
import {
  Cell,
  ColorHeader,
  Gallery,
  galleryColors,
  Header,
  itLooksLikeItsReference,
  Row,
  Section,
} from '@test/shared/gallery'

const strokes = [1.5, 2, '3']

const IconGallery = () => (
  <Gallery>
    <Section title="Base">
      <Row title="next to text">
        <p class="flex items-center gap-2 text-sm text-muted-foreground">
          <Icon name="lock" size="sm" /> Only you can see this
        </p>
      </Row>
      <Row title="does not shrink">
        <div class="flex w-48 items-center gap-3 border border-dashed p-2">
          <Icon name="user" size="lg" />
          <span class="min-w-0 truncate text-sm">Ada Lovelace, team lead of the design system</span>
        </div>
      </Row>
    </Section>
    <Section title="Name">
      <div class="grid w-fit grid-cols-6 gap-3">
        {iconNames.map((name) => (
          <Cell wide>
            <div class="flex items-center gap-2">
              <Icon name={name} />
              <span class="text-xs text-muted-foreground">{name}</span>
            </div>
          </Cell>
        ))}
      </div>
    </Section>
    <Section title="Size">
      <Header titles={iconSizes} />
      <Row title="size">
        {iconSizes.map((size) => (
          <Cell>
            <Icon name="star" size={size} />
          </Cell>
        ))}
      </Row>
    </Section>
    <Section title="Color">
      <ColorHeader />
      <Row title="color">
        {galleryColors.map((color) => (
          <Cell>
            <Icon name="heart" size="xl" color={color} />
          </Cell>
        ))}
      </Row>
    </Section>
    <Section title="Stroke">
      <Header titles={['1.5', '2', "'3'"]} />
      <Row title="stroke">
        {strokes.map((stroke) => (
          <Cell>
            <Icon name="search" size="xl" stroke={stroke} />
          </Cell>
        ))}
      </Row>
    </Section>
  </Gallery>
)

describe('Icon visual', () => {
  itLooksLikeItsReference('icon', IconGallery)
})
