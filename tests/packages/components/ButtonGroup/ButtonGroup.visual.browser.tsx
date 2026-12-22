import { describe } from 'vitest'
import { Button, ButtonGroup, buttonGroupOrientations, buttonGroupSizes } from '@nono/ui'
import { Gallery, itLooksLikeItsReference, Row } from '@test/shared/gallery'

const ButtonGroupGallery = () => (
  <Gallery>
    <Row title="size">
      {buttonGroupSizes.map((size) => (
        <ButtonGroup size={size}>
          <Button label={size} variant="outline" />
          <Button label={size} variant="outline" />
        </ButtonGroup>
      ))}
    </Row>
    {buttonGroupOrientations.map((orientation) => (
      <Row title={orientation}>
        <ButtonGroup orientation={orientation}>
          <Button label="Copy" variant="outline" />
          <Button label="Cut" variant="outline" />
          <Button label="Paste" variant="outline" />
        </ButtonGroup>
        <ButtonGroup orientation={orientation}>
          <Button label="Copy" />
          <Button label="Cut" />
          <Button label="Paste" />
        </ButtonGroup>
      </Row>
    ))}
    <Row title="keyboard focus">
      {buttonGroupOrientations.map((orientation) => (
        <ButtonGroup orientation={orientation}>
          <Button label="Copy" color="warning" />
          <Button label="Cut" color="warning" data-force="focus" />
          <Button label="Paste" color="warning" />
        </ButtonGroup>
      ))}
    </Row>
  </Gallery>
)

describe('ButtonGroup visual', () => {
  itLooksLikeItsReference('button-group', ButtonGroupGallery, {
    forced: { selector: '[data-force="focus"]', property: 'boxShadow' },
  })
})
