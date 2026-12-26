import { describe } from 'vitest'
import type { FunctionalComponent, VNode } from 'vue'
import { Button, buttonSizes, buttonVariantNames } from '@nono/ui'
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

const pending = {
  onClick: () => new Promise(() => {}),
  onVnodeMounted: ({ el }: VNode) => (el as HTMLElement).click(),
}

const ColorRow: FunctionalComponent<{ title: string; button?: Record<string, unknown> }> = ({
  title,
  button,
}) => (
  <Row title={title}>
    {galleryColors.map((color) => (
      <Cell>
        <Button label="Button" color={color} {...button} />
      </Cell>
    ))}
  </Row>
)
ColorRow.props = ['title', 'button']

const VariantRow: FunctionalComponent<{ title: string; button?: Record<string, unknown> }> = ({
  title,
  button,
}) => (
  <Row title={title}>
    {buttonVariantNames.map((variant) => (
      <Cell>
        <Button label="Save" variant={variant} {...button} />
      </Cell>
    ))}
  </Row>
)
VariantRow.props = ['title', 'button']

const ButtonGallery = () => (
  <Gallery>
    <div class="grid grid-cols-2 items-start gap-x-12 gap-y-4">
      <Section title="Base">
        <Row title="label">
          <Button label="Button" />
        </Row>
        <Row title="does not shrink">
          <div class="flex w-48 items-center gap-3 border border-dashed p-2">
            <Button icon="plus" />
            <span class="min-w-0 truncate text-sm">
              Ada Lovelace, team lead of the design system
            </span>
          </div>
        </Row>
      </Section>
      <Section title="Size">
        <Header wide titles={buttonSizes} />
        {[
          { title: 'label', props: { label: 'Button' } },
          {
            title: 'icons + label',
            props: { icon: 'plus', trailingIcon: 'chevronDown', label: 'Add' },
          },
          { title: 'icon only', props: { icon: 'plus' } },
        ].map(({ title, props }) => (
          <Row title={title}>
            {buttonSizes.map((size) => (
              <Cell wide>
                <Button size={size} {...(props as object)} />
              </Cell>
            ))}
          </Row>
        ))}
      </Section>
      {buttonVariantNames.map((variant) => (
        <Section title={`Variant ${variant}`}>
          <ColorHeader />
          <ColorRow title="default" button={{ variant }} />
          <ColorRow title="hover" button={{ variant, 'data-force': 'hover' }} />
          <ColorRow title="press" button={{ variant, 'data-force': 'active' }} />
          <ColorRow title="focus" button={{ variant, 'data-force': 'focus' }} />
          <ColorRow title="disabled" button={{ variant, disabled: true }} />
          <ColorRow title="pending" button={{ variant, ...pending, label: 'Save' }} />
        </Section>
      ))}
      <Section title="Disabled and pending">
        <Header titles={buttonVariantNames} />
        <VariantRow title="disabled hover" button={{ disabled: true, 'data-force': 'hover' }} />
        <VariantRow
          title="disabled, focusable"
          button={{ disabled: true, focusableWhenDisabled: true }}
        />
        <VariantRow title="pending hover" button={{ ...pending, 'data-force': 'hover' }} />
      </Section>
      <Section title="Icons">
        <Row title="icon">
          <Button icon="plus" label="Button" />
        </Row>
        <Row title="trailingIcon">
          <Button trailingIcon="chevronDown" label="Button" />
        </Row>
        <Row title="both">
          <Button icon="plus" trailingIcon="chevronDown" label="Button" />
        </Row>
        <Row title="does not shrink">
          <div class="w-28">
            <Button block icon="plus" trailingIcon="chevronDown" label="Button" />
          </div>
        </Row>
      </Section>
      <Section title="Square">
        <Row title="square">
          <Button square label="A" />
        </Row>
        <Row title="icon only, not square">
          <Button square={false} icon="plus" />
        </Row>
        <Row title="trailingIcon only">
          <Button trailingIcon="chevronDown" />
        </Row>
      </Section>
      <Section title="Block">
        <Row title="block">
          <div class="w-96 border border-dashed p-2">
            <Button block label="Button" />
          </div>
        </Row>
      </Section>
      <Section title="Slots">
        <Row title="default">
          <Button variant="outline">{{ default: () => <SlotBox small /> }}</Button>
        </Row>
        <Row title="leading">
          <Button variant="outline" label="Button">
            {{ leading: () => <SlotBox small /> }}
          </Button>
        </Row>
        <Row title="trailing">
          <Button variant="outline" label="Button">
            {{ trailing: () => <SlotBox small /> }}
          </Button>
        </Row>
        <Row title="both">
          <Button variant="outline" label="Button">
            {{ leading: () => <SlotBox small />, trailing: () => <SlotBox small /> }}
          </Button>
        </Row>
        <Row title="loading">
          <Button variant="outline" label="Button" {...pending}>
            {{ loading: () => <SlotBox small /> }}
          </Button>
        </Row>
      </Section>
    </div>
  </Gallery>
)

describe('Button visual', () => {
  itLooksLikeItsReference('button', ButtonGallery, {
    width: 1900,
    height: 2400,
    forced: { selector: '[data-force="hover"]', property: 'backgroundColor' },
  })
})
