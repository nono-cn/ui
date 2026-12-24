import { describe } from 'vitest'
import type { FunctionalComponent } from 'vue'
import { Item, itemSizes, itemVariantNames } from '@nono/ui'
import { Gallery, itLooksLikeItsReference, Row, Section, SlotBox } from '@test/shared/gallery'

const label = 'Quarterly report'
const description = 'Updated two hours ago.'
const longDescription =
  'Updated two hours ago by the finance team, with the numbers of the second table corrected and a new summary for the board.'
const longLabel = 'Quarterly report for the finance team, second version with the corrected numbers'
const longWord = 'summary_of_the_quarterly_report_final_version_before_the_board_meeting'

const states: Record<string, Record<string, unknown>> = {
  default: {},
  hover: { 'data-force': 'hover' },
  focus: { 'data-force': 'focus' },
  disabled: { disabled: true },
  'aria-disabled': { 'aria-disabled': 'true' },
}

const Box: FunctionalComponent = (_, { slots }) => (
  <div class="w-64 shrink-0">{slots.default?.()}</div>
)

const ItemGallery = () => (
  <Gallery>
    <Section title="Base">
      <Row title="icon + label + description">
        <Box>
          <Item icon="fileText" label={label} description={description} />
        </Box>
      </Row>
      <Row title="label + description">
        <Box>
          <Item label={label} description={description} />
        </Box>
      </Row>
      <Row title="icon + label">
        <Box>
          <Item icon="fileText" label={label} />
        </Box>
      </Row>
      <Row title="icon + description">
        <Box>
          <Item icon="fileText" description={description} />
        </Box>
      </Row>
      <Row title="label">
        <Box>
          <Item label={label} />
        </Box>
      </Row>
      <Row title="description only">
        <Box>
          <Item description={description} />
        </Box>
      </Row>
      <Row title="icon only">
        <Box>
          <Item icon="fileText" />
        </Box>
      </Row>
      <Row title="empty">
        <Box>
          <Item label="" description="" />
        </Box>
      </Row>
      <Row title="icon + long label">
        <Box>
          <Item icon="fileText" label={longLabel} />
        </Box>
      </Row>
      <Row title="icon + long word">
        <Box>
          <Item icon="fileText" label={longWord} />
        </Box>
      </Row>
      <Row title="icon + long description">
        <Box>
          <Item icon="fileText" label={label} description={longDescription} />
        </Box>
      </Row>
    </Section>
    <Section title="Size">
      {itemSizes.map((size) => (
        <Row title={size}>
          <div class="w-96">
            <Item size={size} icon="fileText" label={label} description={description} />
          </div>
        </Row>
      ))}
    </Section>
    <Section title="Variant × state (button)">
      <Row>
        {itemVariantNames.map((variant) => (
          <span class="w-48 shrink-0 text-xs text-muted-foreground">{variant}</span>
        ))}
      </Row>
      {Object.entries(states).map(([title, props]) => (
        <Row title={title}>
          {itemVariantNames.map((variant) => (
            <div class="w-48 shrink-0">
              <Item
                as="button"
                variant={variant}
                icon="lock"
                label="Security"
                description="Two-step login"
                {...props}
              />
            </div>
          ))}
        </Row>
      ))}
    </Section>
    <Section title="Slots">
      <Row>
        <div class="flex flex-col gap-1">
          <span class="text-xs text-muted-foreground">media</span>
          <Box>
            <Item label={label} description={description}>
              {{ media: () => <SlotBox /> }}
            </Item>
          </Box>
        </div>
        <div class="flex flex-col gap-1">
          <span class="text-xs text-muted-foreground">default</span>
          <Box>
            <Item icon="fileText" label={label} description={description}>
              {{ default: () => <SlotBox wide /> }}
            </Item>
          </Box>
        </div>
        <div class="flex flex-col gap-1">
          <span class="text-xs text-muted-foreground">actions</span>
          <Box>
            <Item icon="fileText" label={label} description={description}>
              {{ actions: () => <SlotBox /> }}
            </Item>
          </Box>
        </div>
      </Row>
    </Section>
  </Gallery>
)

describe('Item visual', () => {
  itLooksLikeItsReference('item', ItemGallery, {
    height: 2150,
    forced: { selector: '[data-force="hover"]', property: 'backgroundColor' },
  })
})
