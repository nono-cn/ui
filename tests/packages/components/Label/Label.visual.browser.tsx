import { describe } from 'vitest'
import { Label } from '@nono/ui'
import { Gallery, itLooksLikeItsReference, Row, Section, SlotBox } from '@test/shared/gallery'

const LabelGallery = () => (
  <Gallery>
    <Section title="Base">
      <Row title="label">
        <Label label="Email" />
      </Row>
      <Row title="label + control">
        <Label>
          Email
          <span class="h-9 w-32 border" />
        </Label>
      </Row>
    </Section>
    <Section title="Slots">
      <Row title="default">
        <Label>
          <SlotBox wide />
        </Label>
      </Row>
    </Section>
  </Gallery>
)

describe('Label visual', () => {
  itLooksLikeItsReference('label', LabelGallery)
})
