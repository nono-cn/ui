import { describe } from 'vitest'
import { Avatar, AvatarGroup, avatarGroupSizes, avatarVariantNames, Button } from '@nono/ui'
import {
  Cell,
  ColorHeader,
  Gallery,
  galleryColors,
  itLooksLikeItsReference,
  Row,
  Section,
} from '@test/shared/gallery'

const people = ['AL', 'GH', 'AT', 'KJ', 'LT']

const IMAGE = `data:image/svg+xml,${encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100"><rect width="100" height="100" fill="#0d9488"/><circle cx="50" cy="50" r="25" fill="#fef3c7"/></svg>',
)}`

const avatars = (count = people.length) =>
  people.slice(0, count).map((text) => <Avatar text={text} />)

const AvatarGroupGallery = () => (
  <Gallery>
    <Section title="Base">
      <Row title="text">
        <AvatarGroup>{avatars()}</AvatarGroup>
      </Row>
      <Row title="image and icon">
        <AvatarGroup>
          <Avatar image={IMAGE} />
          <Avatar image={IMAGE} />
          <Avatar />
        </AvatarGroup>
      </Row>
      <Row title="max">
        <AvatarGroup max={2}>{avatars()}</AvatarGroup>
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
      <Row title="inside a link">
        <AvatarGroup variant="solid" color="primary">
          <Avatar text="al" />
          <a href="#gh" class="flex">
            <Avatar text="gh" />
          </a>
          <Avatar text="at" />
        </AvatarGroup>
      </Row>
      <Row title="centered in line">
        <p class="text-sm">
          Reviewed by{' '}
          <AvatarGroup size="xs">
            <Avatar image={IMAGE} />
            <Avatar image={IMAGE} />
          </AvatarGroup>{' '}
          Ada and Grace
        </p>
      </Row>
    </Section>
    <Section title="Color">
      <ColorHeader />
      {avatarVariantNames.map((variant) => (
        <Row title={variant}>
          {galleryColors.map((color) => (
            <Cell>
              <AvatarGroup variant={variant} color={color} size="sm" max={2}>
                {avatars()}
              </AvatarGroup>
            </Cell>
          ))}
        </Row>
      ))}
    </Section>
    <Section title="Size">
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
    </Section>
  </Gallery>
)

describe('AvatarGroup visual', () => {
  itLooksLikeItsReference('avatar-group', AvatarGroupGallery)
})
