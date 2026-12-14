import type { Component } from 'vue'
import { registerShowcases } from '@docs/snapshots/vitest'
import type { Showcase } from '@test/shared/showcases'

export const snapshotShowcases = (component: Component, cases: Showcase[]) =>
  registerShowcases({ component, cases })
