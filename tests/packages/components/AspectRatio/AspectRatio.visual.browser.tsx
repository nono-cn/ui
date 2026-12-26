import { describe } from 'vitest'
import { AspectRatio } from '@nono/ui'
import { Gallery, itLooksLikeItsReference, Row, Section, SlotBox } from '@test/shared/gallery'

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
      <Row title="taller sibling">
        <div class="flex w-32 border border-dashed">
          <AspectRatio ratio={16 / 9} class="w-20 bg-muted" />
          <span class="h-16 text-sm">Text</span>
        </div>
      </Row>
      <Row title="absolute content">
        <div class="w-32">
          <AspectRatio ratio={16 / 9} class="bg-muted">
            <div class="absolute inset-2 border border-dashed" />
          </AspectRatio>
        </div>
      </Row>
    </Section>
    <Section title="Ratio">
      <Row title="1">
        <div class="w-32">
          <AspectRatio ratio={1} class="bg-muted" />
        </div>
      </Row>
      <Row title="16 / 9">
        <div class="w-32">
          <AspectRatio ratio={16 / 9} class="bg-muted" />
        </div>
      </Row>
    </Section>
    <Section title="Slots">
      <Row title="default">
        <div class="w-32">
          <AspectRatio ratio={16 / 9} class="bg-muted">
            <SlotBox />
          </AspectRatio>
        </div>
      </Row>
    </Section>
  </Gallery>
)

describe('AspectRatio visual', () => {
  itLooksLikeItsReference('aspect-ratio', AspectRatioGallery)
})
