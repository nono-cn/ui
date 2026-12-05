import { describe } from 'vitest'
import { Badge, badgeSizes, badgeVariantNames, themeColors } from '@nono/ui'
import { attrsTests, uiTests } from '@test/shared/ui'
import { Part } from '@test/showcase/Part'
import { showcase } from '@test/showcase/showcase'

const colors = [...themeColors, '#db2777']
const fallbacks: [string, Record<string, unknown>][] = [
  ['default', {}],
  ["variant 'ghost'", { variant: 'ghost' }],
  ["size 'xxl'", { size: 'xxl' }],
  ["color ''", { color: '' }],
]

const dot = () => (
  <span
    style={{
      display: 'block',
      width: '100%',
      height: '100%',
      borderRadius: '9999px',
      background: 'currentColor',
    }}
  />
)

const view = (props: Record<string, unknown>) => (
  <Badge label="Badge" icon="heart" trailingIcon="x" {...props} />
)

describe('Badge', () => {
  showcase({
    stories: {
      ...Object.fromEntries(
        badgeVariantNames.map((variant) => [
          `Variant ${variant}`,
          () =>
            colors.map((color) => (
              <Part name={color} caption>
                <Badge label="Badge" variant={variant} color={color} />
              </Part>
            )),
        ]),
      ),
      Sizes: () =>
        badgeSizes.map((size) => (
          <Part name={size} caption>
            <Badge label="Badge" icon="heart" trailingIcon="x" size={size} />
          </Part>
        )),
      Content: () => [
        <Part name="label" caption>
          <Badge label="Badge" />
        </Part>,
        <Part name="icon" caption>
          <Badge icon="heart" />
        </Part>,
        <Part name="trailingIcon" caption>
          <Badge trailingIcon="x" />
        </Part>,
        <Part name="icon + label" caption>
          <Badge label="Badge" icon="heart" />
        </Part>,
        <Part name="label + trailingIcon" caption>
          <Badge label="Badge" trailingIcon="x" />
        </Part>,
        <Part name="all" caption>
          <Badge label="Badge" icon="heart" trailingIcon="x" />
        </Part>,
      ],
      Slots: () => [
        <Part name="#leading" caption>
          <Badge label="Badge">{{ leading: dot }}</Badge>
        </Part>,
        <Part name="#trailing" caption>
          <Badge label="Badge">{{ trailing: dot }}</Badge>
        </Part>,
        <Part name="default" caption>
          <Badge>
            <strong>Slot</strong>
          </Badge>
        </Part>,
        <Part name="#leading + icon" caption>
          <Badge label="Badge" icon="heart">
            {{ leading: dot }}
          </Badge>
        </Part>,
        <Part name="#trailing + trailingIcon" caption>
          <Badge label="Badge" trailingIcon="x">
            {{ trailing: dot }}
          </Badge>
        </Part>,
        <Part name="default + label" caption>
          <Badge label="Badge">
            <strong>Slot</strong>
          </Badge>
        </Part>,
      ],
      'Long text': () => (
        <Part name="long text">
          <Badge
            label="A badge with a much longer label than usual"
            icon="heart"
            trailingIcon="x"
          />
        </Part>
      ),
      RTL: () => (
        <Part name="rtl">
          <div dir="rtl">
            <Badge label="شارة" icon="heart" trailingIcon="x" />
          </div>
        </Part>
      ),
      Fallbacks: () =>
        fallbacks.map(([name, props]) => (
          <Part name={name} caption>
            <Badge label="Badge" {...props} />
          </Part>
        )),
    },
  })

  describe('props', () => {
    describe('ui', () => {
      uiTests({
        name: 'badge',
        nodes: ['root', 'leading', 'leadingIcon', 'label', 'trailing', 'trailingIcon'],
        render: view,
      })
    })
  })

  describe('attrs', () => {
    attrsTests({ name: 'badge', render: view })
  })
})
