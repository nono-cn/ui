import { describe } from 'vitest'
import type { FunctionalComponent } from 'vue'
import { Button, ButtonGroup, buttonGroupOrientations, buttonGroupSizes } from '@nono/ui'
import { Gallery, itLooksLikeItsReference, Row, Section, SlotBox } from '@test/shared/gallery'

const variants = ['outline', 'solid'] as const

const Box: FunctionalComponent = (_, { slots }) => (
  <div class="w-80 border border-dashed p-2 text-sm">{slots.default?.()}</div>
)

const ButtonGroupGallery = () => (
  <Gallery>
    <Section title="Base">
      <Row title="one button">
        <ButtonGroup>
          <Button label="Copy" variant="outline" />
        </ButtonGroup>
      </Row>
      <Row title="focus">
        {buttonGroupOrientations.map((orientation) => (
          <div>
            <ButtonGroup orientation={orientation}>
              <Button label="Copy" color="warning" />
              <Button label="Cut" color="warning" data-force="focus" />
              <Button label="Paste" color="warning" />
            </ButtonGroup>
          </div>
        ))}
      </Row>
    </Section>
    <Section title="Size">
      {buttonGroupSizes.map((size) => (
        <Row title={size}>
          <ButtonGroup size={size}>
            <Button label="Copy" variant="outline" />
            <Button label="Paste" variant="outline" />
            <Button icon="trash2" variant="outline" />
          </ButtonGroup>
        </Row>
      ))}
    </Section>
    <Section title="Orientation">
      <Row title="horizontal, in a line of text">
        {variants.map((variant) => (
          <Box>
            <ButtonGroup orientation="horizontal">
              <Button label="Copy" variant={variant} />
              <Button label="Cut" variant={variant} />
              <Button label="Paste" variant={variant} />
            </ButtonGroup>{' '}
            Text
          </Box>
        ))}
      </Row>
      <Row title="vertical, and only icons">
        {variants.map((variant) => (
          <Box>
            <ButtonGroup orientation="vertical">
              <Button label="Copy" variant={variant} />
              <Button label="Cut" variant={variant} />
              <Button label="Paste" variant={variant} />
              <Button icon="trash2" variant={variant} />
            </ButtonGroup>{' '}
            <ButtonGroup orientation="vertical">
              <Button icon="check" variant={variant} />
              <Button icon="trash2" variant={variant} />
            </ButtonGroup>
          </Box>
        ))}
      </Row>
    </Section>
    <Section title="Slots">
      <Row title="default">
        <ButtonGroup>
          <SlotBox />
        </ButtonGroup>
      </Row>
    </Section>
  </Gallery>
)

describe('ButtonGroup visual', () => {
  itLooksLikeItsReference('button-group', ButtonGroupGallery, {
    forced: { selector: '[data-force="focus"]', property: 'boxShadow' },
  })
})
