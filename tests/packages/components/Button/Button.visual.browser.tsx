import { afterEach, describe, expect, it } from 'vitest'
import { render } from 'vitest-browser-vue'
import { page, userEvent } from 'vitest/browser'
import { Button, buttonSizes, buttonVariantNames } from '@nono/ui'
import { all, one } from '@test/shared/dom'
import { forceStates } from '@test/shared/states'

const states = ['rest', 'hover', 'focus', 'active', 'disabled', 'pending'] as const
const colors = ['primary', 'neutral', 'info', 'success', 'warning', 'error', 'brand'] as const

const never = () => new Promise<void>(() => {})

const Row = (props: { title: string }, { slots }: { slots: { default?: () => unknown } }) => (
  <div class="flex items-center gap-3">
    <span class="w-20 text-xs text-muted-foreground">{props.title}</span>
    {slots.default?.()}
  </div>
)

const Gallery = () => (
  <div
    data-testid="gallery"
    style="--brand: #0f766e"
    class="flex w-fit flex-col gap-3 bg-background p-4"
  >
    <Row title="">
      {states.map((state) => (
        <span class="w-28 text-xs text-muted-foreground">{state}</span>
      ))}
    </Row>
    {buttonVariantNames.map((variant) => (
      <Row title={variant}>
        {states.map((state) => (
          <div class="w-28">
            <Button
              label="Button"
              variant={variant}
              disabled={state === 'disabled'}
              onClick={state === 'pending' ? never : undefined}
              data-force={['hover', 'focus', 'active'].includes(state) ? state : undefined}
              data-pend={state === 'pending' ? '' : undefined}
            />
          </div>
        ))}
      </Row>
    ))}
    <Row title="">
      {colors.map((color) => (
        <span class="w-28 text-xs text-muted-foreground">
          {color === 'brand' ? 'custom' : color}
        </span>
      ))}
    </Row>
    {buttonVariantNames.map((variant) => (
      <Row title={variant}>
        {colors.map((color) => (
          <div class="w-28">
            <Button label={color} variant={variant} color={color} />
          </div>
        ))}
      </Row>
    ))}
    <Row title="size">
      {buttonSizes.map((size) => (
        <Button label={size} size={size} />
      ))}
    </Row>
    <Row title="size, icons">
      {buttonSizes.map((size) => (
        <Button icon="plus" trailingIcon="chevronDown" label={size} size={size} />
      ))}
    </Row>
    <Row title="square">
      {buttonSizes.map((size) => (
        <Button icon="plus" square size={size} aria-label="Add" />
      ))}
    </Row>
    <Row title="icons">
      <Button icon="plus" label="Leading" />
      <Button trailingIcon="chevronDown" label="Trailing" />
      <Button icon="plus" trailingIcon="chevronDown" label="Both" />
      <Button icon="plus" />
    </Row>
    <Row title="padding">
      <Button label="A" square />
      <Button icon="plus" square={false} aria-label="Add" />
      <Button trailingIcon="chevronDown" aria-label="Open" />
    </Row>
    <Row title="narrow">
      <div class="flex w-24">
        <Button label="A label that does not wrap" />
      </div>
    </Row>
    <Row title="block">
      <div class="w-96">
        <Button block label="Block" />
      </div>
    </Row>
  </div>
)

describe('Button visual', () => {
  afterEach(() => {
    document.documentElement.removeAttribute('data-color-scheme')
  })

  it.each([
    { scheme: 'light', name: 'button' },
    { scheme: 'dark', name: 'button-dark' },
  ])('looks like its reference in $scheme mode', async ({ scheme, name }) => {
    document.documentElement.setAttribute('data-color-scheme', scheme)
    await page.viewport(1000, 1200)
    await render(Gallery)

    for (const button of all('[data-pend]')) {
      await userEvent.click(button)
    }
    ;(document.activeElement as HTMLElement | null)?.blur()
    await userEvent.hover(one('[data-testid="gallery"]')!, { position: { x: 1, y: 1 } })

    const background = () => getComputedStyle(one('[data-force="hover"]')!).backgroundColor
    const atRest = background()
    await forceStates()
    expect(background()).not.toBe(atRest)

    await expect.element(page.getByTestId('gallery')).toMatchScreenshot(name)
  })
})
