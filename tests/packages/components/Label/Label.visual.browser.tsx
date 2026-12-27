import { describe } from 'vitest'
import { Label } from '@nono/ui'
import { Gallery, itLooksLikeItsReference, Row, Section, SlotBox } from '@test/shared/gallery'

const LabelGallery = () => (
  <Gallery>
    <Section title="Base">
      <Row title="label">
        <Label label="Email" />
      </Row>
      <Row title="in a line of text">
        <p>
          Before <Label label="Email" /> after
        </p>
      </Row>
      <Row title="in a column">
        <div class="flex w-56 flex-col border border-dashed p-2">
          <Label label="Email" class="border" />
        </div>
      </Row>
      <Row title="in muted text">
        <div class="text-muted-foreground">
          <Label label="Email" />
        </div>
      </Row>
      <Row title="small control">
        <Label>
          <span class="size-4 border" />
          Accept terms and conditions
        </Label>
      </Row>
      <Row title="tall control">
        <Label>
          Email
          <span class="h-9 w-32 border" />
        </Label>
      </Row>
      <Row title="long text">
        <div class="w-56 border border-dashed p-2">
          <Label>
            <span class="size-4 shrink-0 border" />
            Accept the terms and conditions of the service
          </Label>
        </div>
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
