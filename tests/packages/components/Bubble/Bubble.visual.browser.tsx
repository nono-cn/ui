import { describe } from 'vitest'
import type { FunctionalComponent } from 'vue'
import {
  Bubble,
  bubbleAligns,
  bubbleReactionsAligns,
  bubbleReactionsSides,
  bubbleVariantNames,
  Button,
  Icon,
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
  SlotBox,
} from '@test/shared/gallery'

const longText = 'I left a few comments in the report. Please check them before Friday.'
const longWord = 'Donaudampfschifffahrtsgesellschaft'

const likes = () => [<Icon name="heart" size="xs" />, <span>2</span>]

const Thread: FunctionalComponent = (_, { slots }) => (
  <div class="w-72 border border-dashed p-2">{slots.default?.()}</div>
)

const ColorRow: FunctionalComponent<{ title: string; bubble?: Record<string, unknown> }> = ({
  title,
  bubble,
}) => (
  <Row title={title}>
    {galleryColors.map((color) => (
      <Cell>
        <Bubble text="Hello" color={color} {...bubble} />
      </Cell>
    ))}
  </Row>
)
ColorRow.props = ['title', 'bubble']

const VariantRow: FunctionalComponent<{ title: string; bubble?: Record<string, unknown> }> = ({
  title,
  bubble,
}) => (
  <Row title={title}>
    {bubbleVariantNames.map((variant) => (
      <Cell>
        <Bubble text="Hello" variant={variant} {...bubble} />
      </Cell>
    ))}
  </Row>
)
VariantRow.props = ['title', 'bubble']

const BubbleGallery = () => (
  <Gallery>
    <div class="grid grid-cols-2 items-start gap-x-12 gap-y-4">
      <Section title="Base">
        <Row title="text">
          <Thread>
            <Bubble text="Hello" />
          </Thread>
        </Row>
        <Row title="long text">
          <Thread>
            <Bubble text={longText} />
          </Thread>
        </Row>
        <Row title="long word">
          <Thread>
            <Bubble text={longWord} />
          </Thread>
        </Row>
      </Section>
      <Section title="Align">
        {bubbleAligns.map((align) => (
          <Row title={align}>
            <Thread>
              <Bubble text="Hello" align={align} />
            </Thread>
          </Row>
        ))}
        <Row title="in a centered column">
          <Thread>
            <div class="flex flex-col items-center gap-2">
              {bubbleAligns.map((align) => (
                <Bubble text="Hello" align={align} />
              ))}
            </div>
          </Thread>
        </Row>
      </Section>
      {bubbleVariantNames.map((variant) => (
        <Section title={`Variant ${variant}`}>
          <ColorHeader />
          <ColorRow title="default" bubble={{ variant }} />
          <ColorRow title="hover" bubble={{ variant, as: 'button', 'data-force': 'hover' }} />
          <ColorRow title="press" bubble={{ variant, as: 'button', 'data-force': 'active' }} />
          <ColorRow title="focus" bubble={{ variant, as: 'button', 'data-force': 'focus' }} />
          <ColorRow title="disabled" bubble={{ variant, as: 'button', disabled: true }} />
        </Section>
      ))}
      <Section title="Not pressable">
        <Header titles={bubbleVariantNames} />
        <VariantRow title="p hover" bubble={{ as: 'p', 'data-force': 'hover' }} />
        <VariantRow title="a without href hover" bubble={{ as: 'a', 'data-force': 'hover' }} />
        <VariantRow
          title="disabled hover"
          bubble={{ as: 'button', disabled: true, 'data-force': 'hover' }}
        />
        <VariantRow
          title="aria-disabled hover"
          bubble={{ as: 'button', 'aria-disabled': 'true', 'data-force': 'hover' }}
        />
        <VariantRow
          title="a aria-disabled hover"
          bubble={{ as: 'a', href: '#report', 'aria-disabled': 'true', 'data-force': 'hover' }}
        />
      </Section>
      <Section title="Reactions">
        <Header wide titles={bubbleReactionsAligns} />
        {bubbleReactionsSides.map((side) => (
          <Row title={side}>
            {bubbleReactionsAligns.map((align) => (
              <Cell wide>
                <div class="border border-dashed p-2">
                  <Bubble
                    text="Thank you"
                    variant="solid"
                    reactionsSide={side}
                    reactionsAlign={align}
                  >
                    {{ reactions: likes }}
                  </Bubble>
                </div>
              </Cell>
            ))}
          </Row>
        ))}
        {bubbleReactionsSides.map((side) => (
          <Row title={`plain ${side}`}>
            <Thread>
              <Bubble text={longText} variant="plain" reactionsSide={side} reactionsAlign="start">
                {{ reactions: likes }}
              </Bubble>
            </Thread>
          </Row>
        ))}
        <Row title="on one line">
          <Thread>
            <Bubble text="Hello" variant="solid" reactionsAlign="start">
              {{ reactions: () => 'Seen by Ada and Grace' }}
            </Bubble>
          </Thread>
        </Row>
        <Row title="over the next bubble">
          <Thread>
            <Bubble text="See you at noon" variant="solid">
              {{ reactions: likes }}
            </Bubble>
            <Bubble text="See you at noon" variant="solid" />
          </Thread>
        </Row>
      </Section>
      <div class="flex flex-col gap-4">
        <Section title="Reactions size">
          <Row title="button">
            <Thread>
              <Bubble text="See you at noon" variant="solid">
                {{
                  reactions: () => (
                    <Button label="Retry" size="xs" variant="plain" class="rounded-full" />
                  ),
                }}
              </Bubble>
            </Thread>
          </Row>
          <Row title="button over the next bubble">
            <Thread>
              <Bubble text="See you at noon" variant="solid">
                {{
                  reactions: () => (
                    <Button label="Retry" size="xs" variant="plain" class="rounded-full" />
                  ),
                }}
              </Bubble>
              <Bubble text="See you at noon" variant="solid" />
            </Thread>
          </Row>
          {bubbleAligns.map((align) => (
            <Row title={`wider than the content, align ${align}`}>
              <Thread>
                <Bubble text="Ok" variant="solid" align={align}>
                  {{ reactions: () => [likes(), likes(), likes()] }}
                </Bubble>
              </Thread>
            </Row>
          ))}
        </Section>
        <Section title="Content as">
          <Row title="a with href hover">
            <Bubble as="a" text="Hello" {...{ href: '#report', 'data-force': 'hover' }} />
          </Row>
          <Row title="button with a long text">
            <Thread>
              <Bubble as="button" text={longText} />
            </Thread>
          </Row>
        </Section>
        <Section title="Slots">
          <Row title="default">
            <Bubble variant="outline">{{ default: () => <SlotBox /> }}</Bubble>
          </Row>
          <Row title="reactions">
            <Bubble text="See you at noon" variant="outline">
              {{ reactions: () => <SlotBox small /> }}
            </Bubble>
          </Row>
        </Section>
      </div>
    </div>
  </Gallery>
)

describe('Bubble visual', () => {
  itLooksLikeItsReference('bubble', BubbleGallery, {
    width: 1900,
    height: 2400,
    forced: { selector: '[data-force="hover"]', property: 'backgroundColor' },
  })
})
