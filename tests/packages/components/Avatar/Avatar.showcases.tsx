import avatarImage from '@docs/assets/avatar.svg'
import { Avatar, avatarSizes, avatarVariantNames, themeColors } from '@nono/ui'
import { defineShowcases, type Showcase } from '@test/shared/showcases'
import { slot } from '@test/shared/slots'

const text = 'AL'
const brokenImage = '/missing-avatar.png'
const slots = { default: slot('', '', 's') }

const status = (value: string) => (element: Element) =>
  element.getAttribute('data-loading-status') === value

export default defineShowcases(Avatar, [
  // Default
  ['default', {}],
  // Image
  ['with image', { props: { image: avatarImage, text }, until: status('loaded') }],
  ['with image broken', { props: { image: brokenImage, text }, until: status('error') }],
  ['with image empty', { props: { image: '', text } }],
  // Text
  ['with text', { props: { text } }],
  ['with text blank', { props: { text: '  ' } }],
  // Icon
  ['with icon', { props: { icon: 'heart' } }],
  ['with icon and text', { props: { icon: 'heart', text } }],
  // Variant
  ...avatarVariantNames.map((variant): Showcase => [
    `with variant ${variant}`,
    { props: { text, variant } },
  ]),
  ['with variant unknown', { props: { text, variant: 'ghost' } }],
  // Color
  ...themeColors.map((color): Showcase => [`with color ${color}`, { props: { text, color } }]),
  ['with color custom token', { props: { text, color: 'custom' } }],
  ['with color not a token', { props: { text, color: '#db2777' } }],
  // Size
  ...avatarSizes.map((size): Showcase => [`with size ${size}`, { props: { text, size } }]),
  ['with size unknown', { props: { text, size: 'xxl' } }],
  // Delay
  ['with delay', { props: { text, delay: 1000 } }],
  // Slots
  ['with default slot (text prop is ignored)', { props: { text }, slots }],
  ['with default slot (icon prop is ignored)', { props: { icon: 'heart' }, slots }],
])
