import { beforeEach, describe, expect, it } from 'vitest'
import { render } from 'vitest-browser-vue'
import {
  Icon,
  iconAttrsExclude,
  IconTile,
  themeColors,
  type IconName,
  type IconTileProps,
  type IconTileSize,
} from '@nono/ui'
import { customTokens, expectFill, expectTokens } from '@test/shared/colors'
import { one } from '@test/shared/dom'
import { received } from '@test/shared/received'
import {
  alpha,
  expectCenteredRow,
  expectStyle,
  radius,
  spacing,
  topmostAt,
} from '@test/shared/styles'
import { attrsTests, uiTests } from '@test/shared/ui'

const ROOT = '[data-ui="icon-tile-root"]'
const INNER = `${ROOT}::after`
const ICON = '[data-ui="icon-tile-icon"]'

const iconSize = { width: 'var(--icon-tile-icon-size)', height: 'var(--icon-tile-icon-size)' }

const viewIconTile = (props: Record<string, unknown> = {}) => <IconTile icon="heart" {...props} />

type Line = [fact: string, side: string]

const sizes: { size: IconTileSize; tile: Line; icon: Line; gap: Line }[] = [
  {
    size: 'xs',
    tile: ['the tile is the smallest', spacing(6)],
    icon: ['its icon is the smallest', spacing(3.5)],
    gap: ['the gap around the inner tile is the tightest', spacing(0.5)],
  },
  {
    size: 'sm',
    tile: ['the tile is small', spacing(8)],
    icon: ['its icon is small', spacing(4)],
    gap: ['the gap around the inner tile is the tightest', spacing(0.5)],
  },
  {
    size: 'md',
    tile: ['the tile is medium', spacing(10)],
    icon: ['its icon is medium', spacing(4.5)],
    gap: ['the gap around the inner tile is medium', spacing(0.75)],
  },
  {
    size: 'lg',
    tile: ['the tile is large', spacing(12)],
    icon: ['its icon is large', spacing(5.5)],
    gap: ['the gap around the inner tile is medium', spacing(0.75)],
  },
  {
    size: 'xl',
    tile: ['the tile is the largest', spacing(14)],
    icon: ['its icon is the largest', spacing(7)],
    gap: ['the gap around the inner tile is the widest', spacing(1)],
  },
]

const expectSameLook = async (props: Record<string, unknown>, expected: IconTileProps) => {
  const actual = (await render(viewIconTile(props))).container
  const reference = (await render(viewIconTile({ ...expected }))).container
  expect(actual.innerHTML).toBe(reference.innerHTML)
}

