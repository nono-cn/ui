import { describe } from 'vitest'
import { Progress, progressSizes } from '@nono/ui'
import {
  Cell,
  ColorHeader,
  Gallery,
  galleryColors,
  Header,
  itLooksLikeItsReference,
  Row,
  Section,
} from '@test/shared/gallery'

const baseValues = [0, 2, 50, 100]
const directions = [false, true]
const orientations = ['horizontal', 'vertical'] as const

const ProgressGallery = () => (
  <Gallery>
    <Section title="Base">
      <Header wide titles={baseValues.map(String)} />
      <Row title="value">
        {baseValues.map((value) => (
          <Cell wide>
            <Progress value={value} />
          </Cell>
        ))}
      </Row>
    </Section>
    <Section title="Label and value">
      <Header wide titles={orientations} />
      <Row title="label">
        {orientations.map((orientation) => (
          <Cell wide>
            <div class={orientation === 'vertical' ? 'h-32' : undefined}>
              <Progress value={50} label="Uploading" orientation={orientation} />
            </div>
          </Cell>
        ))}
      </Row>
      <Row title="long label">
        {orientations.map((orientation) => (
          <Cell wide>
            <div class={orientation === 'vertical' ? 'h-32' : undefined}>
              <Progress
                value={50}
                label="Uploading the photos of the summer"
                orientation={orientation}
              />
            </div>
          </Cell>
        ))}
      </Row>
      <Row title="value only">
        {orientations.map((orientation) => (
          <Cell wide>
            <div class={orientation === 'vertical' ? 'h-32' : undefined}>
              <Progress value={50} showValue orientation={orientation} />
            </div>
          </Cell>
        ))}
      </Row>
      <Row title="label + value">
        {orientations.map((orientation) => (
          <Cell wide>
            <div class={orientation === 'vertical' ? 'h-32' : undefined}>
              <Progress value={50} label="Uploading" showValue orientation={orientation} />
            </div>
          </Cell>
        ))}
      </Row>
      <Row title="long label + value">
        {orientations.map((orientation) => (
          <Cell wide>
            <div class={orientation === 'vertical' ? 'h-32' : undefined}>
              <Progress
                value={50}
                label="Uploading the photos of the summer"
                showValue
                orientation={orientation}
              />
            </div>
          </Cell>
        ))}
      </Row>
    </Section>
    <Section title="Color">
      <ColorHeader />
      <Row title="indicator">
        {galleryColors.map((color) => (
          <Cell>
            <Progress value={50} color={color} />
          </Cell>
        ))}
      </Row>
    </Section>
    <Section title="Size">
      <Header wide titles={progressSizes} />
      <Row title="horizontal">
        {progressSizes.map((size) => (
          <Cell wide>
            <Progress value={50} label="Uploading" showValue size={size} />
          </Cell>
        ))}
      </Row>
      <Row title="vertical">
        {progressSizes.map((size) => (
          <Cell wide>
            <div class="h-32">
              <Progress value={50} label="Uploading" showValue size={size} orientation="vertical" />
            </div>
          </Cell>
        ))}
      </Row>
    </Section>
    <Section title="Inverted">
      <Header wide titles={['normal', 'inverted']} />
      <Row title="horizontal">
        {directions.map((inverted) => (
          <Cell wide>
            <Progress value={25} inverted={inverted} />
          </Cell>
        ))}
      </Row>
      <Row title="right to left">
        {directions.map((inverted) => (
          <Cell wide>
            <div dir="rtl">
              <Progress value={25} label="Files" showValue inverted={inverted} />
            </div>
          </Cell>
        ))}
      </Row>
      <Row title="vertical">
        {directions.map((inverted) => (
          <Cell wide>
            <div class="h-24">
              <Progress value={25} inverted={inverted} orientation="vertical" />
            </div>
          </Cell>
        ))}
      </Row>
    </Section>
  </Gallery>
)

describe('Progress visual', () => {
  itLooksLikeItsReference('progress', ProgressGallery, { height: 1700 })
})
