import { describe } from 'vitest'
import { Separator, separatorPositions, separatorSizes, separatorTypes } from '@nono/ui'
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

const SeparatorGallery = () => (
  <Gallery>
    <Section title="Color">
      <ColorHeader />
      <Row title="color">
        {galleryColors.map((color) => (
          <Cell>
            <Separator color={color} />
          </Cell>
        ))}
      </Row>
      <Row title="no color">
        <Cell>
          <Separator />
        </Cell>
      </Row>
    </Section>
    <Section title="Horizontal">
      <Row title="type">
        {separatorTypes.map((type) => (
          <div class="flex w-24 flex-col items-center gap-1">
            <span class="text-xs text-muted-foreground">{type}</span>
            <Separator type={type} size="lg" />
          </div>
        ))}
      </Row>
      <Row title="size">
        {separatorSizes.map((size) => (
          <Cell>
            <Separator size={size} label={size} />
          </Cell>
        ))}
      </Row>
      <Row title="position">
        {separatorPositions.map((position) => (
          <div class="w-40">
            <Separator position={position} label={position} />
          </div>
        ))}
      </Row>
      <Row title="in a centered column">
        <div class="flex w-48 flex-col items-center gap-2 border border-dashed p-2 text-sm">
          <span>Sign in</span>
          <Separator label="or" />
          <span>Sign up</span>
        </div>
      </Row>
    </Section>
    <Section title="Vertical">
      <Row title="vertical type">
        {separatorTypes.map((type) => (
          <div class="flex w-16 flex-col items-center gap-1">
            <span class="text-xs text-muted-foreground">{type}</span>
            <div class="h-24">
              <Separator orientation="vertical" type={type} size="lg" />
            </div>
          </div>
        ))}
      </Row>
      <Row title="vertical size">
        {separatorSizes.map((size) => (
          <div class="h-24 px-8">
            <Separator orientation="vertical" size={size} label={size} />
          </div>
        ))}
      </Row>
      <Row title="vertical position">
        {separatorPositions.map((position) => (
          <div class="h-24 px-8">
            <Separator orientation="vertical" position={position} label={position} />
          </div>
        ))}
      </Row>
      <Row title="vertical, one line">
        <div class="h-24 px-8">
          <Separator orientation="vertical" label="or later" />
        </div>
      </Row>
      <Row title="in a centered row">
        <div class="flex items-center gap-3 border border-dashed p-2 text-sm">
          <div class="size-12 bg-muted" />
          <Separator orientation="vertical" />
          <span>Ada Lovelace</span>
        </div>
      </Row>
    </Section>
    <Section title="Slots">
      <Row title="default">
        <div class="w-40">
          <Separator>{{ default: () => <SlotBox small /> }}</Separator>
        </div>
      </Row>
      <Row title="vertical default">
        <div class="h-24 px-8">
          <Separator orientation="vertical">{{ default: () => <SlotBox small /> }}</Separator>
        </div>
      </Row>
    </Section>
  </Gallery>
)

describe('Separator visual', () => {
  itLooksLikeItsReference('separator', SeparatorGallery, { height: 1300 })
})
