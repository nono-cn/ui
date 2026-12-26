import { describe } from 'vitest'
import type { FunctionalComponent } from 'vue'
import { Chip, chipPositions, chipSizes } from '@nono/ui'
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

const Box: FunctionalComponent = () => (
  <div class="size-10 rounded-full border border-border bg-muted" />
)

const ChipGallery = () => (
  <Gallery>
    <Section title="Base">
      <Row title="dot">
        {[undefined, ''].map((text) => (
          <Cell>
            <Chip text={text}>
              <Box />
            </Chip>
          </Cell>
        ))}
      </Row>
      <Row title="text">
        {[0, 3, '99+'].map((text) => (
          <Cell>
            <Chip text={text}>
              <Box />
            </Chip>
          </Cell>
        ))}
      </Row>
      <Row title="does not stretch">
        <div class="flex w-24 flex-col border border-dashed p-2">
          <Chip>
            <Box />
          </Chip>
        </div>
        <div class="flex h-16 w-24 border border-dashed p-2">
          <Chip position="bottom-right">
            <Box />
          </Chip>
        </div>
      </Row>
    </Section>
    <Section title="Color">
      <ColorHeader />
      <Row title="dot">
        {galleryColors.map((color) => (
          <Cell>
            <Chip color={color}>
              <Box />
            </Chip>
          </Cell>
        ))}
      </Row>
      <Row title="text">
        {galleryColors.map((color) => (
          <Cell>
            <Chip color={color} text="3">
              <Box />
            </Chip>
          </Cell>
        ))}
      </Row>
    </Section>
    <Section title="Size">
      <Row title="dot">
        {chipSizes.map((size) => (
          <div class="flex flex-col items-center gap-1">
            <span class="text-xs text-muted-foreground">{size}</span>
            <Chip size={size}>
              <Box />
            </Chip>
          </div>
        ))}
      </Row>
      <Row title="text">
        {chipSizes.map((size) => (
          <div class="flex flex-col items-center gap-1">
            <span class="text-xs text-muted-foreground">{size}</span>
            <Chip size={size} text="3">
              <Box />
            </Chip>
          </div>
        ))}
      </Row>
    </Section>
    <Section title="Position">
      <Header titles={chipPositions} />
      <Row title="dot">
        {chipPositions.map((position) => (
          <Cell>
            <Chip position={position}>
              <Box />
            </Chip>
          </Cell>
        ))}
      </Row>
      <Row title="long text">
        {chipPositions.map((position) => (
          <Cell>
            <Chip position={position} text="99+">
              <Box />
            </Chip>
          </Cell>
        ))}
      </Row>
      <Row title="inset">
        {chipPositions.map((position) => (
          <Cell>
            <Chip position={position} inset>
              <Box />
            </Chip>
          </Cell>
        ))}
      </Row>
      <Row title="inset + text">
        {chipPositions.map((position) => (
          <Cell>
            <Chip position={position} text="99+" inset>
              <Box />
            </Chip>
          </Cell>
        ))}
      </Row>
    </Section>
    <Section title="Slots">
      <Row title="default">
        <Chip>
          <SlotBox />
          <SlotBox small />
        </Chip>
      </Row>
      <Row title="indicator">
        <Chip>{{ default: () => <Box />, indicator: () => <SlotBox small /> }}</Chip>
      </Row>
    </Section>
  </Gallery>
)

describe('Chip visual', () => {
  itLooksLikeItsReference('chip', ChipGallery, { height: 1200 })
})
