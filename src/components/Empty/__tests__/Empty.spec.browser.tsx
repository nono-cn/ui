import { describe } from 'vitest'
import { Avatar, Button, Empty, emptySizes, emptyVariantNames } from '@nono/ui'
import { attrsTests, uiTests } from '@test/shared/ui'
import { Part } from '@test/showcase/Part'
import { showcase } from '@test/showcase/showcase'

const label = 'No projects yet'
const description = 'Create a project to start tracking your work.'

const box = { width: '20rem' }

const actions = () => <Button label="New project" size="sm" />
const customMedia = () => <strong>A</strong>
const customLabel = () => <em>Custom label</em>
const customDescription = () => <em>Custom description</em>

const fallbacks: [string, Record<string, unknown>][] = [
  ['default', {}],
  ["variant 'ghost'", { variant: 'ghost' }],
  ["size 'xxl'", { size: 'xxl' }],
]

const view = (props: Record<string, unknown>) => (
  <Empty icon="heart" label={label} description={description} {...props}>
    {{ default: actions }}
  </Empty>
)

describe('Empty', () => {
  showcase({
    stories: {
      Variants: () =>
        emptyVariantNames.map((variant) => (
          <Part name={variant} caption>
            <Empty
              icon="heart"
              label={label}
              description={description}
              variant={variant}
              style={box}
            >
              {{ default: actions }}
            </Empty>
          </Part>
        )),
      Sizes: () =>
        emptySizes.map((size) => (
          <Part name={size} caption>
            <Empty icon="heart" label={label} description={description} size={size} style={box} />
          </Part>
        )),
      Content: () => [
        <Part name="none" caption>
          <Empty style={box} />
        </Part>,
        <Part name="icon" caption>
          <Empty icon="heart" style={box} />
        </Part>,
        <Part name="label" caption>
          <Empty label={label} style={box} />
        </Part>,
        <Part name="description" caption>
          <Empty description={description} style={box} />
        </Part>,
        <Part name="default slot" caption>
          <Empty style={box}>{{ default: actions }}</Empty>
        </Part>,
      ],
      Slots: () => [
        <Part name="#media" caption>
          <Empty style={box}>{{ media: customMedia }}</Empty>
        </Part>,
        <Part name="#media Avatar" caption>
          <Empty style={box}>{{ media: () => <Avatar text="AL" /> }}</Empty>
        </Part>,
        <Part name="#media + icon" caption>
          <Empty icon="heart" style={box}>
            {{ media: customMedia }}
          </Empty>
        </Part>,
        <Part name="#label" caption>
          <Empty style={box}>{{ label: customLabel }}</Empty>
        </Part>,
        <Part name="#label + label" caption>
          <Empty label={label} style={box}>
            {{ label: customLabel }}
          </Empty>
        </Part>,
        <Part name="#description" caption>
          <Empty style={box}>{{ description: customDescription }}</Empty>
        </Part>,
        <Part name="#description + description" caption>
          <Empty description={description} style={box}>
            {{ description: customDescription }}
          </Empty>
        </Part>,
      ],
      Fallbacks: () =>
        fallbacks.map(([name, props]) => (
          <Part name={name} caption>
            <Empty icon="heart" label={label} description={description} style={box} {...props} />
          </Part>
        )),
      'Long text': () => (
        <Part name="long text">
          <Empty
            icon="heart"
            label="An empty state label long enough to wrap onto a second line"
            description="A description that is also much longer than usual, so it wraps under the label several times."
            style={box}
          >
            {{ default: actions }}
          </Empty>
        </Part>
      ),
      RTL: () => (
        <Part name="rtl">
          <div dir="rtl">
            <Empty icon="heart" label="لا توجد مشاريع" description="أنشئ مشروعاً للبدء." style={box}>
              {{ default: () => <Button label="مشروع جديد" size="sm" /> }}
            </Empty>
          </div>
        </Part>
      ),
    },
  })

  describe('props', () => {
    describe('ui', () => {
      uiTests({
        name: 'empty',
        nodes: ['root', 'header', 'media', 'icon', 'label', 'description', 'content'],
        render: view,
      })
    })
  })

  describe('attrs', () => {
    attrsTests({ name: 'empty', render: view })
  })
})
