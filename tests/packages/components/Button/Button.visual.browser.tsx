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

const ButtonGallery = () => (
  <Gallery>
    <Section title="Color">
      <ColorHeader />
      {buttonVariantNames.map((variant) => (
        <>
          <ColorRow title={variant} button={{ variant }} />
          <ColorRow title="hover" button={{ variant, 'data-force': 'hover' }} />
          <ColorRow title="press" button={{ variant, 'data-force': 'active' }} />
        </>
      ))}
      <ColorRow title="focus" button={{ 'data-force': 'focus' }} />
      <ColorRow title="disabled" button={{ disabled: true }} />
      <ColorRow title="pending" button={{ ...pending, label: 'Save' }} />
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
    <Section title="Other">
      <Row title="icon">
        <Button icon="plus" label="Button" />
      </Row>
      <Row title="trailingIcon">
        <Button trailingIcon="chevronDown" label="Button" />
      </Row>
      <Row title="trailingIcon only">
        <Button trailingIcon="chevronDown" />
      </Row>
      <Row title="square">
        <Button square label="A" />
      </Row>
      <Row title="icon only, not square">
        <Button square={false} icon="plus" />
      </Row>
      <Row title="disabled, focusable">
        <Button disabled focusableWhenDisabled label="Button" />
      </Row>
      <Row title="block">
        <div class="w-96 border border-dashed p-2">
          <Button block label="Button" />
        </div>
      </Row>
      <Row title="does not shrink">
        <div class="flex w-48 items-center gap-3 border border-dashed p-2">
          <Button icon="plus" />
          <span class="min-w-0 truncate text-sm">Ada Lovelace, team lead of the design system</span>
        </div>
      </Row>
      <Row title="icons do not shrink">
        <div class="w-48 border border-dashed p-2">
          <Button
            block
            icon="plus"
            trailingIcon="chevronDown"
            label="Add a member to the design system team"
            ui={{ label: () => ({ class: 'min-w-0 truncate' }) }}
          />
        </div>
      </Row>
    </Section>
  </Gallery>
)

describe('Button visual', () => {
  itLooksLikeItsReference('button', ButtonGallery, {
    height: 2200,
    forced: { selector: '[data-force="hover"]', property: 'backgroundColor' },
  })
})
