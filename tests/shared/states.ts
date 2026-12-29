import { onTestFinished } from 'vitest'
import { cdp } from 'vitest/browser'

export type ForcedState = 'hover' | 'focus' | 'active'

const pseudoClasses: Record<ForcedState, string[]> = {
  hover: ['hover'],
  focus: ['focus', 'focus-visible'],
  active: ['hover', 'active'],
}

interface DomNode {
  nodeId: number
  attributes?: string[]
  children?: DomNode[]
  contentDocument?: DomNode
}

interface ProtocolSession {
  send: (method: string, params?: object) => Promise<unknown>
}

function walk(node: DomNode, visit: (node: DomNode) => void) {
  visit(node)
  node.children?.forEach((child) => walk(child, visit))
  if (node.contentDocument) walk(node.contentDocument, visit)
}

// Forces the state in Chromium, like the :hov panel of DevTools, so many elements show it at once.
export async function forceStates(attribute = 'data-force') {
  const session = cdp() as unknown as ProtocolSession
  await session.send('DOM.enable')
  await session.send('CSS.enable')
  const { root } = (await session.send('DOM.getDocument', { depth: -1, pierce: true })) as {
    root: DomNode
  }

  const targets: { nodeId: number; state: ForcedState }[] = []
  walk(root, ({ nodeId, attributes = [] }) => {
    const index = attributes.indexOf(attribute)
    if (index >= 0) targets.push({ nodeId, state: attributes[index + 1] as ForcedState })
  })

  for (const { nodeId, state } of targets) {
    await session.send('CSS.forcePseudoState', {
      nodeId,
      forcedPseudoClasses: pseudoClasses[state],
    })
  }
}

// Tests run with reduced motion (vitest.config.ts): it goes back to it when the test ends.
export async function setMotion(value: 'no-preference' | 'reduce') {
  const session = cdp() as unknown as ProtocolSession
  const emulate = (motion: string) =>
    session.send('Emulation.setEmulatedMedia', {
      features: [{ name: 'prefers-reduced-motion', value: motion }],
    })
  onTestFinished(async () => {
    await emulate('reduce')
  })
  await emulate(value)
}
