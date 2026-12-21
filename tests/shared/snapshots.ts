import { flushPromises, mount } from '@vue/test-utils'
import { expect, it } from 'vitest'
import type { Component } from 'vue'
import { renderShowcase, type Showcase } from '@test/shared/showcases'

export const snapshotShowcases = (component: Component, cases: Showcase[]) =>
  it.each(cases)('%s', async (_, config) => {
    const wrapper = mount(() => renderShowcase(component, config), { attachTo: document.body })
    await flushPromises()
    if (config.act) {
      await config.act(wrapper.element)
      await flushPromises()
    }
    if (config.until) await expect.poll(() => config.until!(wrapper.element)).toBe(true)
    expect(wrapper.html()).toMatchSnapshot()
    wrapper.unmount()
  })
