import { describe, expect, it } from 'vitest'
import { render } from 'vitest-browser-vue'
import { Button, Card } from '@nono/ui'
import { attrsTests, uiTests } from '@test/shared/ui'
import { Part } from '@test/showcase/Part'
import { showcase } from '@test/showcase/showcase'

const ROOT = '[data-ui="card-root"]'

const label = 'Team plan'
const description = 'Billed monthly, cancel at any time.'
const body = 'Up to 10 members, shared projects and priority support.'

const box = { width: '20rem' }

const actions = () => <Button label="Edit" size="sm" variant="outline" color="neutral" />
const footer = () => <Button label="Upgrade" size="sm" />
const customHeader = () => (
  <div style={{ padding: '0.5rem', border: '1px dashed currentColor' }}>Custom header</div>
)
const customLabel = () => <em>Custom label</em>
const customDescription = () => <em>Custom description</em>

const view = (props: Record<string, unknown>) => (
  <Card label={label} description={description} {...props}>
    {{ default: () => body, actions, footer }}
  </Card>
)

async function renderCard(props: Record<string, unknown> = {}) {
  const screen = await render(() => view(props))

  return { root: () => screen.container.querySelector(ROOT) }
}

describe('Card', () => {
  showcase({
    stories: {
      Content: () => [
        <Part name="label" caption>
          <Card label={label} style={box}>
            {body}
          </Card>
        </Part>,
        <Part name="description" caption>
          <Card description={description} style={box}>
            {body}
          </Card>
        </Part>,
        <Part name="label + description" caption>
          <Card label={label} description={description} style={box}>
            {body}
          </Card>
        </Part>,
      ],
      Slots: () => [
        <Part name="default" caption>
          <Card style={box}>{body}</Card>
        </Part>,
        <Part name="without default" caption>
          <Card label={label} style={box} />
        </Part>,
        <Part name="#header + label, description" caption>
          <Card label={label} description={description} style={box}>
            {{ default: () => body, header: customHeader }}
          </Card>
        </Part>,
        <Part name="#header + #label, #description" caption>
          <Card style={box}>
            {{
              default: () => body,
              header: customHeader,
              label: customLabel,
              description: customDescription,
            }}
          </Card>
        </Part>,
        <Part name="#header + #actions" caption>
          <Card style={box}>{{ default: () => body, header: customHeader, actions }}</Card>
        </Part>,
        <Part name="#label" caption>
          <Card style={box}>{{ default: () => body, label: customLabel }}</Card>
        </Part>,
        <Part name="#label + label" caption>
          <Card label={label} style={box}>
            {{ default: () => body, label: customLabel }}
          </Card>
        </Part>,
        <Part name="#description" caption>
          <Card style={box}>{{ default: () => body, description: customDescription }}</Card>
        </Part>,
        <Part name="#description + description" caption>
          <Card description={description} style={box}>
            {{ default: () => body, description: customDescription }}
          </Card>
        </Part>,
        <Part name="#label + #description" caption>
          <Card style={box}>
            {{ default: () => body, label: customLabel, description: customDescription }}
          </Card>
        </Part>,
        <Part name="#actions + label" caption>
          <Card label={label} style={box}>
            {{ default: () => body, actions }}
          </Card>
        </Part>,
        <Part name="#actions + #label, #description" caption>
          <Card style={box}>
            {{
              default: () => body,
              label: customLabel,
              description: customDescription,
              actions,
            }}
          </Card>
        </Part>,
        <Part name="#actions alone" caption>
          <Card style={box}>{{ default: () => body, actions }}</Card>
        </Part>,
        <Part name="#footer" caption>
          <Card style={box}>{{ default: () => body, footer }}</Card>
        </Part>,
      ],
      'Long text': () => (
        <Part name="long text">
          <Card
            label="A card label long enough to wrap onto a second line"
            description="A description that is also much longer than usual, so it wraps under the label."
            style={box}
          >
            {{ default: () => body, actions, footer }}
          </Card>
        </Part>
      ),
      RTL: () => (
        <Part name="rtl">
          <div dir="rtl">
            <Card label="خطة الفريق" description="تُدفع شهرياً." style={box}>
              {{ default: () => 'محتوى البطاقة', actions, footer }}
            </Card>
          </div>
        </Part>
      ),
    },
  })

  describe('props', () => {
    describe('ui', () => {
      uiTests({
        name: 'card',
        nodes: ['root', 'header', 'label', 'description', 'actions', 'body', 'footer'],
        render: view,
      })
    })

    describe('as', () => {
      it('renders the root as a div by default', async () => {
        const { root } = await renderCard()

        expect(root()?.tagName).toBe('DIV')
      })

      it('renders the root as the given element', async () => {
        const { root } = await renderCard({ as: 'article' })

        expect(root()?.tagName).toBe('ARTICLE')
      })
    })
  })

  describe('attrs', () => {
    attrsTests({ name: 'card', render: view })
  })
})
