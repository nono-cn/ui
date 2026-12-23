import { describe } from 'vitest'
import type { FunctionalComponent } from 'vue'
import { Avatar, AvatarGroup, avatarSizes, avatarVariantNames, type AvatarVariant } from '@nono/ui'
import {
  Cell,
  ColorHeader,
  Gallery,
  galleryColors,
  itLooksLikeItsReference,
  Row,
} from '@test/shared/gallery'

const WIDE_IMAGE = `data:image/svg+xml,${encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" width="200" height="100"><rect width="200" height="100" fill="#0d9488"/><rect width="60" height="100" fill="#e11d48"/><circle cx="100" cy="50" r="25" fill="#fef3c7"/></svg>',
)}`

const disabled = { disabled: true }

const Section: FunctionalComponent<{ title: string }> = ({ title }, { slots }) => (
  <div class="flex flex-col gap-4">
    <span class="border-b pb-1 text-sm font-medium">{title}</span>
    {slots.default?.()}
  </div>
)
Section.props = ['title']

const Header: FunctionalComponent<{ titles: readonly string[] }> = ({ titles }) => (
  <Row>
    {titles.map((title) => (
      <Cell>
        <span class="text-xs text-muted-foreground">{title}</span>
      </Cell>
    ))}
  </Row>
)
Header.props = ['titles']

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
    <Section title="Color">
      <ColorHeader />
      {avatarVariantNames.map((variant) => (
        <>
          <ColorRow title={variant} variant={variant} />
          <ColorRow title="as + hover" variant={variant} force="hover" />
          <ColorRow title="as + press" variant={variant} force="active" />
        </>
      ))}
      <ColorRow title="as + focus" variant="soft" force="focus" />
      <Row title="as + disabled">
        {galleryColors.map((color) => (
          <Cell>
            <Avatar as="button" text="al" color={color} {...disabled} />
          </Cell>
        ))}
      </Row>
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
    <Section title="Other">
      <Header titles={['hover', 'press', 'focus']} />
      <Row title="as + image">
        {['hover', 'active', 'focus'].map((force) => (
          <Cell>
            <Avatar as="button" image={WIDE_IMAGE} color="primary" data-force={force} />
          </Cell>
        ))}
      </Row>
      <Row title="aria-disabled">
        <Avatar as="button" text="al" color="primary" aria-disabled="true" />
      </Row>
      <Row title="as + group focus">
        <AvatarGroup color="primary">
          <Avatar as="button" text="al" />
          <Avatar as="button" text="gh" data-force="focus" />
          <Avatar as="button" text="kj" />
        </AvatarGroup>
      </Row>
      <Row title="does not shrink">
        <div class="flex w-48 items-center gap-3 border border-dashed p-2">
          <Avatar text="al" />
          <span class="min-w-0 truncate text-sm">Ada Lovelace, team lead of the design system</span>
        </div>
      </Row>
    </Section>
  </Gallery>
)

describe('Avatar visual', () => {
  itLooksLikeItsReference('avatar', AvatarGallery, {
    height: 1600,
    forced: {
      selector: '[data-force="hover"] [data-ui="avatar-fallback"]',
      property: 'backgroundColor',
    },
  })
})
