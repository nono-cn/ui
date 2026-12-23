import { describe } from 'vitest'
import { Avatar, AvatarGroup, avatarGroupSizes, avatarVariantNames, Button } from '@nono/ui'
import {
  Cell,
  ColorHeader,
  Gallery,
  galleryColors,
  itLooksLikeItsReference,
  Row,
} from '@test/shared/gallery'

const people = ['AL', 'GH', 'AT', 'KJ', 'LT']

const avatars = (count = people.length) =>
  people.slice(0, count).map((text) => <Avatar text={text} />)

const AvatarGroupGallery = () => (
  <Gallery>
    <ColorHeader />
    <Row title="color">
      {galleryColors.map((color) => (
        <Cell>
          <AvatarGroup color={color} size="sm" max={2}>
            {avatars()}
          </AvatarGroup>
        </Cell>
      ))}
    </Row>
    <Row title="variant">
      {avatarVariantNames.map((variant) => (
        <div class="flex flex-col items-center gap-1">
          <span class="text-xs text-muted-foreground">{variant}</span>
          <AvatarGroup variant={variant} color="primary" max={3}>
            {avatars()}
          </AvatarGroup>
        </div>
      ))}
    </Row>
    <Row title="size">
      {avatarGroupSizes.map((size) => (
        <div class="flex flex-col items-center gap-1">
          <span class="text-xs text-muted-foreground">{size}</span>
          <AvatarGroup size={size} variant="solid" color="primary" max={2}>
            {avatars(4)}
          </AvatarGroup>
        </div>
      ))}
    </Row>
    <Row title="overflow slot">
      <AvatarGroup size="lg" color="primary" max={2}>
        {{
          default: () => avatars(),
          overflow: ({ count }: { count: number }) => (
            <Button size="xs" color="warning" label={`${count} more`} />
          ),
        }}
      </AvatarGroup>
    </Row>
  </Gallery>
)

describe('AvatarGroup visual', () => {
  itLooksLikeItsReference('avatar-group', AvatarGroupGallery)
})
