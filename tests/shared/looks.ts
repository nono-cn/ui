import { render } from 'vitest-browser-vue'
import { Button, Icon, Kbd, type ButtonProps, type IconName } from '@nono/ui'

export const iconMarkup = async (name: IconName) =>
  (await render(Icon, { props: { name } })).container.querySelector('svg')!.innerHTML

export const look = (element: Element) => ({
  class: element.getAttribute('class'),
  style: element.getAttribute('style'),
})

export const buttonLook = async (props: ButtonProps) =>
  look((await render(Button, { props })).container.querySelector('button')!)

export const kbdText = async (shortcut: string) =>
  (await render(Kbd, { props: { shortcut } })).container.textContent
