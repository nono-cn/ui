import { describe } from 'vitest'
import type { FunctionalComponent } from 'vue'
import { Avatar, AvatarGroup, avatarSizes, avatarVariantNames, type AvatarVariant } from '@nono/ui'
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

const WIDE_IMAGE = `data:image/svg+xml,${encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" width="200" height="100"><rect width="200" height="100" fill="#0d9488"/><rect width="60" height="100" fill="#e11d48"/><circle cx="100" cy="50" r="25" fill="#fef3c7"/></svg>',
)}`

const BROKEN_IMAGE = 'data:image/png;base64,broken'

const disabled = { disabled: true }

const ColorRow: FunctionalComponent<{ title: string; variant: AvatarVariant; force?: string }> = ({
  title,
  variant,
  force,
}) => (
  <Row title={title}>
    {galleryColors.map((color) => (
      <Cell>
        <Avatar
          as={force ? 'button' : 'span'}
          text="al"
          variant={variant}
          color={color}
          data-force={force}
        />
      </Cell>
    ))}
  </Row>
)
ColorRow.props = ['title', 'variant', 'force']

const AvatarGallery = () => (
  <Gallery>
    <Section title="Base">
      <Row title="image">
        <Avatar image={WIDE_IMAGE} />
      </Row>
      <Row title="text">
        <Avatar text="al" />
      </Row>
      <Row title="icon by default">
        <Avatar />
      </Row>
      <Row title="icon">
        <Avatar icon="heart" />
      </Row>
      <Row title="broken image">
        <Avatar image={BROKEN_IMAGE} text="al" />
      </Row>
      <Row title="centered in line">
        <p class="text-sm">
          Reviewed by <Avatar size="xs" image={WIDE_IMAGE} /> Ada Lovelace
        </p>
      </Row>
      <Row title="does not shrink">
        <div class="flex w-48 items-center gap-3 border border-dashed p-2">
          <Avatar text="al" />
          <span class="min-w-0 truncate text-sm">Ada Lovelace, team lead of the design system</span>
        </div>
      </Row>
      <Row title="long text">
        <Avatar variant="solid" text="lovelace" />
      </Row>
    </Section>
    <Section title="Color">
      <ColorHeader />
      {avatarVariantNames.map((variant) => (
        <ColorRow title={variant} variant={variant} />
      ))}
    </Section>
    <Section title="Size">
      <Header titles={avatarSizes} />
      {[
        { title: 'text', props: { text: 'al' } },
        { title: 'icon', props: {} },
        { title: 'image', props: { image: WIDE_IMAGE } },
      ].map(({ title, props }) => (
        <Row title={title}>
          {avatarSizes.map((size) => (
            <Cell>
              <Avatar size={size} {...props} />
            </Cell>
          ))}
        </Row>
      ))}
    </Section>
    <Section title="Pressable">
      <ColorHeader />
      {avatarVariantNames.map((variant) => (
        <>
          <ColorRow title={`${variant} + hover`} variant={variant} force="hover" />
          <ColorRow title={`${variant} + press`} variant={variant} force="active" />
        </>
      ))}
      <ColorRow title="focus" variant="soft" force="focus" />
      <Row title="disabled">
        {galleryColors.map((color) => (
          <Cell>
            <Avatar as="button" text="al" color={color} {...disabled} />
          </Cell>
        ))}
      </Row>
      <Row title="aria-disabled">
        <Avatar as="button" text="al" color="primary" aria-disabled="true" />
      </Row>
      <Header titles={['hover', 'press', 'focus']} />
      <Row title="image">
        {['hover', 'active', 'focus'].map((force) => (
          <Cell>
            <Avatar as="button" image={WIDE_IMAGE} color="primary" data-force={force} />
          </Cell>
        ))}
      </Row>
      <Row title="focus in a group">
        <AvatarGroup color="primary">
          <Avatar as="button" text="al" />
          <Avatar as="button" text="gh" data-force="focus" />
          <Avatar as="button" text="kj" />
        </AvatarGroup>
      </Row>
    </Section>
  </Gallery>
)

describe('Avatar visual', () => {
  itLooksLikeItsReference('avatar', AvatarGallery, {
    height: 2200,
    forced: {
      selector: '[data-force="hover"] [data-ui="avatar-fallback"]',
      property: 'backgroundColor',
    },
  })
})
