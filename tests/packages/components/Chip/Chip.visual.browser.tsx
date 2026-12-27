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

const indicators = [
  { title: 'dot', text: undefined },
  { title: 'text', text: '3' },
]

const longIndicators = [
  { title: 'dot', text: undefined },
  { title: 'long text', text: '99+' },
]

const ChipGallery = () => (
  <Gallery>
    <Section title="Base">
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
    <Section title="Text">
      <Row title="empty">
        {[undefined, ''].map((text) => (
          <Cell>
            <Chip text={text}>
              <Box />
            </Chip>
          </Cell>
        ))}
      </Row>
      <Row title="text">
        {[0, 3].map((text) => (
          <Cell>
            <Chip text={text}>
              <Box />
            </Chip>
          </Cell>
        ))}
      </Row>
      <Row title="long text">
        {['99+', '9 new'].map((text) => (
          <Cell>
            <Chip text={text}>
              <Box />
            </Chip>
          </Cell>
        ))}
      </Row>
    </Section>
    <Section title="Color">
      <ColorHeader />
      {indicators.map(({ title, text }) => (
        <Row title={title}>
          {galleryColors.map((color) => (
            <Cell>
              <Chip color={color} text={text}>
                <Box />
              </Chip>
            </Cell>
          ))}
        </Row>
      ))}
    </Section>
    <Section title="Size">
      <Header titles={chipSizes} />
      {indicators.map(({ title, text }) => (
        <Row title={title}>
          {chipSizes.map((size) => (
            <Cell>
              <Chip size={size} text={text}>
                <Box />
              </Chip>
            </Cell>
          ))}
        </Row>
      ))}
    </Section>
    <Section title="Position">
      <Header titles={chipPositions} />
      {longIndicators.map(({ title, text }) => (
        <Row title={title}>
          {chipPositions.map((position) => (
            <Cell>
              <Chip position={position} text={text}>
                <Box />
              </Chip>
            </Cell>
          ))}
        </Row>
      ))}
    </Section>
    <Section title="Inset">
      <Header titles={chipPositions} />
      {longIndicators.map(({ title, text }) => (
        <Row title={title}>
          {chipPositions.map((position) => (
            <Cell>
              <Chip position={position} text={text} inset>
                <Box />
              </Chip>
            </Cell>
          ))}
        </Row>
      ))}
    </Section>
    <Section title="Slots">
      <Row title="default">
        <Chip>
          <SlotBox />
        </Chip>
      </Row>
      <Row title="without default">
        {indicators.map(({ text }) => (
          <Cell>
            <Chip text={text} />
          </Cell>
        ))}
      </Row>
      <Row title="indicator over z-index">
        <Chip text="3" inset>
          <div class="relative z-10 size-10 border border-border bg-muted" />
        </Chip>
      </Row>
      <Row title="indicator">
        <Chip>{{ default: () => <Box />, indicator: () => <SlotBox small /> }}</Chip>
      </Row>
    </Section>
  </Gallery>
)

describe('Chip visual', () => {
  itLooksLikeItsReference('chip', ChipGallery, { width: 1200, height: 1500 })
})
