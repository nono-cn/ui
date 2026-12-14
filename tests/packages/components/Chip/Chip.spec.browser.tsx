import { describe, expect, it } from 'vitest'
import { render } from 'vitest-browser-vue'
import { ref } from 'vue'
import { Chip } from '@nono/ui'
import chipShowcases from '@test/packages/components/Chip/Chip.showcases'
import { snapshotShowcases } from '@test/shared/snapshots'
import { matchSpecScenarios } from '@test/shared/specs'
import { slot } from '@test/shared/slots'
import { attrsTests, uiTests } from '@test/shared/ui'

const INDICATOR = '[data-ui="chip-indicator"]'

const viewChip = (props: Record<string, unknown> = {}) => (
  <Chip {...props}>{{ default: slot('default') }}</Chip>
)

describe('Chip', () => {
  describe('showcases', () => {
    snapshotShowcases(chipShowcases)
    matchSpecScenarios(chipShowcases, 'chip')
  })

  describe('behaviors', () => {
    uiTests({ name: 'chip', nodes: ['root', 'content', 'indicator'], render: viewChip })
    attrsTests({ name: 'chip', render: viewChip })

    it('removes the indicator and adds it back when show changes', async () => {
      const show = ref(true)
      const screen = await render(() => viewChip({ show: show.value }))
      const indicator = () => screen.container.querySelector(INDICATOR)

      show.value = false
      await expect.poll(indicator).toBeNull()

      show.value = true
      await expect.poll(indicator).not.toBeNull()
    })
  })
})
