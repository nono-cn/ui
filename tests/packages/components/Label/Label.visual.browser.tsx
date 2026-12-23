import { describe } from 'vitest'
import { Label } from '@nono/ui'
import { Gallery, itLooksLikeItsReference, Row } from '@test/shared/gallery'

const LabelGallery = () => (
  <Gallery>
    <Row title="label">
      <Label label="Email" />
    </Row>
    <Row title="inline">
      <div class="w-64 border border-dashed p-2">
        <Label label="Email" class="bg-neutral/20" />
        <span class="text-xs"> next to it</span>
      </div>
    </Row>
    <Row title="wrapped control">
      <Label>
        Email
        <div class="h-9 w-32 bg-neutral/20" />
      </Label>
    </Row>
  </Gallery>
)

describe('Label visual', () => {
  itLooksLikeItsReference('label', LabelGallery)
})
