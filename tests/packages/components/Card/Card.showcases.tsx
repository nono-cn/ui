import { Card } from '@nono/ui'
import { defineShowcases } from '@test/shared/showcases'
import { slot } from '@test/shared/slots'

const complete = { label: 'Team plan', description: 'Billed monthly, cancel at any time.' }

export default defineShowcases(Card, [
  // Default
  [
    'default',
    {},
    [
      'only the root: no media, header, content or footer',
      'a div',
      'rounded corners (rounded-xl)',
      'visible border (border-border)',
      'card background (bg-card)',
      'light shadow (shadow-xs)',
      '24px spacing between the parts, above and below them (--card-spacing)',
      'focus ring in neutral at 30% (ring-neutral/30)',
      'pointer cursor and muted background on hover only when it can be pressed, like a link (pressable:cursor-pointer)',
    ],
  ],
  // Label
  [
    'with label',
    { props: { label: complete.label } },
    [
      'header with only the label',
      'header inset on the sides by the card spacing (px-(--card-spacing))',
      'label is a heading (h3)',
      'label in semibold heading font (font-semibold)',
    ],
  ],
  ['with label empty', { props: { label: '' } }, ['no header, like the default']],
  // Description
  [
    'with description',
    { props: { description: complete.description } },
    ['header with only the description', 'small muted text (text-sm text-muted-foreground)'],
  ],
  ['with description empty', { props: { description: '' } }, ['no header, like the default']],
  [
    'with label and description',
    { props: complete },
    ['label above the description', '6px gap between them (gap-1.5)'],
  ],
  // As
  ['with as li', { props: { ...complete, as: 'li' } }, ['the root is an li']],
  [
    'with as a',
    { props: { ...complete, as: 'a', href: '#team-plan' } },
    ['the root is a link', 'href reaches it as an attr (href="#team-plan")'],
  ],
  // Slots
  [
    'with default slot',
    { props: complete, slots: { default: slot('default') } },
    ['slot content under the header, inset on the sides by the card spacing'],
  ],
  [
    'with media slot',
    { props: complete, slots: { media: slot('media') } },
    [
      'slot content above the header, edge to edge',
      'an img in it fills the width ([&>img]:w-full)',
      'no top padding on the card (pt-0)',
    ],
  ],
  [
    'with header slot (label and description props are ignored)',
    { props: complete, slots: { header: slot('header') } },
    ['slot content in the header, in place of the label and the description'],
  ],
  [
    'with header slot',
    { slots: { header: slot('header') } },
    ['slot content in the header, in place of the label and the description'],
  ],
  [
    'with label slot (label prop is ignored)',
    { props: complete, slots: { label: slot('label') } },
    ['slot content in the label'],
  ],
  [
    'with label slot',
    { props: { description: complete.description }, slots: { label: slot('label') } },
    ['slot content in the label'],
  ],
  [
    'with description slot (description prop is ignored)',
    { props: complete, slots: { description: slot('description') } },
    ['slot content in the description'],
  ],
  [
    'with description slot',
    { props: { label: complete.label }, slots: { description: slot('description') } },
    ['slot content in the description'],
  ],
  [
    'with footer slot',
    { props: complete, slots: { footer: slot('footer') } },
    [
      'slot content at the bottom, on a muted band with a top border (border-t bg-muted/50)',
      'no bottom padding on the card (pb-0)',
    ],
  ],
])
