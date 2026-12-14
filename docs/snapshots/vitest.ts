// The docs import a component's spec only for the showcases it registers: describes run, tests don't.
import type { Showcases } from '@test/shared/showcases'

const path: string[] = []
const registered = new Map<string, Showcases>()

const noop: (...args: unknown[]) => undefined = () => undefined
const skipped = Object.assign(noop, { each: () => noop, skip: noop, only: noop, todo: noop })

export const describe = Object.assign(
  (name: string, fn: () => void) => {
    path.push(name)
    try {
      fn()
    } finally {
      path.pop()
    }
  },
  { each: () => noop, skip: noop, only: noop, todo: noop },
)
export const it = skipped
export const test = skipped
export const beforeAll = noop
export const afterAll = noop
export const beforeEach = noop
export const afterEach = noop
export const expect = Object.assign(noop, { poll: noop })
export const vi = { fn: () => noop, spyOn: noop }
export const page = {}
export const userEvent = {}
export const render = noop

export const registerShowcases = (showcases: Showcases) => {
  registered.set(path[0] ?? '', showcases)
}

export const showcasesOf = (name: string) => registered.get(name)
