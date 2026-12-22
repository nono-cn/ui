import { describe } from 'vitest'
import { AspectRatio } from '@nono/ui'
import { Gallery, itLooksLikeItsReference, Row } from '@test/shared/gallery'

const AspectRatioGallery = () => (
  <Gallery>
    <Row title="ratio">
      {[
        { title: 'not given', ratio: undefined },
        { title: '1', ratio: 1 },
        { title: '16 / 9', ratio: 16 / 9 },
        { title: '9 / 16', ratio: 9 / 16 },
      ].map(({ title, ratio }) => (
        <div class="w-32 self-start">
          <span class="text-xs text-muted-foreground">{title}</span>
          <AspectRatio ratio={ratio} class="bg-muted" />
        </div>
      ))}
    </Row>
  </Gallery>
)

describe('AspectRatio visual', () => {
  itLooksLikeItsReference('aspect-ratio', AspectRatioGallery)
})
