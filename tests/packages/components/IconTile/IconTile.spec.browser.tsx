import { beforeEach, describe, expect, it } from 'vitest'
import { render } from 'vitest-browser-vue'
import { Icon, iconAttrsExclude, IconTile, type IconName, type IconTileProps } from '@nono/ui'
import { IconTileRoot } from '@/components/IconTile/anatomy'
import { expectFill } from '@test/shared/colors'
import { one } from '@test/shared/dom'
import { received } from '@test/shared/received'
import { attrsTests, uiTests } from '@test/shared/ui'

const ROOT = '[data-ui="icon-tile-root"]'
const ICON = '[data-ui="icon-tile-icon"]'

const viewIconTile = (props: Record<string, unknown> = {}) => <IconTile icon="heart" {...props} />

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
        await render(IconTile)
      })

      it('its root is IconTileRoot, a span', () => {
        expect(received(ROOT, IconTileRoot)).toBeDefined()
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
        expect(one(ROOT)).toContainElement(one(ICON) as HTMLElement)
        expect(received(ICON, Icon)).toMatchObject({ props: { name: 'heart' } })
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
    describe('with variant unknown', () => {
      it.each(['ghost', undefined])('it looks like outline with %s', async (variant) => {
        await expectSameLook({ variant }, { variant: 'outline' })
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
        await expectSameLook({ size }, { size: 'md' })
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
  })
})
