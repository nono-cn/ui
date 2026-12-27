import { describe } from 'vitest'
import type { FunctionalComponent } from 'vue'
import { Alert, alertVariantNames, type AlertVariant } from '@nono/ui'
import {
  Gallery,
  galleryColors,
  itLooksLikeItsReference,
  Section,
  SlotBox,
} from '@test/shared/gallery'

const label = 'Heads up!'
const description = 'Your report is up to date.'
const longLabel = 'Your report could not be saved because the connection was lost'
const longDescription =
  'We could not reach the server. Check your connection, and save the report again before you close this page.'
const longWord = 'https://example.com/reports/2026/quarterly-results-by-region-and-product'

const Cases: FunctionalComponent = (_, { slots }) => (
  <div class="grid grid-cols-2 items-start gap-x-8 gap-y-6">{slots.default?.()}</div>
)

const Case: FunctionalComponent<{ title: string }> = ({ title }, { slots }) => (
  <div class="flex w-72 flex-col gap-2">
    <span class="text-xs text-muted-foreground">{title}</span>
    {slots.default?.()}
  </div>
)
Case.props = ['title']

const AlertCase: FunctionalComponent<{ title: string; alert?: Record<string, unknown> }> = (
  { title, alert },
  { slots },
) => (
  <Case title={title}>
    <div class="border border-dashed p-2">
      <Alert {...alert}>{slots}</Alert>
    </div>
  </Case>
)
AlertCase.props = ['title', 'alert']

const VariantSection: FunctionalComponent<{ variant: AlertVariant }> = ({ variant }) => (
  <Section title={`Variant ${variant}`}>
    <Cases>
      {galleryColors.map((color) => (
        <Case title={color}>
          <Alert
            label="Saved"
            description="Just now"
            icon="info"
            closable
            variant={variant}
            color={color}
          />
        </Case>
      ))}
    </Cases>
  </Section>
)
VariantSection.props = ['variant']

const AlertGallery = () => (
  <Gallery>
    <div class="flex items-start gap-16">
      <div class="flex flex-col gap-12">
        {alertVariantNames.slice(0, 4).map((variant) => (
          <VariantSection variant={variant} />
        ))}
      </div>
      <div class="flex flex-col gap-12">
        {alertVariantNames.slice(4).map((variant) => (
          <VariantSection variant={variant} />
        ))}
        <Section title="Label, description and icon">
          <Cases>
            <AlertCase title="label" alert={{ label }} />
            <AlertCase title="icon and label" alert={{ label, icon: 'info' }} />
            <AlertCase title="description" alert={{ description }} />
            <AlertCase title="icon and description" alert={{ description, icon: 'info' }} />
            <AlertCase title="label and description" alert={{ label, description }} />
            <AlertCase title="all three" alert={{ label, description, icon: 'info' }} />
            <AlertCase
              title="long texts"
              alert={{ label: longLabel, description: longDescription }}
            />
            <AlertCase
              title="long texts and icon"
              alert={{ label: longLabel, description: longDescription, icon: 'info' }}
            />
          </Cases>
        </Section>
        <Section title="Closable">
          <Cases>
            <AlertCase title="label" alert={{ label, closable: true }} />
            <AlertCase
              title="label and description"
              alert={{ label, description, closable: true }}
            />
            <AlertCase
              title="long texts"
              alert={{ label: longLabel, description: longDescription, closable: true }}
            />
            <AlertCase
              title="long texts and icon"
              alert={{
                label: longLabel,
                description: longDescription,
                icon: 'info',
                closable: true,
              }}
            />
            <AlertCase title="long word" alert={{ label, description: longWord, closable: true }} />
          </Cases>
        </Section>
        <Section title="Slots">
          <Cases>
            <AlertCase title="icon" alert={{ label, description, variant: 'outline' }}>
              {{ icon: () => <SlotBox small /> }}
            </AlertCase>
            <AlertCase title="label" alert={{ description, variant: 'outline' }}>
              {{ label: () => <SlotBox small /> }}
            </AlertCase>
            <AlertCase title="description" alert={{ label, variant: 'outline' }}>
              {{ description: () => <SlotBox wide /> }}
            </AlertCase>
            <AlertCase
              title="close"
              alert={{ label, description, closable: true, variant: 'outline' }}
            >
              {{ close: () => <SlotBox small /> }}
            </AlertCase>
          </Cases>
        </Section>
      </div>
    </div>
  </Gallery>
)

describe('Alert visual', () => {
  itLooksLikeItsReference('alert', AlertGallery, { width: 1900, height: 2400 })
})