describe('IconTile', () => {
  describe('Ui', () => {
    uiTests({
      name: 'icon-tile',
      nodes: ['root', 'icon'],
      render: viewIconTile,
      kept: { icon: iconAttrsExclude },
    })
  })

  describe('Attrs', () => {
    attrsTests({ name: 'icon-tile', render: viewIconTile })
  })

  describe('Base', () => {
    describe('every icon tile', () => {
      beforeEach(async () => {
        const half = 'width: 50%; height: 50%'
        await render(() => <IconTile>{{ default: () => <b style={half} /> }}</IconTile>)
      })

      it('it is a span', () => {
        expect(one(ROOT)!.tagName).toBe('SPAN')
      })

      it('it sits in a line of text', () => {
        expect(one(ROOT)).toHaveStyle({ display: 'inline-flex' })
      })

      it('it is centered in its line', () => {
        expect(one(ROOT)).toHaveStyle({ verticalAlign: 'middle' })
      })

      it('it does not shrink', () => {
        expect(one(ROOT)).toHaveStyle({ flexShrink: '0' })
      })

      it('it centers its content', () => {
        expectCenteredRow(ROOT, [`${ROOT} > b`])
      })

      it('it has a border and rounded corners', () => {
        expect(one(ROOT)).toHaveStyle({ borderStyle: 'solid', borderWidth: '1px' })
        expectStyle(ROOT, { borderRadius: radius('md') })
      })

      it('its content cannot be selected', () => {
        expect(one(ROOT)).toHaveStyle({ userSelect: 'none' })
      })
    })
  })

  describe('Prop icon', () => {
    describe('with icon', () => {
      beforeEach(async () => {
        await render(IconTile, { props: { icon: 'heart' } })
      })

      it('the heart icon shows in the tile', () => {
        expect(one(ROOT)).toContainElement(one(ICON) as HTMLElement)
        expect(received(ICON, Icon)).toMatchObject({ props: { name: 'heart' } })
      })

      it("it is as big as the tile's icon size", () => {
        expectStyle(ICON, iconSize)
      })
    })

    describe('with icon empty', () => {
      it.each(['', undefined])('there is no icon with %j', async (icon) => {
        await render(IconTile, { props: { icon: icon as IconName | undefined } })
        expect(one(ROOT)).not.toBeNull()
        expect(one(ICON)).toBeNull()
      })
    })
  })

  describe('Prop variant', () => {
    describe('with variant solid', () => {
      beforeEach(async () => {
        await render(viewIconTile({ variant: 'solid' }))
      })

      it('it has no visible border', () => {
        expect(one(ROOT)).toHaveStyle({ borderColor: 'rgba(0, 0, 0, 0)' })
      })

      it('it is filled with the color', () => {
        expectStyle(ROOT, { backgroundColor: 'var(--icon-tile-color)' })
      })

      it("its content is in the color's foreground", () => {
        expectStyle(ICON, { color: 'var(--icon-tile-color-foreground)' })
      })
    })

    describe('with variant outline', () => {
      beforeEach(async () => {
        await render(viewIconTile({ variant: 'outline' }))
      })

      it('it has a border in the text tone at 40%', () => {
        expectStyle(ROOT, { borderColor: alpha('--icon-tile-color-text', 40) })
      })

      it('it has no background', () => {
        expect(one(ROOT)).toHaveStyle({ backgroundColor: 'rgba(0, 0, 0, 0)' })
      })

      it('its content is in the text tone', () => {
        expectStyle(ICON, { color: 'var(--icon-tile-color-text)' })
      })
    })

    describe('with variant soft', () => {
      beforeEach(async () => {
        await render(viewIconTile({ variant: 'soft' }))
      })

      it('it has no visible border', () => {
        expect(one(ROOT)).toHaveStyle({ borderColor: 'rgba(0, 0, 0, 0)' })
      })

      it('its background is the color at 10%', () => {
        expectStyle(ROOT, { backgroundColor: alpha('--icon-tile-color', 10) })
      })

      it('its content is in the text tone', () => {
        expectStyle(ICON, { color: 'var(--icon-tile-color-text)' })
      })
    })

    describe('with variant subtle', () => {
      beforeEach(async () => {
        await render(viewIconTile({ variant: 'subtle' }))
      })

      it('it has a border in the text tone at 20%', () => {
        expectStyle(ROOT, { borderColor: alpha('--icon-tile-color-text', 20) })
      })

      it('its background is the color at 10%', () => {
        expectStyle(ROOT, { backgroundColor: alpha('--icon-tile-color', 10) })
      })

      it('its content is in the text tone', () => {
        expectStyle(ICON, { color: 'var(--icon-tile-color-text)' })
      })
    })

    describe('with variant frame', () => {
      beforeEach(async () => {
        const full = 'width: 100%; height: 100%'
        await render(() => (
          <IconTile variant="frame">{{ default: () => <b style={full} /> }}</IconTile>
        ))
      })

      it('it has a border in the border color', () => {
        expectStyle(ROOT, { borderColor: 'var(--border)' })
      })

      it('its background is muted at 50%', () => {
        expectStyle(ROOT, { backgroundColor: alpha('--muted', 50) })
      })

      it('its content is in the text tone', () => {
        expectStyle(`${ROOT} > b`, { color: 'var(--icon-tile-color-text)' })
      })

      it('an inner tile sits inside its edges', () => {
        expect(one(ROOT)).toHaveStyle({ position: 'relative' })
        expectStyle(INNER, { position: 'absolute', inset: 'var(--icon-tile-inset)' })
      })

      it('the inner tile is behind the content', () => {
        expect(topmostAt(ROOT)).toBe(one(`${ROOT} > b`))
      })

      it("the inner tile is over the tile's background, not behind it", () => {
        expect(one(ROOT)).toHaveStyle({ isolation: 'isolate' })
      })

      it('the inner tile is in the card color', () => {
        expectStyle(INNER, { backgroundColor: 'var(--card)' })
      })

      it('the inner tile has a border in the border color', () => {
        expectStyle(INNER, { border: '1px solid var(--border)' })
      })

      it('the inner tile has a light shadow', () => {
        expectStyle(INNER, { boxShadow: 'var(--shadow-xs)' })
      })

      it('the corners of the inner tile follow the outer ones', () => {
        expectStyle(INNER, {
          borderRadius: `calc(${radius('md')} - var(--icon-tile-inset))`,
        })
      })
    })

    describe('with variant unknown', () => {
      it.each(['ghost', undefined])('it looks like outline with %s', async (variant) => {
        await expectSameLook({ variant }, { variant: 'outline' })
      })
    })
  })

  describe('Prop color', () => {
    describe.each(themeColors)('with color %s', (color) => {
      it(`it uses the --${color} tokens`, async () => {
        await render(viewIconTile({ color }))
        expectTokens(one(ROOT)!, 'icon-tile', color)
      })
    })

    describe('with color custom token', () => {
      it('it uses --custom, --custom-foreground and --custom-text', async () => {
        await render(() => <div style={customTokens}>{viewIconTile({ color: 'custom' })}</div>)
        expectTokens(one(ROOT)!, 'icon-tile', 'custom')
      })
    })

    describe('with color unknown', () => {
      it.each([undefined, '', '#db2777', 'missing'])(
        'it looks like neutral with %j',
        async (color) => {
          await render(viewIconTile({ color }))
          expectFill(one(ROOT)!, 'icon-tile', 'neutral')
        },
      )
    })
  })

  describe('Prop size', () => {
    describe.each(sizes)(
      'with size $size',
      ({ size, tile: [tileFact, side], icon: [iconFact, iconSide] }) => {
        beforeEach(async () => {
          await render(viewIconTile({ size }))
        })

        it(tileFact, () => {
          expectStyle(ROOT, { width: side, height: side })
        })

        it(iconFact, () => {
          expectStyle(ICON, { width: iconSide, height: iconSide })
        })
      },
    )

    describe('with size unknown', () => {
      it.each(['xxl', undefined])('it looks like md with %s', async (size) => {
        await expectSameLook({ size }, { size: 'md' })
      })
    })

    describe.each(sizes)('with size $size and variant frame', ({ size, gap: [fact, inset] }) => {
      it(fact, async () => {
        await render(viewIconTile({ size, variant: 'frame' }))
        expectStyle(INNER, { inset })
      })
    })
  })

  describe('Slot default', () => {
    describe('with default slot', () => {
      it.each<IconTileProps>([{ icon: 'heart' }, { icon: undefined }])(
        'the slot content shows in the tile, in place of the icon, with icon $icon',
        async (props) => {
          await render(() => <IconTile {...props}>{{ default: () => <b>Slot</b> }}</IconTile>)
          expect(one(ROOT)!.innerHTML).toBe('<b>Slot</b>')
        },
      )
    })

    describe('with default slot and an icon in it', () => {
      it("it is as big as the tile's icon size, not as its own", async () => {
        await render(() => (
          <IconTile>{{ default: () => <Icon name="heart" size="xs" /> }}</IconTile>
        ))
        expectStyle(`${ROOT} > svg`, iconSize)
      })
    })
  })
})
