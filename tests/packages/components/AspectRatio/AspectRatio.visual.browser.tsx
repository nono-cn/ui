import { describe } from 'vitest'
import { AspectRatio } from '@nono/ui'
import { Gallery, itLooksLikeItsReference, Row, Section } from '@test/shared/gallery'

const ratios = [
  { title: 'not given', ratio: undefined },
  { title: '1', ratio: 1 },
  { title: '16 / 9', ratio: 16 / 9 },
  { title: '9 / 16', ratio: 9 / 16 },
]

const AspectRatioGallery = () => (
  <Gallery>
    <Section title="Base">
      <Row title="taller content">
        <div class="mb-10 w-32">
          <AspectRatio ratio={16 / 9} class="bg-muted">
            <div class="h-24 w-12 border border-dashed" />
          </AspectRatio>
        </div>
      </Row>
      <Row title="does not shrink">
        <div class="mb-12 flex h-24 w-32 flex-col border border-dashed">
          <AspectRatio ratio={16 / 9} class="bg-muted" />
          <span class="h-16 shrink-0 text-sm">Text</span>
        </div>
      </Row>
    </Section>
    <Section title="Ratio">
      <Row title="ratio">
        {ratios.map(({ title, ratio }) => (
          <div class="w-32 self-start">
            <span class="text-xs text-muted-foreground">{title}</span>
            <AspectRatio ratio={ratio} class="bg-muted" />
          </div>
        ))}
      </Row>
    </Section>
  </Gallery>
)

describe('AspectRatio visual', () => {
  itLooksLikeItsReference('aspect-ratio', AspectRatioGallery)
})
