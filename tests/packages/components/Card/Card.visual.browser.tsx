import { describe } from 'vitest'
import type { FunctionalComponent } from 'vue'
import { Button, Card } from '@nono/ui'
import { Gallery, itLooksLikeItsReference, Row } from '@test/shared/gallery'

const label = 'Team plan'
const description = 'Billed monthly, cancel at any time.'

const link = { as: 'a', href: '#team-plan' }

const picture = `data:image/svg+xml,${encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" width="80" height="80"><rect width="80" height="80" fill="teal"/><circle cx="40" cy="40" r="30" fill="gold"/></svg>',
)}`

const Box: FunctionalComponent = (_, { slots }) => <div class="w-48">{slots.default?.()}</div>

const body = () => 'Up to ten people.'
const media = () => <img src={picture} alt="" class="h-20" />
const footer = () => [<Button label="Buy" size="sm" />, 'or try it']

const CardGallery = () => (
  <Gallery>
    <Row title="header">
      <Box>
        <Card label={label} />
      </Box>
      <Box>
        <Card description={description} />
      </Box>
      <Box>
        <Card label={label} description={description} />
      </Box>
      <Box>
        <div style={{ '--font-heading': 'serif', '--heading-transform': 'uppercase' }}>
          <Card label="Heading font" description={description} />
        </div>
      </Box>
    </Row>
    <Row title="body and footer">
      <Box>
        <Card>{{ default: body }}</Card>
      </Box>
      <Box>
        <Card label={label}>{{ default: body }}</Card>
      </Box>
      <Box>
        <Card label={label}>{{ footer }}</Card>
      </Box>
      <Box>
        <Card label={label}>{{ default: body, footer }}</Card>
      </Box>
    </Row>
    <Row title="media">
      <Box>
        <Card label={label}>{{ media }}</Card>
      </Box>
      <Box>
        <Card label={label} description={description}>
          {{ media, default: body, footer }}
        </Card>
      </Box>
    </Row>
    <Row title="pressable">
      <Box>
        <Card as="button" label="Button" />
      </Box>
      <Box>
        <Card {...link} label="Link" />
      </Box>
      <Box>
        <Card {...link} label="Hover" data-force="hover" />
      </Box>
      <Box>
        <Card {...link} label="Keyboard focus" data-force="focus" />
      </Box>
    </Row>
  </Gallery>
)

describe('Card visual', () => {
  itLooksLikeItsReference('card', CardGallery, {
    forced: { selector: '[data-force="hover"]', property: 'backgroundColor' },
  })
})
