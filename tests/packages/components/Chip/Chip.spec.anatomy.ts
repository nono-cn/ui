import { describe, expect, it } from 'vitest'
import { chip } from '@/components/Chip/anatomy'

describe('chip anatomy', () => {
  it('shows the indicator by default', () => {
    expect(chip({ id: 'chip' }).get().show).toBe(true)
  })
})
