import { expect, it } from 'vitest'
import type { Showcases } from '@test/shared/showcases'

const specs = import.meta.glob<string>('@openspec/specs/components/*/spec.md', {
  query: '?raw',
  import: 'default',
  eager: true,
})

const scenarios = (spec: string) =>
  [...spec.split(/^### Requirement: Anatomy$/m)[0]!.matchAll(/^#### Scenario: (.+)$/gm)].map(
    ([, name]) => name!.trim(),
  )

export const matchSpecScenarios = ({ cases }: Showcases, name: string) =>
  it(`match the scenarios of openspec/specs/components/${name}`, () => {
    const spec = Object.entries(specs).find(([path]) =>
      path.endsWith(`/components/${name}/spec.md`),
    )?.[1]
    expect(spec).toBeDefined()
    expect(cases.map(([title]) => title)).toEqual(scenarios(spec!))
  })
