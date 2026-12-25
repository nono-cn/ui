import { describe } from 'vitest'
import { Icon, iconSizes, type IconName } from '@nono/ui'
import {
  Cell,
  ColorHeader,
  Gallery,
  galleryColors,
  itLooksLikeItsReference,
  Row,
  Section,
} from '@test/shared/gallery'

const names: IconName[] = ['check', 'chevronDown', 'heart', 'trash2']

const strokes: { title: string; stroke: number | string }[] = [
  { title: '1.5', stroke: 1.5 },
  { title: '2', stroke: 2 },
  { title: "'3'", stroke: '3' },
]

const IconGallery = () => (
  <Gallery>
    <Section title="Base">
      <Row title="name">
        {names.map((name) => (
          <div class="flex flex-col items-center gap-1">
            <span class="text-xs text-muted-foreground">{name}</span>
            <Icon name={name} />
          </div>
        ))}
      </Row>
      <Row title="does not shrink">
        <div class="flex w-48 items-center gap-3 border border-dashed p-2">
          <Icon name="check" size="lg" />
          <span class="min-w-0 truncate text-sm">Ada Lovelace, team lead of the design system</span>
        </div>
      </Row>
    </Section>
    <Section title="Color">
      <ColorHeader />
      <Row title="color">
        {galleryColors.map((color) => (
          <Cell>
            <Icon name="check" color={color} />
          </Cell>
        ))}
      </Row>
    </Section>
    <Section title="Size">
      <Row title="size">
        {iconSizes.map((size) => (
          <div class="flex flex-col items-center gap-1">
            <span class="text-xs text-muted-foreground">{size}</span>
            <Icon name="check" size={size} />
          </div>
        ))}
      </Row>
    </Section>
    <Section title="Stroke">
      <Row title="stroke">
        {strokes.map(({ title, stroke }) => (
          <div class="flex flex-col items-center gap-1">
            <span class="text-xs text-muted-foreground">{title}</span>
            <Icon name="check" size="xl" stroke={stroke} />
          </div>
        ))}
      </Row>
    </Section>
  </Gallery>
)

describe('Icon visual', () => {
  itLooksLikeItsReference('icon', IconGallery)
})
