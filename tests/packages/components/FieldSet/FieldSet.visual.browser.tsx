import { describe } from 'vitest'
import type { FunctionalComponent } from 'vue'
import { FieldSet } from '@nono/ui'
import { Gallery, itLooksLikeItsReference, Row, Section, SlotBox } from '@test/shared/gallery'

const legend = 'Shipping address'
const description = 'Where we send your order.'

const fields = () => [<div class="h-9 bg-muted" />, <div class="h-9 bg-muted" />]

const Box: FunctionalComponent = (_, { slots }) => (
  <div class="w-72 border border-dashed">{slots.default?.()}</div>
)

const FieldSetGallery = () => (
  <Gallery>
    <div class="grid grid-cols-2 items-start gap-x-12">
      <div class="flex flex-col gap-4">
        <Section title="Base">
          <Row title="fields">
            <Box>
              <FieldSet>{{ default: fields }}</FieldSet>
            </Box>
          </Row>
          <Row title="in a column aligned to the start">
            <Box>
              <div class="flex flex-col items-start">
                <FieldSet>{{ default: fields }}</FieldSet>
              </div>
            </Box>
          </Row>
          <Row title="a field with a long text">
            <Box>
              <FieldSet>
                <div class="truncate bg-muted">A field with a text longer than its box</div>
              </FieldSet>
            </Box>
          </Row>
        </Section>
        <Section title="Slots">
          <Row title="default">
            <Box>
              <FieldSet legend={legend} description={description}>
                <SlotBox />
              </FieldSet>
            </Box>
          </Row>
          <Row title="legend">
            <Box>
              <FieldSet description={description}>
                {{ default: fields, legend: () => <SlotBox small /> }}
              </FieldSet>
            </Box>
          </Row>
          <Row title="description">
            <Box>
              <FieldSet legend={legend}>
                {{ default: fields, description: () => <SlotBox small /> }}
              </FieldSet>
            </Box>
          </Row>
        </Section>
      </div>
      <Section title="Legend and description">
        <Row title="legend">
          <Box>
            <FieldSet legend={legend}>{{ default: fields }}</FieldSet>
          </Box>
        </Row>
        <Row title="description">
          <Box>
            <FieldSet description={description}>{{ default: fields }}</FieldSet>
          </Box>
        </Row>
        <Row title="both">
          <Box>
            <FieldSet legend={legend} description={description}>
              {{ default: fields }}
            </FieldSet>
          </Box>
        </Row>
        <Row title="long texts">
          <Box>
            <FieldSet
              legend="Shipping address for this order and the next ones"
              description="Where we send your order, unless you pick it up at a store near you."
            >
              {{ default: fields }}
            </FieldSet>
          </Box>
        </Row>
      </Section>
    </div>
  </Gallery>
)

describe('FieldSet visual', () => {
  itLooksLikeItsReference('field-set', FieldSetGallery, { height: 1300 })
})
