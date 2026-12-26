import { describe } from 'vitest'
import { Badge, badgeSizes, badgeVariantNames } from '@nono/ui'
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

const BadgeGallery = () => (
  <Gallery>
    <Section title="Base">
      <Row title="label">
        <Badge label="Badge" />
      </Row>
      <Row title="in a sentence">
        <p class="text-sm">
          Marked as <Badge label="New" size="xs" /> since today
        </p>
      </Row>
      <Row title="in a column">
        <div class="flex w-56 flex-col border border-dashed p-2">
          <Badge label="As wide as its content" size="sm" />
        </div>
      </Row>
      <Row title="stays on one line">
        <div class="flex w-24 border border-dashed p-2">
          <Badge label="A label longer than its box" />
        </div>
      </Row>
    </Section>
    <Section title="Variant × color">
      <ColorHeader />
      {badgeVariantNames.map((variant) => (
        <Row title={variant}>
          {galleryColors.map((color) => (
            <Cell>
              <Badge label="Badge" variant={variant} color={color} />
            </Cell>
          ))}
        </Row>
      ))}
    </Section>
    <Section title="Size">
      <Header wide titles={badgeSizes} />
      {[
        { title: 'label', props: { label: 'Badge' } },
        {
          title: 'icons + label',
          props: { icon: 'heart', trailingIcon: 'chevronDown', label: 'Badge' },
        },
        { title: 'icon only', props: { icon: 'heart' } },
      ].map(({ title, props }) => (
        <Row title={title}>
          {badgeSizes.map((size) => (
            <Cell wide>
              <Badge size={size} {...(props as object)} />
            </Cell>
          ))}
        </Row>
      ))}
    </Section>
    <Section title="Icons">
      <Row title="icon">
        <Badge icon="heart" label="Badge" />
      </Row>
      <Row title="trailingIcon">
        <Badge trailingIcon="chevronDown" label="Badge" />
      </Row>
      <Row title="both">
        <Badge icon="heart" trailingIcon="chevronDown" label="Badge" />
      </Row>
    </Section>
    <Section title="Slots">
      <Row title="default">
        <Badge variant="outline">{{ default: () => <SlotBox small /> }}</Badge>
      </Row>
      <Row title="leading">
        <Badge variant="outline" label="Badge">
          {{ leading: () => <SlotBox small /> }}
        </Badge>
      </Row>
      <Row title="trailing">
        <Badge variant="outline" label="Badge">
          {{ trailing: () => <SlotBox small /> }}
        </Badge>
      </Row>
      <Row title="both">
        <Badge variant="outline" label="Badge">
          {{ leading: () => <SlotBox small />, trailing: () => <SlotBox small /> }}
        </Badge>
      </Row>
    </Section>
  </Gallery>
)

describe('Badge visual', () => {
  itLooksLikeItsReference('badge', BadgeGallery, { height: 1300 })
})
