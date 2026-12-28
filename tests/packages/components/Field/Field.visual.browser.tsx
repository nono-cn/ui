import { describe } from 'vitest'
import type { FunctionalComponent } from 'vue'
import { Field, fieldSizes, Icon } from '@nono/ui'
import { Gallery, itLooksLikeItsReference, Row, Section, SlotBox } from '@test/shared/gallery'

const label = 'Email'
const hint = 'Optional'
const description = 'We only use it to send receipts.'
const error = 'Enter a valid email.'

const control = () => (
  <input class="block h-9 w-full border bg-background px-2 text-sm" placeholder="ada@example.com" />
)

const Box: FunctionalComponent = (_, { slots }) => (
  <div class="w-72 border border-dashed">{slots.default?.()}</div>
)

const FieldGallery = () => (
  <Gallery>
    <div class="grid grid-cols-2 items-start gap-x-12">
      <div class="flex flex-col gap-4">
        <Section title="Base">
          <Row title="as wide as the box, parts apart">
            <Box>
              <div class="flex flex-col items-start">
                <Field label={label} hint={hint} description={description} error={error}>
                  {{ default: control }}
                </Field>
              </div>
            </Box>
          </Row>
          <Row title="only the control">
            <Box>
              <Field>{{ default: control }}</Field>
            </Box>
          </Row>
        </Section>
        <Section title="Label">
          <Row title="label">
            <Box>
              <Field label={label}>{{ default: control }}</Field>
            </Box>
          </Row>
          <Row title="long label with hint">
            <Box>
              <Field label="Email address where we send every receipt" hint={hint}>
                {{ default: control }}
              </Field>
            </Box>
          </Row>
        </Section>
        <Section title="Description">
          <Row title="description">
            <Box>
              <Field description={description}>{{ default: control }}</Field>
            </Box>
          </Row>
        </Section>
        <Section title="Hint">
          <Row title="with label">
            <Box>
              <Field label={label} hint={hint}>
                {{ default: control }}
              </Field>
            </Box>
          </Row>
          <Row title="without label">
            <Box>
              <Field hint={hint}>{{ default: control }}</Field>
            </Box>
          </Row>
        </Section>
        <Section title="Error">
          <Row title="error">
            <Box>
              <Field error={error}>{{ default: control }}</Field>
            </Box>
          </Row>
          <Row title="with description">
            <Box>
              <Field description={description} error={error}>
                {{ default: control }}
              </Field>
            </Box>
          </Row>
          <Row title="true takes no space">
            <Box>
              <Field error={true}>{{ default: control }}</Field>
            </Box>
          </Row>
        </Section>
      </div>
      <div class="flex flex-col gap-4">
        <Section title="Size">
          {fieldSizes.map((size) => (
            <Row title={size}>
              <Box>
                <Field
                  label={label}
                  hint={hint}
                  description={description}
                  error={error}
                  size={size}
                >
                  {{ default: control }}
                </Field>
              </Box>
            </Row>
          ))}
        </Section>
        <Section title="Slots">
          <Row title="default">
            <Box>
              <Field label={label} description={description}>
                <SlotBox full />
              </Field>
            </Box>
          </Row>
          <Row title="default, positioned at its end">
            <Box>
              <Field label={label} description={description}>
                {{
                  default: () => [
                    control(),
                    <span class="absolute end-2 top-2.5">
                      <SlotBox small />
                    </span>,
                  ],
                }}
              </Field>
            </Box>
          </Row>
          <Row title="label">
            <Box>
              <Field hint={hint}>{{ default: control, label: () => <SlotBox wide /> }}</Field>
            </Box>
          </Row>
          <Row title="label, icon and text">
            <Box>
              <Field>{{ default: control, label: () => [<Icon name="heart" />, label] }}</Field>
            </Box>
          </Row>
          <Row title="hint">
            <Box>
              <Field label={label}>{{ default: control, hint: () => <SlotBox wide /> }}</Field>
            </Box>
          </Row>
          <Row title="description">
            <Box>
              <Field label={label}>
                {{ default: control, description: () => <SlotBox full /> }}
              </Field>
            </Box>
          </Row>
          <Row title="error">
            <Box>
              <Field label={label} error={true}>
                {{ default: control, error: () => <SlotBox full /> }}
              </Field>
            </Box>
          </Row>
        </Section>
      </div>
    </div>
  </Gallery>
)

describe('Field visual', () => {
  itLooksLikeItsReference('field', FieldGallery, { height: 1600 })
})
