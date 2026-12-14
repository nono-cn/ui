import { AspectRatio } from '@nono/ui'
import { defineShowcases } from '@test/shared/showcases'
import { slot } from '@test/shared/slots'

const slots = { default: slot('default', 'size-full') }

export default defineShowcases(AspectRatio, [
  // Default
  ['default', { slots }],
  // Ratio
  ['with ratio 16 / 9', { props: { ratio: 16 / 9 }, slots }],
  ['with ratio 0', { props: { ratio: 0 }, slots }],
  ['with ratio not a number', { props: { ratio: '16 / 9' }, slots }],
])
