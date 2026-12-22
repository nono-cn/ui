import { describe } from 'vitest'
import type { FunctionalComponent } from 'vue'
import { Chip, chipPositions, chipSizes } from '@nono/ui'
import {
  Cell,
  ColorHeader,
  Gallery,
  galleryColors,
  itLooksLikeItsReference,
  Row,
} from '@test/shared/gallery'

const Box: FunctionalComponent = () => (
  <div class="size-10 rounded-full border border-border bg-muted" />
)

const ChipGallery = () => (
  <Gallery>
    <ColorHeader />
    <Row title="color">
      {galleryColors.map((color) => (
        <Cell>
          <Chip color={color} text="3">
            <Box />
          </Chip>
        </Cell>
      ))}
    </Row>
    <Row title="text">
      <Chip>
        <Box />
      </Chip>
      <Chip text={0}>
        <Box />
      </Chip>
      <Chip text="99+">
        <Box />
      </Chip>
    </Row>
    <Row title="size">
      {chipSizes.map((size) => (
        <div class="flex flex-col items-center gap-1">
          <span class="text-xs text-muted-foreground">{size}</span>
          <Chip size={size}>
            <Box />
          </Chip>
        </div>
      ))}
    </Row>
    <Row title="size + text">
      {chipSizes.map((size) => (
        <div class="flex flex-col items-center gap-1">
          <span class="text-xs text-muted-foreground">{size}</span>
          <Chip size={size} text="3">
            <Box />
          </Chip>
        </div>
      ))}
    </Row>
    <Row title="position">
      {chipPositions.map((position) => (
        <div class="flex flex-col items-center gap-1">
          <span class="text-xs text-muted-foreground">{position}</span>
          <Chip position={position}>
            <Box />
          </Chip>
        </div>
      ))}
    </Row>
    <Row title="inset">
      {chipPositions.map((position) => (
        <div class="flex flex-col items-center gap-1">
          <span class="text-xs text-muted-foreground">{position}</span>
          <Chip inset={true} position={position}>
            <Box />
          </Chip>
        </div>
      ))}
    </Row>
    <Row title="does not shrink">
      <div class="flex w-48 items-center gap-3 border border-dashed p-2">
        <Chip text="3">
          <Box />
        </Chip>
        <span class="min-w-0 flex-1 truncate text-sm">Ada Lovelace, team lead</span>
      </div>
    </Row>
  </Gallery>
)

describe('Chip visual', () => {
  itLooksLikeItsReference('chip', ChipGallery)
})
