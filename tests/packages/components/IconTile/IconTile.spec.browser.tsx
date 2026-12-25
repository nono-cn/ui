import { beforeEach, describe, expect, it } from 'vitest'
import { render } from 'vitest-browser-vue'
import { IconTile, iconAttrsExclude, type IconName, type IconTileProps } from '@nono/ui'
import { expectFill } from '@test/shared/colors'
import { one } from '@test/shared/dom'
import { iconMarkup } from '@test/shared/looks'
import { attrsTests, uiTests } from '@test/shared/ui'

const ROOT = '[data-ui="icon-tile-root"]'
const ICON = '[data-ui="icon-tile-icon"]'

const viewIconTile = (props: Record<string, unknown> = {}) => <IconTile icon="heart" {...props} />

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
        await render(IconTile)
      })

      it('it is a span', () => {
        expect(one(ROOT)!.tagName).toBe('SPAN')
      })

      it('its content cannot be selected', () => {
        expect(getComputedStyle(one(ROOT)!).userSelect).toBe('none')
      })
    })
  })

  describe('Prop icon', () => {
    describe('with icon', () => {
      it('the heart icon shows in the tile', async () => {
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
    describe('with variant frame', () => {
      beforeEach(async () => {
        await render(() => (
          <div style="color: rgb(1, 2, 3)">
            <IconTile variant="frame" icon="heart" />
          </div>
        ))
      })

      it("its icon keeps the color of the text around it, not the tile's color", () => {
        expect(getComputedStyle(one(ICON)!).color).toBe('rgb(1, 2, 3)')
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
        'the slot content shows in the tile, in place of the icon, with icon $icon',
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
