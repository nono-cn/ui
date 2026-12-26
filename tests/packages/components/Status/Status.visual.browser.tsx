import { describe } from 'vitest'
import { Status, statusSizes } from '@nono/ui'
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

const StatusGallery = () => (
  <Gallery>
    <Section title="Base">
      <Row title="in a text">
        <p class="text-sm">
          Ada Lovelace <Status color="success" /> Online
        </p>
      </Row>
      <Row title="does not shrink">
        <div class="flex w-32 items-center gap-3 border border-dashed p-2">
          <Status color="success" size="xl" />
          <span class="min-w-0 truncate text-sm">Ada Lovelace, team lead of the design system</span>
        </div>
      </Row>
    </Section>
    <Section title="Color">
      <ColorHeader />
      <Row title="color">
        {galleryColors.map((color) => (
          <Cell>
            <Status color={color} size="xl" />
          </Cell>
        ))}
      </Row>
      <Row title="color + icon">
        {galleryColors.map((color) => (
          <Cell>
            <Status color={color} size="xl" icon="check" />
          </Cell>
        ))}
      </Row>
    </Section>
    <Section title="Size">
      <Row title="size">
        {statusSizes.map((size) => (
          <div class="flex flex-col items-center gap-1">
            <span class="text-xs text-muted-foreground">{size}</span>
            <Status size={size} />
          </div>
        ))}
      </Row>
      <Row title="size + icon">
        {statusSizes.map((size) => (
          <div class="flex flex-col items-center gap-1">
            <span class="text-xs text-muted-foreground">{size}</span>
            <Status size={size} icon="check" />
          </div>
        ))}
      </Row>
    </Section>
    <Section title="Slots">
      <Row title="default">
        <Status size="xl">{{ default: () => <SlotBox small /> }}</Status>
      </Row>
      <Row title="default + pulse">
        <Status size="xl" pulse>
          {{ default: () => <SlotBox small /> }}
        </Status>
      </Row>
    </Section>
  </Gallery>
)

describe('Status visual', () => {
  itLooksLikeItsReference('status', StatusGallery)
})
