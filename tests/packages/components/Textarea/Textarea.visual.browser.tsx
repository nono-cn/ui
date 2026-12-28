import { describe } from 'vitest'
import type { FunctionalComponent } from 'vue'
import { Field, Textarea, textareaSizes, textareaVariantNames } from '@nono/ui'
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

const defaultValue = 'Ada'
const longValue = 'Ada Lovelace, team lead of the design system'

const placeholder = { placeholder: 'Write a message' }
const invalid = { 'aria-invalid': 'true' }
const focus = { 'data-force': 'focus' }

const ColorRow: FunctionalComponent<{ title: string; textarea?: Record<string, unknown> }> = ({
  title,
  textarea,
}) => (
  <Row title={title}>
    {galleryColors.map((color) => (
      <Cell>
        <Textarea defaultValue={defaultValue} color={color} {...textarea} />
      </Cell>
    ))}
  </Row>
)
ColorRow.props = ['title', 'textarea']

const VariantRow: FunctionalComponent<{ title: string; textarea?: Record<string, unknown> }> = ({
  title,
  textarea,
}) => (
  <Row title={title}>
    {textareaVariantNames.map((variant) => (
      <Cell wide>
        <Textarea defaultValue={defaultValue} variant={variant} {...textarea} />
      </Cell>
    ))}
  </Row>
)
VariantRow.props = ['title', 'textarea']

const SizeRow: FunctionalComponent<{ title: string; textarea?: Record<string, unknown> }> = ({
  title,
  textarea,
}) => (
  <Row title={title}>
    {textareaSizes.map((size) => (
      <Cell wide>
        <Textarea defaultValue={defaultValue} size={size} {...textarea} />
      </Cell>
    ))}
  </Row>
)
SizeRow.props = ['title', 'textarea']

const TextareaGallery = () => (
  <Gallery>
    <div class="grid grid-cols-2 items-start gap-x-12 gap-y-4">
      <Section title="Base">
        <Row title="as wide as the box">
          <div class="w-96 border border-dashed p-2">
            <Textarea defaultValue={defaultValue} />
          </div>
        </Row>
        <Row title="placeholder">
          <div class="w-56">
            <Textarea {...placeholder} />
          </div>
        </Row>
        <Row title="shrinks">
          <div class="flex w-48 items-center gap-3 border border-dashed p-2">
            <Textarea defaultValue={longValue} />
            <span class="shrink-0 text-sm">Ada Lovelace</span>
          </div>
        </Row>
      </Section>
      <Section title="Size">
        <Header wide titles={textareaSizes} />
        <SizeRow title="three rows" />
        <SizeRow title="minimum height" textarea={{ autoResize: true }} />
      </Section>
      {textareaVariantNames.map((variant) => (
        <Section title={`Variant ${variant}`}>
          <ColorHeader />
          <ColorRow title="default" textarea={{ variant }} />
          <ColorRow title="focus" textarea={{ variant, ...focus }} />
          <ColorRow title="highlight" textarea={{ variant, highlight: true }} />
          <ColorRow title="disabled" textarea={{ variant, disabled: true }} />
        </Section>
      ))}
      <Section title="Invalid">
        <Header wide titles={textareaVariantNames} />
        <VariantRow title="aria-invalid" textarea={invalid} />
        <VariantRow title="focus" textarea={{ ...invalid, ...focus }} />
        <VariantRow title="highlight" textarea={{ ...invalid, highlight: true }} />
      </Section>
      <Section title="Field">
        <Header wide titles={['xl', 'lg, own size sm']} />
        <Row title="size">
          <Cell wide>
            <Field size="xl">
              <Textarea defaultValue={defaultValue} />
            </Field>
          </Cell>
          <Cell wide>
            <Field size="lg">
              <Textarea defaultValue={defaultValue} size="sm" />
            </Field>
          </Cell>
        </Row>
        <Header wide titles={['default', 'focus', 'highlight']} />
        <Row title="invalid">
          <Cell wide>
            <Field invalid>
              <Textarea defaultValue={defaultValue} />
            </Field>
          </Cell>
          <Cell wide>
            <Field invalid>
              <Textarea defaultValue={defaultValue} {...focus} />
            </Field>
          </Cell>
          <Cell wide>
            <Field invalid>
              <Textarea defaultValue={defaultValue} highlight />
            </Field>
          </Cell>
        </Row>
      </Section>
    </div>
  </Gallery>
)

describe('Textarea visual', () => {
  itLooksLikeItsReference('textarea', TextareaGallery, {
    width: 1900,
    height: 2400,
    forced: { selector: '[data-ui="textarea-root"][data-force="focus"]', property: 'boxShadow' },
  })
})
