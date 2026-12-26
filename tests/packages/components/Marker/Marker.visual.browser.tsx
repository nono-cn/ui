import { describe } from 'vitest'
import type { FunctionalComponent } from 'vue'
import { Marker, markerVariantNames } from '@nono/ui'
import { Gallery, itLooksLikeItsReference, Row, Section, SlotBox } from '@test/shared/gallery'

const link = { as: 'a', href: '#pull-request' }
const notPressable = { li: { as: 'li' }, 'a without href': { as: 'a' } }
const disabled = {
  'disabled button': { as: 'button', disabled: true },
  'aria-disabled button': { as: 'button', 'aria-disabled': 'true' },
  'aria-disabled link': { ...link, 'aria-disabled': 'true' },
} as const
const longWord = 'summary_of_the_conversation_before_compaction'

const Box: FunctionalComponent = (_, { slots }) => (
  <div class="w-48 border border-dashed p-2">{slots.default?.()}</div>
)

const MarkerGallery = () => (
  <Gallery>
    <Section title="Base">
      <Row title="label only">
        <Marker label="Read the files" />
      </Row>
      <Row title="icon + label">
        <Marker icon="check" label="Read the files" />
      </Row>
      <Row title="icon only">
        <Marker icon="check" />
      </Row>
      <Row title="long word">
        <Box>
          <Marker icon="check" label={longWord} />
        </Box>
        <Box>
          <div class="flex gap-2">
            <Marker icon="check" label={longWord} />
            <span class="shrink-0 text-sm">12:04</span>
          </div>
        </Box>
      </Row>
    </Section>
    <Section title="Variant">
      <Row title="variant">
        {markerVariantNames.map((variant) => (
          <Box>
            <Marker variant={variant} icon="check" label={variant} />
          </Box>
        ))}
      </Row>
      <Row title="button, long label">
        {markerVariantNames.map((variant) => (
          <Box>
            <Marker
              as="button"
              variant={variant}
              icon="search"
              label="Reviewed the files related to this change"
            />
          </Box>
        ))}
      </Row>
      <Row title="button, short label">
        {markerVariantNames.map((variant) => (
          <Box>
            <Marker as="button" variant={variant} label={variant} />
          </Box>
        ))}
      </Row>
    </Section>
    <Section title="Loading">
      <Row title="loading">
        <Marker loading label="Running tests" />
      </Row>
      <Row title="loadingIcon">
        <Marker loading loadingIcon="search" label="Searching the files" />
      </Row>
    </Section>
    <Section title="Pressable">
      <Row title="link">
        <Box>
          <Marker {...link} icon="fileText" label="At rest" />
        </Box>
        <Box>
          <Marker {...link} icon="fileText" label="Hover" data-force="hover" />
        </Box>
        <Box>
          <Marker {...link} icon="fileText" label="Press" data-force="active" />
        </Box>
        <Box>
          <Marker {...link} icon="fileText" label="Keyboard focus" data-force="focus" />
        </Box>
      </Row>
      <Row title="not pressable, hover">
        {Object.entries(notPressable).map(([label, props]) => (
          <Box>
            <Marker {...props} icon="fileText" label={label} data-force="hover" />
          </Box>
        ))}
      </Row>
      <Row title="disabled, hover">
        {Object.entries(disabled).map(([label, props]) => (
          <Box>
            <Marker {...props} icon="fileText" label={label} data-force="hover" />
          </Box>
        ))}
      </Row>
    </Section>
    <Section title="Slots">
      <Row title="label">
        <Marker icon="check">{{ label: () => <SlotBox wide /> }}</Marker>
      </Row>
      <Row title="icon">
        <Marker label="Read the files">{{ icon: () => <SlotBox small /> }}</Marker>
      </Row>
      <Row title="loading">
        <Marker loading label="Running tests">
          {{ loading: () => <SlotBox small /> }}
        </Marker>
      </Row>
    </Section>
  </Gallery>
)

describe('Marker visual', () => {
  itLooksLikeItsReference('marker', MarkerGallery, {
    height: 1100,
    forced: { selector: '[data-force="hover"]', property: 'color' },
  })
})
