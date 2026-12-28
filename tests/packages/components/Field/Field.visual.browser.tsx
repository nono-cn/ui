import { describe } from 'vitest'
import type { FunctionalComponent } from 'vue'
import { Field, fieldSizes, Icon } from '@nono/ui'
import { Gallery, itLooksLikeItsReference, Row, Section, SlotBox } from '@test/shared/gallery'

const label = 'Email'
const longLabel = 'Email address where we send every single receipt'
const hint = 'Optional'
const description = 'We only use it to send receipts.'
const errors = [{ message: 'Enter a valid email.' }]
const severalErrors = [...errors, { message: 'It is already taken.' }]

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
                <Field label={label} hint={hint} description={description} invalid errors={errors}>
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
          <Row title="long label">
            <Box>
              <Field label={longLabel}>{{ default: control }}</Field>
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
          <Row title="with long label">
            <Box>
              <Field label={longLabel} hint={hint}>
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
        <Section title="Errors">
          <Row title="error">
            <Box>
              <Field invalid errors={errors}>
                {{ default: control }}
              </Field>
            </Box>
          </Row>
          <Row title="several">
            <Box>
              <Field invalid errors={severalErrors}>
                {{ default: control }}
              </Field>
            </Box>
          </Row>
          <Row title="with description">
            <Box>
              <Field description={description} invalid errors={errors}>
                {{ default: control }}
              </Field>
            </Box>
          </Row>
          <Row title="no text takes no space">
            <Box>
              <Field invalid>{{ default: control }}</Field>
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
                  invalid
                  errors={errors}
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
              <Field label={label} invalid>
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
