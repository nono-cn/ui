import { describe, expect, it } from 'vitest'
import { render } from 'vitest-browser-vue'
import { FormField, formFieldSizes, Input } from '@nono/ui'
import { reactivityTests } from '@test/shared/reactivity'
import type { Showcase } from '@test/shared/showcases'
import { snapshotShowcases } from '@test/shared/snapshots'
import { slot } from '@test/shared/slots'
import { attrsTests, uiTests } from '@test/shared/ui'

const ERROR = '[data-ui="form-field-error"]'

const control = { default: () => <input placeholder="you@example.com" /> }
const label = 'Email'
const description = 'We never share your email.'
const complete = { label, hint: 'Optional', description }

const viewFormField = (props: Record<string, unknown> = {}) => (
  <FormField {...complete} {...props}>
    <Input />
  </FormField>
)

const viewInvalidFormField = (props: Record<string, unknown> = {}) =>
  viewFormField({ error: 'Enter a valid email.', ...props })

describe('FormField', () => {
  describe('showcases', () => {
    snapshotShowcases(FormField, [
      // Default
      ['every form field', { slots: control }],
      // Label
      ['with label', { props: { label }, slots: control }],
      ['with label empty', { props: { label: '' }, slots: control }],
      // Description
      ['with description', { props: { label, description }, slots: control }],
      ['with description empty', { props: { label, description: '' }, slots: control }],
      // Hint
      ['with hint', { props: { label, hint: 'Optional' }, slots: control }],
      ['with hint without label', { props: { hint: 'Optional' }, slots: control }],
      // Error
      ['with error', { props: { label, error: 'Enter a valid email.' }, slots: control }],
      ['with error true', { props: { label, error: true }, slots: control }],
      ['with error empty', { props: { label, error: '' }, slots: control }],
      [
        'with error and description',
        { props: { label, description, error: 'Enter a valid email.' }, slots: control },
      ],
      // Name
      ['with name', { props: { label, name: 'email' }, slots: control }],
      [
        'with name and own name',
        {
          props: { label, name: 'email' },
          slots: { default: () => <input placeholder="you@example.com" name="contact" /> },
        },
      ],
      // Size
      ...formFieldSizes.map((size): Showcase => [
        `with size ${size}`,
        { props: { ...complete, size }, slots: control },
      ]),
      ['with size unknown', { props: { ...complete, size: 'xxl' }, slots: control }],
      // Slots
      [
        'with label slot',
        { props: { hint: 'Optional', description }, slots: { ...control, label: slot('label') } },
      ],
      [
        'with hint slot',
        { props: { label, description }, slots: { ...control, hint: slot('hint') } },
      ],
      [
        'with description slot',
        {
          props: { label, hint: 'Optional' },
          slots: { ...control, description: slot('description') },
        },
      ],
      [
        'with error slot',
        {
          props: { label, error: 'Enter a valid email.' },
          slots: { ...control, error: slot('error') },
        },
      ],
    ])
  })

  describe('behaviors', () => {
    uiTests({
      name: 'form-field',
      nodes: ['root', 'header', 'label', 'hint', 'description', 'container'],
      render: viewFormField,
    })
    uiTests({ name: 'form-field', nodes: ['error'], render: viewInvalidFormField })
    attrsTests({ name: 'form-field', render: viewFormField })
    reactivityTests({ render: viewFormField, changes: { size: ['sm', 'xl'] } })

    it('passes the error message to the error slot', async () => {
      const { container } = await render(() => (
        <FormField label={label} error="Enter a valid email.">
          {{
            default: () => <Input />,
            error: ({ message }: { message: string }) => <span>{`message: ${message}`}</span>,
          }}
        </FormField>
      ))

      expect(container.querySelector(ERROR)!.textContent).toBe('message: Enter a valid email.')
    })
  })
})
