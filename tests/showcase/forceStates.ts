const FORCED = 'data-showcase-force'

const forced = (state: string) => `[${FORCED}~="${state}"]`
const focused = `${forced('focus')}, ${forced('focus-visible')}`

const replacements: Record<string, string> = {
  hover: `:is(:hover, ${forced('hover')}, :has(${forced('hover')}))`,
  active: `:is(:active, ${forced('active')}, :has(${forced('active')}))`,
  focus: `:is(:focus, ${focused})`,
  'focus-visible': `:is(:focus-visible, ${forced('focus-visible')})`,
  'focus-within': `:is(:focus-within, ${focused}, :has(${focused}))`,
}

// Skip escaped colons: Tailwind class names contain `\:hover`.
const PSEUDO_CLASS = /(?<!\\):(hover|active|focus-visible|focus-within|focus)(?![\w-])/g

const rewritten = new WeakSet<CSSStyleSheet>()

function rewriteRules(rules: CSSRuleList) {
  for (const rule of rules) {
    if (rule instanceof CSSStyleRule) {
      const selector = rule.selectorText.replace(
        PSEUDO_CLASS,
        (_, state: string) => replacements[state]!,
      )
      if (selector !== rule.selectorText) rule.selectorText = selector
    }
    if ('cssRules' in rule) rewriteRules(rule.cssRules as CSSRuleList)
  }
}

export function forceStates() {
  for (const sheet of document.styleSheets) {
    if (rewritten.has(sheet)) continue
    rewritten.add(sheet)
    try {
      rewriteRules(sheet.cssRules)
    } catch {
      // A cross-origin stylesheet throws on cssRules.
    }
  }
}

export function watchForcedStates() {
  forceStates()
  const observer = new MutationObserver(forceStates)
  observer.observe(document.head, { childList: true, subtree: true, characterData: true })

  return () => observer.disconnect()
}

export function applyForce(element: Element | null | undefined, states?: string) {
  if (states) element?.setAttribute(FORCED, states)
  else element?.removeAttribute(FORCED)
}
