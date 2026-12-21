import { beforeEach, describe, expect, it } from 'vitest'
import { render } from 'vitest-browser-vue'
import {
  IconTile,
  iconAttrsExclude,
  type IconName,
  type IconTileProps,
  type IconTileSize,
} from '@nono/ui'
import { expectFill, expectTokens } from '@test/shared/colors'
import { one } from '@test/shared/dom'
import { iconMarkup } from '@test/shared/looks'
import { attrsTests, uiTests } from '@test/shared/ui'

const ROOT = '[data-ui="icon-tile-root"]'
const ICON = '[data-ui="icon-tile-icon"]'

const viewIconTile = (props: Record<string, unknown> = {}) => <IconTile icon="heart" {...props} />

const iconSize = (root: Element) => {
  const probe = document.createElement('span')
  probe.style.display = 'block'
  probe.style.width = 'var(--icon-tile-icon-size)'
  root.append(probe)
  const width = getComputedStyle(probe).width
  probe.remove()
  return width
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
      it('it is a span that centers its content and does not shrink, aligned with the text around it, with a thin border and rounded corners', async () => {
        await render(IconTile)
        expect(one(ROOT)!.tagName).toBe('SPAN')
        expect(one(ROOT)).toHaveClass(
          'relative',
          'isolate',
          'inline-flex',
          'shrink-0',
          'items-center',
          'justify-center',
          'rounded-md',
          'border',
          'align-middle',
          'select-none',
        )
      })

      it("any icon inside takes the tile's icon size, whatever its own size", async () => {
        await render(() => (
          <IconTile>
            {{
              default: () => (
                <svg width="80" height="80" viewBox="0 0 24 24">
                  <circle cx="12" cy="12" r="10" />
                </svg>
              ),
            }}
          </IconTile>
        ))
        const svg = one(ROOT)!.querySelector('svg')!
        expect(one(ROOT)).toHaveClass('[&_svg]:size-(--icon-tile-icon-size)')
        expect(getComputedStyle(svg).width).toBe(iconSize(one(ROOT)!))
        expect(getComputedStyle(svg).height).toBe(iconSize(one(ROOT)!))
      })
    })
  })

  describe('Prop icon', () => {
    describe('with icon', () => {
      it('the heart icon shows in the center of the tile', async () => {
        await render(IconTile, { props: { icon: 'heart' } })
        expect(one(ROOT)!.children).toHaveLength(1)
        expect(one(ROOT)!.firstElementChild).toBe(one(ICON))
        expect(one(ICON)!.innerHTML).toBe(await iconMarkup('heart'))
      })
    })

    describe('with icon empty', () => {
      it.each(['', undefined])('the tile is empty with %j', async (icon) => {
        await render(IconTile, { props: { icon: icon as IconName | undefined } })
        expect(one(ROOT)!.childElementCount).toBe(0)
      })
    })
  })

  describe('Prop variant', () => {
    describe('with variant solid', () => {
      beforeEach(async () => {
        await render(IconTile, { props: { variant: 'solid' } })
      })

      it('it has no visible border', () => {
        expect(one(ROOT)).toHaveClass('border-transparent')
      })

      it("it is filled with the color, with its icon in the color's foreground", () => {
        expect(one(ROOT)).toHaveClass(
          'bg-(--icon-tile-color)',
          'text-(--icon-tile-color-foreground)',
        )
      })
    })

    describe('with variant outline', () => {
      beforeEach(async () => {
        await render(IconTile, { props: { variant: 'outline' } })
      })

      it('it has a border in the text tone at 40%', () => {
        expect(one(ROOT)).toHaveClass('border-(--icon-tile-color-text)/40')
      })

      it('it has no background, with its icon in the text tone', () => {
        expect(one(ROOT)).toHaveClass('bg-transparent', 'text-(--icon-tile-color-text)')
      })
    })

    describe('with variant soft', () => {
      beforeEach(async () => {
        await render(IconTile, { props: { variant: 'soft' } })
      })

      it('it has no visible border', () => {
        expect(one(ROOT)).toHaveClass('border-transparent')
      })

      it('its background is the color at 10%, with its icon in the text tone', () => {
        expect(one(ROOT)).toHaveClass('bg-(--icon-tile-color)/10', 'text-(--icon-tile-color-text)')
      })
    })

    describe('with variant subtle', () => {
      beforeEach(async () => {
        await render(IconTile, { props: { variant: 'subtle' } })
      })

      it('it has a border in the text tone at 20%', () => {
        expect(one(ROOT)).toHaveClass('border-(--icon-tile-color-text)/20')
      })

      it('its background is the color at 10%, with its icon in the text tone', () => {
        expect(one(ROOT)).toHaveClass('bg-(--icon-tile-color)/10', 'text-(--icon-tile-color-text)')
      })
    })

    describe('with variant frame', () => {
      beforeEach(async () => {
        await render(() => (
          <div style="color: rgb(1, 2, 3)">
            <IconTile variant="frame" icon="heart" />
          </div>
        ))
      })

      it('it has a border in the border color and a background muted at 50%, padded by its inset', () => {
        expect(one(ROOT)).toHaveClass('border-border', 'bg-muted/50', 'p-(--icon-tile-inset)')
      })

      it('an inner tile in the card color sits inset from its edge, behind the icon, with its own border, corners following the outer ones and a light shadow', () => {
        expect(one(ROOT)).toHaveClass(
          'after:absolute',
          'after:inset-(--icon-tile-inset)',
          'after:-z-10',
          'after:rounded-[calc(--theme(--radius-md)-var(--icon-tile-inset))]',
          'after:border',
          'after:border-border',
          'after:bg-card',
          'after:shadow-xs',
        )
      })

      it("its icon keeps the color of the text around it, not the tile's color", () => {
        expect(getComputedStyle(one(ICON)!).color).toBe('rgb(1, 2, 3)')
      })
    })

    describe('with variant elevated', () => {
      beforeEach(async () => {
        await render(IconTile, { props: { variant: 'elevated' } })
      })

      it('it has a thick border in the page background, thin in dark mode', () => {
        expect(one(ROOT)).toHaveClass('border-2', 'border-background', 'dark:border')
      })

      it('it has a drop shadow', () => {
        expect(one(ROOT)).toHaveClass('shadow-[0_1px_3px_0_rgb(0_0_0/0.14)]')
      })
    })

    describe('with variant unknown', () => {
      it.each(['ghost', undefined])('it looks like outline with %s', async (variant) => {
        const unknown = (await render(viewIconTile({ variant }))).container
        const outline = (await render(viewIconTile({ variant: 'outline' }))).container
        expect(unknown.innerHTML).toBe(outline.innerHTML)
      })
    })
  })

  describe('Prop color', () => {
    describe.each(['primary', 'neutral', 'info', 'success', 'warning', 'error'])(
      'with color %s',
      (color) => {
        it(`it uses the --${color} tokens`, async () => {
          await render(IconTile, { props: { color } })
          expectTokens(one(ROOT)!, 'icon-tile', color)
        })
      },
    )

    describe('with color custom token', () => {
      it('it uses --custom, --custom-foreground and --custom-text', async () => {
        await render(() => (
          <div style="--custom: rgb(1, 2, 3); --custom-foreground: rgb(4, 5, 6); --custom-text: rgb(7, 8, 9)">
            <IconTile color="custom" />
          </div>
        ))
        expectTokens(one(ROOT)!, 'icon-tile', 'custom')
      })

      it('where the theme does not define --custom, it is neutral', async () => {
        await render(IconTile, { props: { color: 'custom' } })
        expectFill(one(ROOT)!, 'icon-tile', 'neutral')
      })
    })

    describe('with color not a token', () => {
      it.each([undefined, '', '#db2777'])('it is neutral with %j', async (color) => {
        await render(IconTile, { props: { color } })
        expectTokens(one(ROOT)!, 'icon-tile', 'neutral')
      })
    })

    describe('with color neutral and variant elevated', () => {
      it('its background is muted, with its icon in the accent foreground', async () => {
        await render(IconTile, { props: { variant: 'elevated', color: 'neutral' } })
        expect(one(ROOT)).toHaveClass('bg-muted', 'text-accent-foreground')
      })
    })

    describe('with color primary and variant elevated', () => {
      it("it is filled with the color, with its icon in the color's foreground", async () => {
        await render(IconTile, { props: { variant: 'elevated', color: 'primary' } })
        expect(one(ROOT)).toHaveClass(
          'bg-(--icon-tile-color)',
          'text-(--icon-tile-color-foreground)',
        )
      })
    })

    describe('with color not a token and variant elevated', () => {
      it.each([undefined, '', '#db2777'])('it looks like neutral with %j', async (color) => {
        const invalid = (await render(viewIconTile({ variant: 'elevated', color }))).container
        const neutral = (await render(viewIconTile({ variant: 'elevated', color: 'neutral' })))
          .container
        expect(invalid.innerHTML).toBe(neutral.innerHTML)
      })
    })
  })

  describe('Prop size', () => {
    describe.each<{ size: IconTileSize; looks: string; root: string[] }>([
      {
        size: 'xs',
        looks: 'the tile is the smallest, with the smallest icon and inset',
        root: [
          'size-6',
          '[--icon-tile-icon-size:calc(var(--spacing)*3.5)]',
          '[--icon-tile-inset:calc(var(--spacing)*0.5)]',
        ],
      },
      {
        size: 'sm',
        looks: 'the tile is small, with a small icon and the smallest inset',
        root: [
          'size-8',
          '[--icon-tile-icon-size:calc(var(--spacing)*4)]',
          '[--icon-tile-inset:calc(var(--spacing)*0.5)]',
        ],
      },
      {
        size: 'md',
        looks: 'the tile is medium, with a medium icon and inset',
        root: [
          'size-10',
          '[--icon-tile-icon-size:calc(var(--spacing)*4.5)]',
          '[--icon-tile-inset:calc(var(--spacing)*0.75)]',
        ],
      },
      {
        size: 'lg',
        looks: 'the tile is large, with a large icon and a medium inset',
        root: [
          'size-12',
          '[--icon-tile-icon-size:calc(var(--spacing)*5.5)]',
          '[--icon-tile-inset:calc(var(--spacing)*0.75)]',
        ],
      },
      {
        size: 'xl',
        looks: 'the tile is the largest, with the largest icon and inset',
        root: [
          'size-14',
          '[--icon-tile-icon-size:calc(var(--spacing)*7)]',
          '[--icon-tile-inset:calc(var(--spacing)*1)]',
        ],
      },
    ])('with size $size', ({ size, looks, root }) => {
      it(looks, async () => {
        await render(viewIconTile({ size }))
        expect(one(ROOT)).toHaveClass(...root)
      })
    })

    describe('with size unknown', () => {
      it.each(['xxl', undefined])('it looks like md with %s', async (size) => {
        const unknown = (await render(viewIconTile({ size }))).container
        const md = (await render(viewIconTile({ size: 'md' }))).container
        expect(unknown.innerHTML).toBe(md.innerHTML)
      })
    })
  })

  describe('Slot default', () => {
    describe('with default slot', () => {
      it.each<IconTileProps>([{ icon: 'heart' }, { icon: undefined }])(
        'the slot content shows in the center of the tile, in place of the icon, with icon $icon',
        async (props) => {
          await render(() => <IconTile {...props}>{{ default: () => <b>Slot</b> }}</IconTile>)
          expect(one(ROOT)!.children).toHaveLength(1)
          expect(one(ROOT)!.firstElementChild!.localName).toBe('b')
          expect(one(ROOT)).toHaveTextContent(/^Slot$/)
          expect(one(ICON)).toBeNull()
        },
      )
    })
  })
})
