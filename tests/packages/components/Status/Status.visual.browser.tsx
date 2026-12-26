import { describe } from 'vitest'
import { Status, statusSizes } from '@nono/ui'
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

const StatusGallery = () => (
  <Gallery>
    <Section title="Base">
      <Row title="in a sentence">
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
      <Row title="dot">
        {galleryColors.map((color) => (
          <Cell>
            <Status color={color} size="xl" />
          </Cell>
        ))}
      </Row>
      <Row title="icon">
        {galleryColors.map((color) => (
          <Cell>
            <Status color={color} size="xl" icon="check" />
          </Cell>
        ))}
      </Row>
    </Section>
    <Section title="Size">
      <Header titles={statusSizes} />
      <Row title="dot">
        {statusSizes.map((size) => (
          <Cell>
            <Status size={size} />
          </Cell>
        ))}
      </Row>
      <Row title="icon">
        {statusSizes.map((size) => (
          <Cell>
            <Status size={size} icon="check" />
          </Cell>
        ))}
      </Row>
    </Section>
    <Section title="Pulse">
      <Row title="ring, enlarged">
        <div class="p-2">
          {/* At its own size the ring blends into the dot. */}
          <Status color="success" size="xl" pulse ui={{ ping: () => ({ style: 'scale: 2' }) }} />
        </div>
      </Row>
      <Row title="behind the icon">
        <Status size="xl" icon="check" pulse />
      </Row>
      <Row title="behind the slot">
        <Status color="warning" size="xl" pulse>
          {{ default: () => <SlotBox small /> }}
        </Status>
      </Row>
    </Section>
    <Section title="Slots">
      <Row title="default">
        <Status color="warning" size="xl">
          {{ default: () => <SlotBox small /> }}
        </Status>
      </Row>
    </Section>
  </Gallery>
)

describe('Status visual', () => {
  itLooksLikeItsReference('status', StatusGallery)
})
