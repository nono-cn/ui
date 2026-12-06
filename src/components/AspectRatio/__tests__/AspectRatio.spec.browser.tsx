import { describe } from 'vitest'
import { AspectRatio } from '@nono/ui'
import { attrsTests, uiTests } from '@test/shared/ui'
import { Part } from '@test/showcase/Part'
import { showcase } from '@test/showcase/showcase'

const IMAGE_URL = `data:image/svg+xml,${encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" width="160" height="90"><rect width="160" height="90" fill="#6366f1"/><circle cx="120" cy="28" r="12" fill="#fde68a"/><path d="M0 90 50 40 90 75 120 55 160 90z" fill="#312e81"/></svg>',
)}`

const ratios: [string, number][] = [
  ['16 / 9', 16 / 9],
  ['4 / 3', 4 / 3],
  ['1', 1],
  ['3 / 4', 3 / 4],
  ['9 / 16', 9 / 16],
]

const fallbacks: [string, Record<string, unknown>][] = [
  ['default', {}],
  ['0', { ratio: 0 }],
  ['-1', { ratio: -1 }],
  ['NaN', { ratio: Number.NaN }],
  ['Infinity', { ratio: Number.POSITIVE_INFINITY }],
]

const box = { width: '8rem' }

const fill = () => (
  <span
    style={{
      display: 'block',
      width: '100%',
      height: '100%',
      background: 'light-dark(var(--neutral-300), var(--neutral-700))',
    }}
  />
)

const view = (props: Record<string, unknown>) => <AspectRatio {...props}>{fill()}</AspectRatio>

describe('AspectRatio', () => {
  showcase({
    stories: {
      Ratios: () =>
        ratios.map(([name, ratio]) => (
          <Part name={name} caption>
            <AspectRatio ratio={ratio} style={box}>
              {fill()}
            </AspectRatio>
          </Part>
        )),
      Content: () => [
        <Part name="image" caption>
          <AspectRatio ratio={16 / 9} style={box}>
            <img
              src={IMAGE_URL}
              alt=""
              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            />
          </AspectRatio>
        </Part>,
        <Part name="taller content" caption>
          <AspectRatio ratio={16 / 9} style={{ ...box, outline: '1px dashed currentColor' }}>
            <span style={{ display: 'block', width: '100%', height: '8rem', opacity: 0.5 }}>
              {fill()}
            </span>
          </AspectRatio>
        </Part>,
      ],
      Fallbacks: () =>
        fallbacks.map(([name, props]) => (
          <Part name={name} caption>
            <AspectRatio style={box} {...props}>
              {fill()}
            </AspectRatio>
          </Part>
        )),
    },
  })

  describe('props', () => {
    describe('ui', () => {
      uiTests({ name: 'aspect-ratio', nodes: ['root'], render: view })
    })
  })

  describe('attrs', () => {
    attrsTests({ name: 'aspect-ratio', render: view })
  })
})
