import { describe } from 'vitest'
import type { FunctionalComponent } from 'vue'
import { Field, Input, inputSizes, inputVariantNames } from '@nono/ui'
import {
  Cell,
  ColorHeader,
  Gallery,
  galleryColors,
  Header,
  itLooksLikeItsReference,
  Row,
  Section,
  SlotBox,
} from '@test/shared/gallery'

const defaultValue = 'Ada'
const longValue = 'Ada Lovelace, team lead of the design system'
const icons = { icon: 'search', trailingIcon: 'chevronDown' } as const

const placeholder = { placeholder: 'Search docs' }
const invalid = { 'aria-invalid': 'true' }
const focus = { 'data-force': 'focus' }
const clearHover = { ui: { clear: () => ({ 'data-force': 'hover' }) } }
const clearFocus = { ui: { clear: () => ({ 'data-force': 'focus' }) } }

const ColorRow: FunctionalComponent<{ title: string; input?: Record<string, unknown> }> = ({
  title,
  input,
}) => (
  <Row title={title}>
    {galleryColors.map((color) => (
      <Cell>
        <Input defaultValue={defaultValue} color={color} {...input} />
      </Cell>
    ))}
  </Row>
)
ColorRow.props = ['title', 'input']

const VariantRow: FunctionalComponent<{ title: string; input?: Record<string, unknown> }> = ({
  title,
  input,
}) => (
  <Row title={title}>
    {inputVariantNames.map((variant) => (
      <Cell wide>
        <Input defaultValue={defaultValue} variant={variant} {...input} />
      </Cell>
    ))}
  </Row>
)
VariantRow.props = ['title', 'input']

const SizeRow: FunctionalComponent<{ title: string; input?: Record<string, unknown> }> = ({
  title,
  input,
}) => (
  <Row title={title}>
    {inputSizes.map((size) => (
      <Cell wide>
        <Input defaultValue={defaultValue} size={size} {...input} />
      </Cell>
    ))}
  </Row>
)
SizeRow.props = ['title', 'input']

const Box: FunctionalComponent = (_, { slots }) => <div class="w-56">{slots.default?.()}</div>

const InputGallery = () => (
  <Gallery>
    <div class="grid grid-cols-2 items-start gap-x-12 gap-y-4">
      <Section title="Base">
        <Row title="as wide as the box">
          <div class="w-96 border border-dashed p-2">
            <Input defaultValue={defaultValue} />
          </div>
        </Row>
        <Row title="placeholder">
          <Box>
            <Input {...placeholder} />
          </Box>
        </Row>
        <Row title="shrinks">
          <div class="flex w-48 items-center gap-3 border border-dashed p-2">
            <Input defaultValue={longValue} />
            <span class="shrink-0 text-sm">Ada Lovelace</span>
          </div>
        </Row>
      </Section>
      <Section title="Size">
        <Header wide titles={inputSizes} />
        <SizeRow title="text" />
        <SizeRow title="icons" input={icons} />
        <SizeRow title="clearable" input={{ clearable: true }} />
        <SizeRow
          title="clearable + trailingIcon"
          input={{ clearable: true, trailingIcon: 'chevronDown' }}
        />
      </Section>
      {inputVariantNames.map((variant) => (
        <Section title={`Variant ${variant}`}>
          <ColorHeader />
          <ColorRow title="default" input={{ variant }} />
          <ColorRow title="focus" input={{ variant, ...focus }} />
          <ColorRow title="highlight" input={{ variant, highlight: true }} />
          <ColorRow title="disabled" input={{ variant, disabled: true }} />
        </Section>
      ))}
      <Section title="Disabled">
        <Header wide titles={inputVariantNames} />
        <VariantRow title="icons" input={{ disabled: true, ...icons }} />
        <VariantRow title="highlight" input={{ disabled: true, highlight: true }} />
      </Section>
      <Section title="Invalid">
        <Header wide titles={inputVariantNames} />
        <VariantRow title="aria-invalid" input={invalid} />
        <VariantRow title="focus" input={{ ...invalid, ...focus }} />
        <VariantRow title="highlight" input={{ ...invalid, highlight: true }} />
      </Section>
      <Section title="Icons">
        <Row title="icon">
          <Box>
            <Input defaultValue={defaultValue} icon="search" />
          </Box>
        </Row>
        <Row title="trailingIcon">
          <Box>
            <Input defaultValue={defaultValue} trailingIcon="chevronDown" />
          </Box>
        </Row>
        <Row title="both">
          <Box>
            <Input defaultValue={defaultValue} {...icons} />
          </Box>
        </Row>
        <Row title="do not shrink">
          <div class="w-28">
            <Input defaultValue={longValue} {...icons} />
          </div>
        </Row>
      </Section>
      <Section title="Clearable">
        <ColorHeader />
        <ColorRow title="default" input={{ clearable: true }} />
        <ColorRow title="button hover" input={{ clearable: true, ...clearHover }} />
        <ColorRow title="button focus" input={{ clearable: true, ...clearFocus }} />
        <Row title="long value">
          <Box>
            <Input defaultValue={longValue} clearable />
          </Box>
        </Row>
      </Section>
      <Section title="Slots">
        <Row title="leading">
          <Box>
            <Input defaultValue={defaultValue}>{{ leading: () => <SlotBox fill /> }}</Input>
          </Box>
        </Row>
        <Row title="trailing">
          <Box>
            <Input defaultValue={defaultValue}>{{ trailing: () => <SlotBox fill /> }}</Input>
          </Box>
        </Row>
        <Row title="trailing + clearable">
          <Box>
            <Input defaultValue={defaultValue} clearable>
              {{ trailing: () => <SlotBox fill /> }}
            </Input>
          </Box>
        </Row>
        <Row title="trailing text + clearable">
          <Box>
            <Input defaultValue={defaultValue} clearable>
              {{ trailing: () => '.com' }}
            </Input>
          </Box>
        </Row>
        <Row title="clearIcon">
          <Box>
            <Input defaultValue={defaultValue} clearable>
              {{ clearIcon: () => <SlotBox fill /> }}
            </Input>
          </Box>
        </Row>
      </Section>
      <Section title="Field">
        <Row title="size xl">
          <Box>
            <Field size="xl">
              <Input defaultValue={defaultValue} />
            </Field>
          </Box>
        </Row>
        <Row title="size lg, own size sm">
          <Box>
            <Field size="lg">
              <Input defaultValue={defaultValue} size="sm" />
            </Field>
          </Box>
        </Row>
        <Row title="invalid">
          <Box>
            <Field invalid>
              <Input defaultValue={defaultValue} />
            </Field>
          </Box>
        </Row>
        <Row title="invalid focus">
          <Box>
            <Field invalid>
              <Input defaultValue={defaultValue} {...focus} />
            </Field>
          </Box>
        </Row>
        <Row title="invalid highlight">
          <Box>
            <Field invalid>
              <Input defaultValue={defaultValue} highlight />
            </Field>
          </Box>
        </Row>
      </Section>
    </div>
  </Gallery>
)

describe('Input visual', () => {
  itLooksLikeItsReference('input', InputGallery, {
    width: 1900,
    height: 2400,
    // The focus is forced on the field, and the group around it is what shows it.
    forced: {
      selector: '[data-ui="input-root"]:has([data-force="focus"])',
      property: 'boxShadow',
    },
  })
})
