import { describe } from 'vitest'
import { Separator, separatorPositions, separatorSizes, separatorTypes } from '@nono/ui'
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

const SeparatorGallery = () => (
  <Gallery>
    <Section title="Base">
      <Row title="line">
        <Cell wide>
          <Separator />
        </Cell>
      </Row>
      <Row title="label">
        <Cell wide>
          <Separator label="or" />
        </Cell>
      </Row>
      <Row title="label on one line">
        <div class="flex h-20 w-56 justify-center">
          <Separator orientation="vertical" label="or continue with" />
        </div>
      </Row>
      <Row title="label over its neighbors">
        <div class="flex w-56 flex-col">
          <div class="h-8 bg-primary/20" />
          <Separator label="or" />
          <div class="h-8 bg-primary/20" />
        </div>
      </Row>
    </Section>
    <Section title="Orientation">
      <Row title="horizontal in a column">
        <div class="flex w-56 flex-col items-start gap-2 border border-dashed p-2 text-sm">
          <span>Privacy</span>
          <Separator orientation="horizontal" />
          <span>Terms</span>
        </div>
      </Row>
      <Row title="vertical in a row">
        <div class="flex w-56 items-center gap-3 border border-dashed p-2 text-sm">
          <div class="flex flex-col">
            <span>24</span>
            <span>Projects</span>
          </div>
          <Separator orientation="vertical" />
          <span>Terms</span>
        </div>
      </Row>
      <Row title="vertical in a wrapper">
        <div class="flex h-16 w-56 items-center gap-3 border border-dashed p-2 text-sm">
          <span>Privacy</span>
          <div class="h-full">
            <Separator orientation="vertical" />
          </div>
          <span>Terms</span>
        </div>
      </Row>
    </Section>
    <Section title="Type">
      <Header wide titles={separatorSizes} />
      {separatorTypes.map((type) => (
        <Row title={type}>
          {separatorSizes.map((size) => (
            <Cell wide>
              <Separator type={type} size={size} />
            </Cell>
          ))}
        </Row>
      ))}
    </Section>
    <Section title="Size">
      <Header wide titles={separatorSizes} />
      <Row title="horizontal">
        {separatorSizes.map((size) => (
          <Cell wide>
            <Separator size={size} label="or" />
          </Cell>
        ))}
      </Row>
      <Row title="vertical">
        {separatorSizes.map((size) => (
          <Cell wide>
            <div class="flex h-16 justify-center">
              <Separator orientation="vertical" size={size} label="or" />
            </div>
          </Cell>
        ))}
      </Row>
    </Section>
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
    <Section title="Position">
      <Header wide titles={separatorPositions} />
      <Row title="horizontal">
        {separatorPositions.map((position) => (
          <Cell wide>
            <Separator position={position} label="or" />
          </Cell>
        ))}
      </Row>
      <Row title="vertical">
        {separatorPositions.map((position) => (
          <Cell wide>
            <div class="flex h-24 justify-center">
              <Separator orientation="vertical" position={position} label="or" />
            </div>
          </Cell>
        ))}
      </Row>
    </Section>
    <Section title="Slots">
      <Row title="default">
        <Cell wide>
          <Separator>{{ default: () => <SlotBox small /> }}</Separator>
        </Cell>
      </Row>
      <Row title="default, vertical">
        <Cell wide>
          <div class="flex h-16 justify-center">
            <Separator orientation="vertical">{{ default: () => <SlotBox small /> }}</Separator>
          </div>
        </Cell>
      </Row>
    </Section>
  </Gallery>
)

describe('Separator visual', () => {
  itLooksLikeItsReference('separator', SeparatorGallery, { height: 1600 })
})
