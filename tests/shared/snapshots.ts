import { flushPromises, mount } from '@vue/test-utils'
import { expect, it } from 'vitest'
import { renderShowcase, type Showcases } from '@test/shared/showcases'

export const snapshotShowcases = ({ component, cases }: Showcases) =>
  it.each(cases)('%s', async (_, config) => {
    const wrapper = mount(() => renderShowcase(component, config), { attachTo: document.body })
    await flushPromises()
    if (config.until) await expect.poll(() => config.until!(wrapper.element)).toBe(true)
    expect(wrapper.html()).toMatchSnapshot()
    wrapper.unmount()
  })
