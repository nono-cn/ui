import { describe } from 'vitest'
import type { FunctionalComponent } from 'vue'
import { FieldSet } from '@nono/ui'
import { Gallery, itLooksLikeItsReference, Row, Section, SlotBox } from '@test/shared/gallery'

const legend = 'Shipping address'
const description = 'Where we send your order.'

const control = 'h-9 border bg-background px-2 text-sm'

const fields = () => [
  <input class={control} placeholder="Street" />,
  <input class={control} placeholder="City" />,
]

const Box: FunctionalComponent = (_, { slots }) => (
  <div class="w-72 border border-dashed">{slots.default?.()}</div>
)

const FieldSetGallery = () => (
  <Gallery>
    <div class="grid grid-cols-2 items-start gap-x-12">
      <div class="flex flex-col gap-4">
        <Section title="Base">
          <Row title="as wide as the box, fields apart">
            <Box>
              <div class="flex flex-col items-start">
                <FieldSet legend={legend} description={description}>
                  {{ default: fields }}
                </FieldSet>
              </div>
            </Box>
          </Row>
          <Row title="a long option does not widen it">
            <Box>
              <FieldSet legend={legend} description={description}>
                <select class={control}>
                  <option>A pickup point with a name longer than its box</option>
                </select>
              </FieldSet>
            </Box>
          </Row>
        </Section>
        <Section title="Slots">
          <Row title="default">
            <Box>
              <FieldSet legend={legend} description={description}>
                <SlotBox full />
              </FieldSet>
            </Box>
          </Row>
          <Row title="legend">
            <Box>
              <FieldSet description={description}>
                {{ default: fields, legend: () => <SlotBox full /> }}
              </FieldSet>
            </Box>
          </Row>
          <Row title="description">
            <Box>
              <FieldSet legend={legend}>
                {{ default: fields, description: () => <SlotBox full /> }}
              </FieldSet>
            </Box>
          </Row>
        </Section>
      </div>
      <div class="flex flex-col gap-4">
        <Section title="Legend">
          <Row title="legend">
            <Box>
              <FieldSet legend={legend}>{{ default: fields }}</FieldSet>
            </Box>
          </Row>
          <Row title="with description">
            <Box>
              <FieldSet legend={legend} description={description}>
                {{ default: fields }}
              </FieldSet>
            </Box>
          </Row>
          <Row title="long legend">
            <Box>
              <FieldSet legend="Shipping address for this order and the next ones">
                {{ default: fields }}
              </FieldSet>
            </Box>
          </Row>
        </Section>
        <Section title="Description">
          <Row title="description">
            <Box>
              <FieldSet description={description}>{{ default: fields }}</FieldSet>
            </Box>
          </Row>
        </Section>
      </div>
    </div>
  </Gallery>
)

describe('FieldSet visual', () => {
  itLooksLikeItsReference('field-set', FieldSetGallery, { height: 1300 })
})
