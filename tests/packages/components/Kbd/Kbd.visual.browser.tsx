import { describe } from 'vitest'
import { Kbd, kbdSizes, kbdVariantNames } from '@nono/ui'
import {
  Cell,
  ColorHeader,
  Gallery,
  galleryColors,
  itLooksLikeItsReference,
  Row,
  Section,
  SlotBox,
} from '@test/shared/gallery'

// The text of insert is the same on every platform, Insert, so it needs the uppercase style.
const contents: { title: string; shortcut?: string }[] = [
  { title: 'size', shortcut: 'k' },
  { title: 'size + word', shortcut: 'insert' },
  { title: 'size + empty' },
]

const KbdGallery = () => (
  <Gallery>
    <Section title="Base">
      <Row title="in a column">
        <div class="flex w-56 flex-col border border-dashed">
          <Kbd shortcut="insert" />
        </div>
      </Row>
      <Row title="does not shrink">
        <div class="flex w-40 items-center gap-2 border border-dashed text-sm">
          <span>Add a row above this one</span>
          <Kbd shortcut="insert" />
        </div>
      </Row>
      <Row title="several nodes">
        <Kbd>{{ default: () => [<span>G</span>, <span>I</span>] }}</Kbd>
      </Row>
      <Row title="in a sentence">
        <p class="text-sm">
          Press <Kbd shortcut="k" /> to search
        </p>
      </Row>
    </Section>
    <Section title="Variant × color">
      <ColorHeader />
      {kbdVariantNames.map((variant) => (
        <Row title={variant}>
          {galleryColors.map((color) => (
            <Cell>
              <Kbd shortcut="k" variant={variant} color={color} />
            </Cell>
          ))}
        </Row>
      ))}
    </Section>
    <Section title="Size">
      {contents.map(({ title, shortcut }) => (
        <Row title={title}>
          {kbdSizes.map((size) => (
            <div class="flex w-16 flex-col items-center gap-1">
              <span class="text-xs text-muted-foreground">{size}</span>
              <Kbd shortcut={shortcut} size={size} />
            </div>
          ))}
        </Row>
      ))}
    </Section>
    <Section title="Slots">
      <Row title="default">
        <Kbd>{{ default: () => <SlotBox small /> }}</Kbd>
      </Row>
    </Section>
  </Gallery>
)

describe('Kbd visual', () => {
  itLooksLikeItsReference('kbd', KbdGallery)
})
