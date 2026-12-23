import { describe } from 'vitest'
import {
  Bubble,
  bubbleAligns,
  bubbleReactionsAligns,
  bubbleReactionsSides,
  bubbleVariantNames,
  Button,
} from '@nono/ui'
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

const longText =
  'I went through the report and left a few comments. The numbers of the second table do not match the summary, so please check them before you send it to the rest of the team.'
const longWord = 'Donaudampfschifffahrtsgesellschaft'.repeat(4)

const states: Record<string, Record<string, unknown>> = {
  default: {},
  hover: { 'data-force': 'hover' },
  active: { 'data-force': 'active' },
  focus: { 'data-force': 'focus' },
  disabled: { disabled: true },
  'aria-disabled': { 'aria-disabled': 'true' },
}

const BubbleGallery = () => (
  <Gallery>
    <Section title="Base">
      <div class="flex w-[968px] flex-col gap-4">
        <Bubble>Can you send me the report before Friday?</Bubble>
        <Bubble text={longText} />
        <Bubble text={longWord} />
      </div>
    </Section>
    <Section title="Variant × color">
      <ColorHeader />
      {bubbleVariantNames.map((variant) => (
        <Row title={variant}>
          {galleryColors.map((color) => (
            <Cell>
              <Bubble text="Hello" variant={variant} color={color} />
            </Cell>
          ))}
        </Row>
      ))}
    </Section>
    <Section title="Align">
      {bubbleAligns.map((align) => (
        <Bubble text={align} align={align} />
      ))}
    </Section>
    <Section title="Reactions">
      {bubbleReactionsSides.flatMap((side) =>
        bubbleReactionsAligns.map((align) => (
          <Row title={`${side} ${align}`}>
            <Bubble
              text="Can you send me the report before Friday?"
              reactionsSide={side}
              reactionsAlign={align}
            >
              {{ reactions: () => [<span>👍</span>, <span>🔥</span>] }}
            </Bubble>
          </Row>
        )),
      )}
      <Row title="button">
        <Bubble text="Can you send me the report before Friday?">
          {{
            reactions: () => (
              <Button label="Retry" size="xs" variant="plain" class="rounded-full" />
            ),
          }}
        </Bubble>
      </Row>
    </Section>
    <Section title="As (button)">
      <Header titles={Object.keys(states)} />
      {bubbleVariantNames.map((variant) => (
        <Row title={variant}>
          {Object.values(states).map((props) => (
            <Cell>
              <Bubble as="button" text="Hello" variant={variant} {...props} />
            </Cell>
          ))}
        </Row>
      ))}
    </Section>
  </Gallery>
)

describe('Bubble visual', () => {
  itLooksLikeItsReference('bubble', BubbleGallery, {
    height: 1700,
    forced: { selector: '[data-force="hover"]', property: 'backgroundColor' },
  })
})
