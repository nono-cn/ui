import { describe, expect, it } from 'vitest'
import { render } from 'vitest-browser-vue'
import {
  Button,
  ButtonGroup,
  buttonGroupAttrsExclude,
  buttonGroupOrientations,
  buttonGroupSizes,
} from '@nono/ui'
import type { Showcase } from '@test/shared/showcases'
import { snapshotShowcases } from '@test/shared/snapshots'
import { attrsTests, uiTests } from '@test/shared/ui'

const ROOT = '[data-ui="button-group-root"]'
const BUTTON = '[data-ui="button-root"]'

const buttons = {
  default: () =>
    ['Copy', 'Paste', 'Cut'].map((label) => (
      <Button label={label} variant="outline" color="neutral" />
    )),
}

const viewButtonGroup = (props: Record<string, unknown> = {}) => (
  <ButtonGroup {...props}>
    <Button label="Copy" />
    <Button label="Paste" />
  </ButtonGroup>
)

describe('ButtonGroup', () => {
  describe('showcases', () => {
    snapshotShowcases(ButtonGroup, [
      // Default
      ['every button group', { slots: buttons }],
      // Size
      ...buttonGroupSizes.map((size): Showcase => [
        `with size ${size}`,
        { props: { size }, slots: buttons },
      ]),
      ['with size unknown', { props: { size: 'xxl' }, slots: buttons }],
      // Orientation
      ...buttonGroupOrientations.map((orientation): Showcase => [
        `with orientation ${orientation}`,
        { props: { orientation }, slots: buttons },
      ]),
      ['with orientation unknown', { props: { orientation: 'diagonal' }, slots: buttons }],
    ])
  })

  describe('behaviors', () => {
    uiTests({
      name: 'button-group',
      nodes: ['root'],
      render: viewButtonGroup,
      kept: { root: buttonGroupAttrsExclude },
    })
    attrsTests({ name: 'button-group', render: viewButtonGroup, kept: buttonGroupAttrsExclude })

    it('updates the size of its buttons when the size changes', async () => {
      const { container, rerender } = await render(ButtonGroup, {
        props: { size: 'sm' },
        slots: buttons,
      })

      await rerender({ size: 'lg' })

      for (const button of container.querySelectorAll(BUTTON)) {
        expect(button.classList).toContain('h-10')
      }
    })

    it('updates the layout when the orientation changes', async () => {
      const { container, rerender } = await render(ButtonGroup, {
        props: { orientation: 'horizontal' },
        slots: buttons,
      })

      await rerender({ orientation: 'vertical' })

      const root = container.querySelector(ROOT)!
      expect(root.getAttribute('data-orientation')).toBe('vertical')
      expect(root.classList).toContain('flex-col')
    })
  })
})
