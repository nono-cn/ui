import { describe } from 'vitest'
import { FieldSet } from '@nono/ui'
import { Gallery, itLooksLikeItsReference, Row } from '@test/shared/gallery'

const legend = 'Shipping address'
const description = 'Where we send your order.'

const fields = () => [<div class="h-9 bg-muted" />, <div class="h-9 bg-muted" />]

const FieldSetGallery = () => (
  <Gallery>
    <Row title="legend and description">
      {[{ legend, description }, { legend }, { description }, {}].map((props) => (
        <div class="w-48 self-start">
          <FieldSet {...props}>{{ default: fields }}</FieldSet>
        </div>
      ))}
    </Row>
    <Row title="long content">
      <div class="w-48 border border-dashed">
        <FieldSet
          legend="Shipping address for this order"
          description="Where we send your order, unless you pick it up at a store."
        >
          <div class="truncate bg-muted">A field with a text longer than its box</div>
        </FieldSet>
      </div>
    </Row>
  </Gallery>
)

describe('FieldSet visual', () => {
  itLooksLikeItsReference('field-set', FieldSetGallery)
})
