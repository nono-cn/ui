import { describe } from 'vitest'
import { Kbd, kbdSizes, kbdVariantNames } from '@nono/ui'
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

const KbdGallery = () => (
  <Gallery>
    <Section title="Base">
      <Row title="in a sentence">
        <p class="text-sm">
          Press <Kbd shortcut="mod+k" /> to search
        </p>
      </Row>
      <Row title="in a column">
        <div class="flex w-56 flex-col border border-dashed p-2">
          <Kbd shortcut="escape" />
        </div>
      </Row>
      <Row title="does not shrink">
        <div class="flex w-56 items-center gap-2 border border-dashed p-2 text-sm">
          <span>Search in every project of the team</span>
          <Kbd shortcut="mod+shift+k" />
        </div>
      </Row>
      <Row title="stays on one line">
        <div class="w-12 border border-dashed p-2">
          <Kbd>Ctrl + Shift + K</Kbd>
        </div>
      </Row>
      <Row title="code font">
        <div style={{ '--font-code': 'serif' }}>
          <Kbd shortcut="escape" size="lg" />
        </div>
      </Row>
    </Section>
    <Section title="Variant × color">
      <ColorHeader />
      {kbdVariantNames.map((variant) => (
        <Row title={variant}>
          {galleryColors.map((color) => (
            <Cell>
              <Kbd shortcut="mod+k" variant={variant} color={color} />
            </Cell>
          ))}
        </Row>
      ))}
    </Section>
    <Section title="Size">
      <Header wide titles={kbdSizes} />
      {[
        { title: 'one key', shortcut: 'k' },
        { title: 'several keys', shortcut: 'mod+shift+k' },
        { title: 'empty', shortcut: undefined },
      ].map(({ title, shortcut }) => (
        <Row title={title}>
          {kbdSizes.map((size) => (
            <Cell wide>
              <Kbd shortcut={shortcut} size={size} />
            </Cell>
          ))}
        </Row>
      ))}
    </Section>
    <Section title="Slots">
      <Row title="default">
        <Kbd>{{ default: () => <SlotBox small /> }}</Kbd>
      </Row>
      <Row title="several nodes">
        <Kbd>{{ default: () => [<SlotBox small />, <SlotBox small />] }}</Kbd>
      </Row>
    </Section>
  </Gallery>
)

describe('Kbd visual', () => {
  itLooksLikeItsReference('kbd', KbdGallery)
})
