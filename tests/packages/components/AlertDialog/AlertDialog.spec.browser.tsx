import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { userEvent } from 'vitest/browser'
import { render } from 'vitest-browser-vue'
import { defineComponent, h, ref } from 'vue'
import { AlertDialog, Button, iconAttrsExclude, provideLocale, type IconName } from '@nono/ui'
import { all, announced, focused, one } from '@test/shared/dom'
import { buttonLook, iconMarkup, kbdText, look } from '@test/shared/looks'
import { uiTests } from '@test/shared/ui'

const BACKDROP = '[data-ui="alert-dialog-backdrop"]'
const DIALOG = '[data-ui="alert-dialog-content"]'
const HEADER = '[data-ui="alert-dialog-header"]'
const MEDIA = '[data-ui="alert-dialog-media"]'
const ICON = '[data-ui="alert-dialog-icon"]'
const LABEL = '[data-ui="alert-dialog-label"]'
const DESCRIPTION = '[data-ui="alert-dialog-description"]'
const BODY = '[data-ui="alert-dialog-body"]'
const FOOTER = '[data-ui="alert-dialog-footer"]'
const CANCEL = '[data-ui="alert-dialog-cancel"]'
const CONFIRM = '[data-ui="alert-dialog-confirm"]'
const LOADING_ICON = '[data-ui="alert-dialog-loading-icon"]'
const TRIGGER = '[aria-haspopup="dialog"]'

const label = 'Delete this project?'
const description = 'This deletes the project and its files for everyone.'
const icon = 'trash2'

const viewAlertDialog = (props: Record<string, unknown> = {}) => (
  <AlertDialog defaultOpen icon={icon} label={label} description={description} {...props}>
    {{ content: () => 'Body' }}
  </AlertDialog>
)

const pressConfirm = async (container: HTMLElement) => {
  container.querySelector<HTMLElement>(CONFIRM)!.click()
  await expect.poll(() => container.querySelector(LOADING_ICON)).not.toBeNull()
}

describe('AlertDialog', () => {
  describe('Ui', () => {
    uiTests({
      name: 'alert-dialog',
      nodes: [
        'backdrop',
        'content',
        'header',
        'media',
        'icon',
        'label',
        'description',
        'body',
        'footer',
      ],
      render: viewAlertDialog,
      kept: {
        backdrop: ['role', 'hidden'],
        content: ['id', 'role', 'tabindex', 'style'],
        icon: iconAttrsExclude,
        label: ['id'],
        description: ['id'],
      },
    })
    uiTests({
      name: 'alert-dialog',
      nodes: ['loadingIcon'],
      render: (props) => viewAlertDialog({ onConfirm: () => new Promise(() => {}), ...props }),
      kept: { loadingIcon: iconAttrsExclude },
      act: pressConfirm,
    })
  })

  describe('Base', () => {
    describe('every alert dialog', () => {
      beforeEach(async () => {
        await render(AlertDialog, { props: { defaultOpen: true } })
        await expect.poll(() => one(DIALOG)).not.toBeNull()
      })

      it('a backdrop covers its area with the overlay color and a light blur', () => {
        expect(one(BACKDROP)).toHaveClass('inset-0', 'z-50', 'bg-overlay', 'backdrop-blur-xs')
      })

      it('the backdrop fades in and out', () => {
        expect(one(BACKDROP)).toHaveClass(
          'transition-opacity',
          'duration-150',
          'data-starting-style:opacity-0',
          'data-ending-style:opacity-0',
        )
      })

      it('the dialog is a centered box with a border, padding and a shadow, laying out its sections in a grid', () => {
        expect(one(DIALOG)).toHaveClass(
          'inset-0',
          'z-50',
          'm-auto',
          'grid',
          'h-fit',
          'w-[calc(100%-2rem)]',
          'max-w-lg',
          'gap-6',
          'rounded-xl',
          'border',
          'bg-background',
          'p-6',
          'text-sm',
          'text-foreground',
          'shadow-lg',
          'outline-none',
        )
      })

      it('the dialog fades and scales in and out, only fading with reduced motion', () => {
        expect(one(DIALOG)).toHaveClass(
          'transition-[opacity,scale]',
          'duration-150',
          'motion-reduce:transition-opacity',
          'data-starting-style:scale-95',
          'data-starting-style:opacity-0',
          'data-ending-style:scale-95',
          'data-ending-style:opacity-0',
        )
      })

      it('the dialog is an alert dialog that can take focus', () => {
        expect(one(DIALOG)).toHaveAttribute('role', 'alertdialog')
        expect(one(DIALOG)).toHaveAttribute('tabindex', '-1')
      })

      it('the dialog and the backdrop are marked as open', () => {
        expect(one(DIALOG)).toHaveAttribute('data-open')
        expect(one(BACKDROP)).toHaveAttribute('data-open')
      })

      it('the footer stacks the buttons with Confirm on top, and puts them in a row at the end on wider screens', () => {
        expect(one(FOOTER)).toHaveClass(
          'flex',
          'flex-col-reverse',
          'gap-2',
          'sm:flex-row',
          'sm:justify-end',
        )
      })

      it('the footer holds Cancel first and Confirm last', () => {
        const names = [...one(FOOTER)!.children].map((button) => button.textContent?.trim())
        expect(names).toEqual(['Cancel', 'Confirm'])
      })

      it('there is no header and no body', () => {
        expect(one(HEADER)).toBeNull()
        expect(one(BODY)).toBeNull()
      })
    })

    describe('nested', () => {
      beforeEach(async () => {
        await render(() => (
          <AlertDialog defaultOpen>{{ content: () => <AlertDialog defaultOpen /> }}</AlertDialog>
        ))
        await expect.poll(() => all(DIALOG)[1]?.hasAttribute('data-nested')).toBe(true)
      })

      it('the inner backdrop and dialog are marked as nested', () => {
        const [, innerBackdrop] = all(BACKDROP)
        const [, innerDialog] = all(DIALOG)
        expect(innerBackdrop).toHaveAttribute('data-nested')
        expect(innerDialog).toHaveAttribute('data-nested')
      })

      it('the outer backdrop and dialog are marked as having a nested dialog open', () => {
        const [outerBackdrop] = all(BACKDROP)
        const [outerDialog] = all(DIALOG)
        expect(outerBackdrop).toHaveAttribute('data-nested-open')
        expect(outerDialog).toHaveAttribute('data-nested-open')
      })
    })
  })

  describe('Prop label', () => {
    describe('with label', () => {
      beforeEach(async () => {
        await render(AlertDialog, { props: { defaultOpen: true, label } })
        await expect.poll(() => one(LABEL)).not.toBeNull()
      })

      it('the label shows inside a header before the footer', () => {
        expect(one(LABEL)).toHaveTextContent(label)
        expect(one(HEADER)).toContainElement(one(LABEL) as HTMLElement)
        expect(one(HEADER)!.nextElementSibling).toBe(one(FOOTER))
      })

      it('the header stacks its content centered on small screens and aligned to the start on wider ones', () => {
        expect(one(HEADER)).toHaveClass(
          'grid',
          'place-items-center',
          'gap-1.5',
          'text-center',
          'sm:place-items-start',
          'sm:text-start',
        )
      })

      it('the label is an h2 in the heading font and transform, large and semibold, with a tight line height and no margin', () => {
        expect(one(LABEL)!.tagName).toBe('H2')
        expect(one(LABEL)).toHaveClass(
          'm-0',
          'text-lg',
          'leading-tight',
          'font-semibold',
          'font-(family-name:--font-heading)',
          '[text-transform:var(--heading-transform)]',
        )
      })

      it('the dialog is named by it', () => {
        expect(one(DIALOG)).toHaveAttribute('aria-labelledby', one(LABEL)!.id)
        expect(one(DIALOG)).toHaveAccessibleName(label)
      })
    })

    describe('with label empty', () => {
      it.each([
        ['empty', ''],
        ['not given', undefined],
      ])('there is no label when label is %s', async (_, value) => {
        await render(AlertDialog, { props: { defaultOpen: true, label: value } })
        await expect.poll(() => one(DIALOG)).not.toBeNull()
        expect(one(LABEL)).toBeNull()
      })
    })
  })

  describe('Prop description', () => {
    describe('with description', () => {
      beforeEach(async () => {
        await render(AlertDialog, { props: { defaultOpen: true, label, description } })
        await expect.poll(() => one(DESCRIPTION)).not.toBeNull()
      })

      it('the description shows in the header after the label', () => {
        expect(one(DESCRIPTION)).toHaveTextContent(description)
        expect(one(HEADER)).toContainElement(one(DESCRIPTION) as HTMLElement)
        expect(one(LABEL)!.nextElementSibling).toBe(one(DESCRIPTION))
      })

      it('the description is a p in small, muted text with no margin, whose links are underlined and turn to the text color on hover', () => {
        expect(one(DESCRIPTION)!.tagName).toBe('P')
        expect(one(DESCRIPTION)).toHaveClass(
          'm-0',
          'text-sm',
          'text-muted-foreground',
          '[&_a]:underline',
          '[&_a]:underline-offset-3',
          '[&_a]:hover:text-foreground',
        )
      })

      it('the dialog is described by it', () => {
        expect(one(DIALOG)).toHaveAttribute('aria-describedby', one(DESCRIPTION)!.id)
        expect(one(DIALOG)).toHaveAccessibleDescription(description)
      })
    })

    describe('with description empty', () => {
      it.each([
        ['empty', ''],
        ['not given', undefined],
      ])('there is no description when description is %s', async (_, value) => {
        await render(AlertDialog, { props: { defaultOpen: true, label, description: value } })
        await expect.poll(() => one(DIALOG)).not.toBeNull()
        expect(one(DESCRIPTION)).toBeNull()
      })
    })

    describe('with description and without label', () => {
      beforeEach(async () => {
        await render(AlertDialog, { props: { defaultOpen: true, description } })
        await expect.poll(() => one(DESCRIPTION)).not.toBeNull()
      })

      it('the header renders with the description only', () => {
        expect([...one(HEADER)!.children]).toEqual([one(DESCRIPTION)])
      })
    })
  })

  describe('Prop icon', () => {
    describe('with icon', () => {
      beforeEach(async () => {
        await render(AlertDialog, { props: { defaultOpen: true, icon, label, description } })
        await expect.poll(() => one(MEDIA)).not.toBeNull()
      })

      it('the trash2 icon shows in a media box at the start of the header', async () => {
        expect(one(HEADER)!.firstElementChild).toBe(one(MEDIA))
        expect(one(MEDIA)).toContainElement(one(ICON) as HTMLElement)
        expect(one(ICON)!.innerHTML).toBe(await iconMarkup(icon))
      })

      it('the media box has a gap below it on small screens, and spans the label and the description on wider ones', () => {
        expect(one(MEDIA)).toHaveClass('mb-2', 'flex', 'sm:row-span-2', 'sm:mb-0')
      })

      it('on wider screens the header has two columns with a gap between them', () => {
        expect(one(HEADER)).toHaveClass('sm:grid-cols-[auto_1fr]', 'sm:gap-x-4')
      })

      it('the label and the description go in the second column', () => {
        expect(one(LABEL)).toHaveClass('sm:col-start-2')
        expect(one(DESCRIPTION)).toHaveClass('sm:col-start-2')
      })
    })

    describe('with icon empty', () => {
      it.each([
        ['empty', '' as IconName],
        ['not given', undefined],
      ])(
        'there is no media box, and the header has one column, when icon is %s',
        async (_, value) => {
          await render(AlertDialog, { props: { defaultOpen: true, icon: value, label } })
          await expect.poll(() => one(HEADER)).not.toBeNull()
          expect(one(MEDIA)).toBeNull()
          expect(one(HEADER)).not.toHaveClass('sm:grid-cols-[auto_1fr]')
        },
      )
    })

    describe('with icon and without label', () => {
      beforeEach(async () => {
        await render(AlertDialog, { props: { defaultOpen: true, icon } })
        await expect.poll(() => one(MEDIA)).not.toBeNull()
      })

      it('the header renders with the media box only', () => {
        expect([...one(HEADER)!.children]).toEqual([one(MEDIA)])
      })
    })
  })

  describe('Prop confirmButton', () => {
    describe('without confirmButton', () => {
      beforeEach(async () => {
        await render(
          defineComponent(() => {
            provideLocale('en', { messages: { confirm: 'confirm-message' } })
            return () => h(AlertDialog, { defaultOpen: true })
          }),
        )
        await expect.poll(() => one(CONFIRM)).not.toBeNull()
      })

      it("the confirm button is named with the locale's confirm text", () => {
        expect(one(CONFIRM)).toHaveAccessibleName('confirm-message')
      })

      it('the confirm button is a solid primary Button', async () => {
        expect(look(one(CONFIRM)!)).toEqual(
          await buttonLook({ label: 'confirm-message', variant: 'solid', color: 'primary' }),
        )
      })
    })

    describe('with confirmButton', () => {
      const confirmButton = { label: 'Delete project', color: 'error' } as const

      beforeEach(async () => {
        await render(AlertDialog, { props: { defaultOpen: true, confirmButton } })
        await expect.poll(() => one(CONFIRM)).not.toBeNull()
      })

      it('the confirm button takes those props over its own', async () => {
        expect(one(CONFIRM)).toHaveAccessibleName('Delete project')
        expect(look(one(CONFIRM)!)).toEqual(await buttonLook(confirmButton))
      })
    })

    describe('the confirm button confirms', () => {
      const onOpenChange = vi.fn()

      beforeEach(async () => {
        onOpenChange.mockClear()
        await render(AlertDialog, { props: { defaultOpen: true, onOpenChange } })
        await expect.poll(() => one(CONFIRM)).not.toBeNull()
        await userEvent.click(one(CONFIRM)!)
      })

      it('the dialog closes, emitting openChange with returnValue confirm', async () => {
        await expect.poll(() => one(DIALOG)).toBeNull()
        expect(onOpenChange).toHaveBeenCalledWith(
          false,
          expect.objectContaining({ returnValue: 'confirm' }),
        )
      })
    })
  })

  describe('Prop cancelButton', () => {
    describe('without cancelButton', () => {
      beforeEach(async () => {
        await render(
          defineComponent(() => {
            provideLocale('en', { messages: { cancel: 'cancel-message' } })
            return () => h(AlertDialog, { defaultOpen: true })
          }),
        )
        await expect.poll(() => one(CANCEL)).not.toBeNull()
      })

      it("the cancel button is named with the locale's cancel text", () => {
        expect(one(CANCEL)).toHaveAccessibleName('cancel-message')
      })

      it('the cancel button is an outline neutral Button', async () => {
        expect(look(one(CANCEL)!)).toEqual(
          await buttonLook({ label: 'cancel-message', variant: 'outline', color: 'neutral' }),
        )
      })
    })

    describe('with cancelButton', () => {
      const cancelButton = { label: 'Keep project', variant: 'plain', color: 'primary' } as const

      beforeEach(async () => {
        await render(AlertDialog, { props: { defaultOpen: true, cancelButton } })
        await expect.poll(() => one(CANCEL)).not.toBeNull()
      })

      it('the cancel button takes those props over its own', async () => {
        expect(one(CANCEL)).toHaveAccessibleName('Keep project')
        expect(look(one(CANCEL)!)).toEqual(await buttonLook(cancelButton))
      })
    })

    describe('with cancelButton false', () => {
      beforeEach(async () => {
        await render(AlertDialog, { props: { defaultOpen: true, cancelButton: false } })
        await expect.poll(() => one(CONFIRM)).not.toBeNull()
      })

      it('the footer holds only the confirm button', () => {
        expect([...one(FOOTER)!.children]).toEqual([one(CONFIRM)])
      })
    })

    describe('the cancel button cancels', () => {
      const onOpenChange = vi.fn()

      beforeEach(async () => {
        onOpenChange.mockClear()
        await render(AlertDialog, { props: { defaultOpen: true, onOpenChange } })
        await expect.poll(() => one(CANCEL)).not.toBeNull()
        await userEvent.click(one(CANCEL)!)
      })

      it('the dialog closes, emitting openChange with returnValue cancel', async () => {
        await expect.poll(() => one(DIALOG)).toBeNull()
        expect(onOpenChange).toHaveBeenCalledWith(
          false,
          expect.objectContaining({ returnValue: 'cancel' }),
        )
      })
    })
  })

  describe('Prop onConfirm', () => {
    describe('with onConfirm returning a promise', () => {
      const pending: boolean[] = []

      beforeEach(async () => {
        pending.length = 0
        await render(() => (
          <AlertDialog defaultOpen confirmButton={{ icon }} onConfirm={() => new Promise(() => {})}>
            {{
              content: (state: { pending: boolean }) => {
                pending.push(state.pending)
                return <span />
              },
            }}
          </AlertDialog>
        ))
        await expect.poll(() => one(CONFIRM)).not.toBeNull()
        await userEvent.click(one(CONFIRM)!)
        await expect.poll(() => one(CONFIRM)!.hasAttribute('data-pending')).toBe(true)
      })

      it('the dialog stays open, and the confirm button is marked busy', () => {
        expect(one(DIALOG)).not.toBeNull()
        expect(one(CONFIRM)).toHaveAttribute('aria-busy', 'true')
        expect(one(CONFIRM)).toHaveAttribute('data-pending')
      })

      it('the confirm button shows a spinner icon that spins and fills its leading box, in place of its icon', async () => {
        const loadingIcon = one(CONFIRM)!.querySelector(LOADING_ICON)
        expect(loadingIcon).toHaveClass('size-full', 'shrink-0', 'animate-spin')
        expect(loadingIcon!.innerHTML).toBe(await iconMarkup('spinner'))
        expect(one(CONFIRM)!.querySelector('[data-ui="button-icon"]')).toBeNull()
      })

      it('every footer button is disabled, faded, and stays focusable', () => {
        for (const button of [one(CANCEL)!, one(CONFIRM)!]) {
          expect(button).toHaveAttribute('aria-disabled', 'true')
          expect(button).toHaveAttribute('data-disabled')
          expect(button).not.toHaveAttribute('disabled')
        }
      })

      it('the slots receive pending true', () => {
        expect(pending.at(-1)).toBe(true)
      })
    })

    describe('with onConfirm returning a promise and loadingIcon', () => {
      beforeEach(async () => {
        await render(AlertDialog, {
          props: {
            defaultOpen: true,
            loadingIcon: 'refresh',
            onConfirm: () => new Promise(() => {}),
          },
        })
        await expect.poll(() => one(CONFIRM)).not.toBeNull()
        await userEvent.click(one(CONFIRM)!)
        await expect.poll(() => one(LOADING_ICON)).not.toBeNull()
      })

      it('the confirm button shows the refresh icon, spinning, in place of the spinner', async () => {
        expect(one(LOADING_ICON)!.innerHTML).toBe(await iconMarkup('refresh'))
        expect(one(LOADING_ICON)).toHaveClass('animate-spin')
      })
    })

    describe('the action resolves', () => {
      const onOpenChange = vi.fn()

      beforeEach(async () => {
        onOpenChange.mockClear()
        let resolve!: () => void
        const promise = new Promise<void>((done) => (resolve = done))
        await render(AlertDialog, {
          props: { defaultOpen: true, onConfirm: () => promise, onOpenChange },
        })
        await expect.poll(() => one(CONFIRM)).not.toBeNull()
        await userEvent.click(one(CONFIRM)!)
        await expect.poll(() => one(CONFIRM)!.hasAttribute('data-pending')).toBe(true)
        resolve()
      })

      it('the dialog closes with the return value confirm', async () => {
        await expect.poll(() => one(DIALOG)).toBeNull()
        expect(onOpenChange).toHaveBeenCalledWith(
          false,
          expect.objectContaining({ returnValue: 'confirm' }),
        )
      })
    })

    describe('the action rejects', () => {
      beforeEach(async () => {
        vi.spyOn(console, 'warn').mockImplementation(() => {})
        vi.spyOn(console, 'error').mockImplementation(() => {})
        let reject!: (error: Error) => void
        const promise = new Promise<void>((_, fail) => (reject = fail))
        await render(AlertDialog, { props: { defaultOpen: true, onConfirm: () => promise } })
        await expect.poll(() => one(CONFIRM)).not.toBeNull()
        await userEvent.click(one(CONFIRM)!)
        await expect.poll(() => one(CONFIRM)!.hasAttribute('data-pending')).toBe(true)
        reject(new Error('failed'))
        await expect.poll(() => one(CONFIRM)!.hasAttribute('data-pending')).toBe(false)
      })

      afterEach(() => {
        vi.restoreAllMocks()
      })

      it('the dialog stays open, and nothing is pending', () => {
        expect(one(DIALOG)).not.toBeNull()
        expect(one(CONFIRM)).not.toHaveAttribute('aria-busy', 'true')
        expect(one(LOADING_ICON)).toBeNull()
        for (const button of [one(CANCEL)!, one(CONFIRM)!]) {
          expect(button).not.toHaveAttribute('aria-disabled', 'true')
          expect(button).not.toHaveAttribute('data-disabled')
        }
      })
    })

    describe('Escape while pending', () => {
      const onDismissAttempt = vi.fn()

      beforeEach(async () => {
        onDismissAttempt.mockClear()
        await render(AlertDialog, {
          props: { defaultOpen: true, onConfirm: () => new Promise(() => {}), onDismissAttempt },
        })
        await expect.poll(() => one(CONFIRM)).not.toBeNull()
        await userEvent.click(one(CONFIRM)!)
        await expect.poll(() => one(CONFIRM)!.hasAttribute('data-pending')).toBe(true)
        await userEvent.keyboard('{Escape}')
      })

      it('the dialog stays open, and emits dismissAttempt with reason escape-key', async () => {
        await expect
          .poll(() => onDismissAttempt)
          .toHaveBeenCalledWith(expect.objectContaining({ reason: 'escape-key' }))
        expect(one(DIALOG)).not.toBeNull()
      })
    })

    describe('with pendingAnnouncement', () => {
      beforeEach(async () => {
        await render(AlertDialog, {
          props: {
            defaultOpen: true,
            pendingAnnouncement: 'Deleting project',
            onConfirm: () => new Promise(() => {}),
          },
        })
        await expect.poll(() => one(CONFIRM)).not.toBeNull()
        await userEvent.click(one(CONFIRM)!)
      })

      it('screen readers hear Deleting project', async () => {
        await expect.poll(announced, { timeout: 3000 }).toContain('Deleting project')
      })
    })

    describe('with onConfirm returning nothing', () => {
      const onConfirm = vi.fn()

      beforeEach(async () => {
        onConfirm.mockClear()
        await render(AlertDialog, { props: { defaultOpen: true, onConfirm } })
        await expect.poll(() => one(CONFIRM)).not.toBeNull()
        await userEvent.click(one(CONFIRM)!)
      })

      it('the dialog closes right away', async () => {
        expect(onConfirm).toHaveBeenCalledOnce()
        await expect.poll(() => one(DIALOG)).toBeNull()
      })
    })
  })

  describe('Prop open', () => {
    describe('with open', () => {
      beforeEach(async () => {
        await render(AlertDialog, { props: { open: true } })
        await expect.poll(() => one(DIALOG)).not.toBeNull()
      })

      it('the backdrop and the dialog render', () => {
        expect(one(BACKDROP)).not.toBeNull()
        expect(one(DIALOG)).not.toBeNull()
      })
    })

    describe('without open', () => {
      beforeEach(async () => {
        await render(AlertDialog, { props: { open: false } })
      })

      it('neither the backdrop nor the dialog render', () => {
        expect(one(BACKDROP)).toBeNull()
        expect(one(DIALOG)).toBeNull()
      })
    })

    describe('opening and closing update open', () => {
      const onUpdateOpen = vi.fn()

      beforeEach(async () => {
        onUpdateOpen.mockClear()
        await render(() => (
          <AlertDialog onUpdate:open={onUpdateOpen}>
            <Button label="Delete" />
          </AlertDialog>
        ))
        await userEvent.click(one(TRIGGER)!)
        await expect.poll(() => one(CANCEL)).not.toBeNull()
        await userEvent.click(one(CANCEL)!)
        await expect.poll(() => one(DIALOG)).toBeNull()
      })

      it('emits update:open with true, then with false', () => {
        expect(onUpdateOpen.mock.calls).toEqual([[true], [false]])
      })
    })
  })

  describe('Prop defaultOpen', () => {
    describe('with defaultOpen', () => {
      beforeEach(async () => {
        await render(AlertDialog, { props: { defaultOpen: true } })
      })

      it('the dialog is open on mount', async () => {
        await expect.poll(() => one(DIALOG)).not.toBeNull()
        expect(one(DIALOG)).toHaveAttribute('data-open')
      })
    })

    describe('without defaultOpen', () => {
      beforeEach(async () => {
        await render(AlertDialog)
      })

      it('the dialog is closed on mount', () => {
        expect(one(DIALOG)).toBeNull()
      })
    })
  })

  describe('Prop dismissible', () => {
    describe('Escape closes it', () => {
      it.each([
        ['true', true],
        ['not given', undefined],
      ])(
        'the dialog closes, emitting openChange with reason escape-key and no returnValue, when dismissible is %s',
        async (_, dismissible) => {
          const onOpenChange = vi.fn()
          await render(AlertDialog, { props: { defaultOpen: true, dismissible, onOpenChange } })
          await expect.poll(() => one(DIALOG)).not.toBeNull()
          await userEvent.keyboard('{Escape}')
          await expect.poll(() => one(DIALOG)).toBeNull()
          const [open, details] = onOpenChange.mock.lastCall!
          expect(open).toBe(false)
          expect(details.reason).toBe('escape-key')
          expect(details.returnValue).toBeUndefined()
        },
      )
    })

    describe('without dismissible', () => {
      const onDismissAttempt = vi.fn()

      beforeEach(async () => {
        onDismissAttempt.mockClear()
        await render(AlertDialog, {
          props: { defaultOpen: true, dismissible: false, onDismissAttempt },
        })
        await expect.poll(() => one(DIALOG)).not.toBeNull()
        await userEvent.keyboard('{Escape}')
      })

      it('the dialog stays open, and emits dismissAttempt with reason escape-key', async () => {
        await expect
          .poll(() => onDismissAttempt)
          .toHaveBeenCalledWith(expect.objectContaining({ reason: 'escape-key' }))
        expect(one(DIALOG)).not.toBeNull()
      })
    })

    describe('without dismissible, the buttons and the expose still close it', () => {
      const expose = ref<InstanceType<typeof AlertDialog>>()

      beforeEach(async () => {
        await render(() => <AlertDialog ref={expose} defaultOpen dismissible={false} />)
        await expect.poll(() => one(DIALOG)).not.toBeNull()
      })

      it('the dialog closes when the user presses the cancel button', async () => {
        await userEvent.click(one(CANCEL)!)
        await expect.poll(() => one(DIALOG)).toBeNull()
      })

      it('the dialog closes when close() of the expose is called', async () => {
        expose.value!.close()
        await expect.poll(() => one(DIALOG)).toBeNull()
      })
    })
  })

  describe('Prop disabled', () => {
    describe('with disabled', () => {
      const disabled: boolean[] = []

      beforeEach(async () => {
        disabled.length = 0
        await render(() => (
          <AlertDialog disabled>
            {{
              default: (state: { disabled: boolean }) => {
                disabled.push(state.disabled)
                return <Button label="Delete" />
              },
            }}
          </AlertDialog>
        ))
        await userEvent.click(one(TRIGGER)!, { force: true })
        await new Promise((resolve) => setTimeout(resolve, 100))
      })

      it('the dialog stays closed', () => {
        expect(one(DIALOG)).toBeNull()
      })

      it('the default slot receives disabled true', () => {
        expect(disabled.at(-1)).toBe(true)
      })
    })

    describe('with disabled and shortcut', () => {
      beforeEach(async () => {
        await render(() => (
          <AlertDialog disabled shortcut="mod+shift+d">
            <Button label="Delete" />
          </AlertDialog>
        ))
        await userEvent.keyboard('{ControlOrMeta>}{Shift>}d{/Shift}{/ControlOrMeta}')
        await new Promise((resolve) => setTimeout(resolve, 100))
      })

      it('the dialog stays closed', () => {
        expect(one(DIALOG)).toBeNull()
      })
    })

    describe('with disabled, the expose and open still open it', () => {
      it('the dialog opens when open() of the expose is called', async () => {
        const expose = ref<InstanceType<typeof AlertDialog>>()
        await render(() => <AlertDialog ref={expose} disabled />)
        void expose.value!.open()
        await expect.poll(() => one(DIALOG)).not.toBeNull()
      })

      it('the dialog opens when open is true', async () => {
        await render(AlertDialog, { props: { disabled: true, open: true } })
        await expect.poll(() => one(DIALOG)).not.toBeNull()
      })
    })
  })

  describe('Prop shortcut', () => {
    const shortcut = 'mod+shift+d'

    describe('with shortcut', () => {
      beforeEach(async () => {
        await render(() => (
          <AlertDialog shortcut={shortcut}>
            <Button label="Delete" />
          </AlertDialog>
        ))
      })

      it('the trigger announces it', () => {
        expect(one(TRIGGER)!.getAttribute('aria-keyshortcuts')).toMatch(
          /^(Control|Meta)\+Shift\+D$/i,
        )
      })
    })

    describe('pressing the shortcut opens it', () => {
      beforeEach(async () => {
        await render(() => (
          <AlertDialog shortcut={shortcut}>
            <Button label="Delete" />
          </AlertDialog>
        ))
        await userEvent.keyboard('{ControlOrMeta>}{Shift>}d{/Shift}{/ControlOrMeta}')
      })

      it('the dialog opens', async () => {
        await expect.poll(() => one(DIALOG)).not.toBeNull()
      })
    })

    describe('with shortcut and default slot', () => {
      const received: string[] = []

      beforeEach(async () => {
        received.length = 0
        await render(() => (
          <AlertDialog shortcut={shortcut}>
            {{
              default: (state: { shortcut: string }) => {
                received.push(state.shortcut)
                return <Button label="Delete" />
              },
            }}
          </AlertDialog>
        ))
      })

      it('the slot receives shortcut formatted for the platform, as a Kbd shows it', async () => {
        expect(received.at(-1)).toBe(await kbdText(shortcut))
      })
    })

    describe('without shortcut', () => {
      const received: string[] = []

      beforeEach(async () => {
        received.length = 0
        await render(() => (
          <AlertDialog>
            {{
              default: (state: { shortcut: string }) => {
                received.push(state.shortcut)
                return <Button label="Delete" />
              },
            }}
          </AlertDialog>
        ))
      })

      it('the slot receives shortcut as an empty string', () => {
        expect(received.at(-1)).toBe('')
      })
    })
  })

  describe('Prop container', () => {
    describe('with container', () => {
      const container = document.createElement('div')

      beforeEach(async () => {
        document.body.append(container)
        await render(AlertDialog, { props: { defaultOpen: true, container } })
        await expect.poll(() => one(DIALOG)).not.toBeNull()
      })

      afterEach(() => {
        container.remove()
      })

      it('the backdrop and the dialog are inside that element', () => {
        expect(container).toContainElement(one(BACKDROP) as HTMLElement)
        expect(container).toContainElement(one(DIALOG) as HTMLElement)
      })
    })

    describe('without container', () => {
      let where: HTMLElement

      beforeEach(async () => {
        where = (await render(AlertDialog, { props: { defaultOpen: true } })).container
        await expect.poll(() => one(DIALOG)).not.toBeNull()
      })

      it('the backdrop and the dialog render in place, where the alert dialog is', () => {
        expect(where).toContainElement(one(BACKDROP) as HTMLElement)
        expect(where).toContainElement(one(DIALOG) as HTMLElement)
      })
    })
  })

  describe('Prop initialFocus', () => {
    describe('with initialFocus auto', () => {
      it.each([
        ['auto', 'auto' as const],
        ['not given', undefined],
      ])('focus is on the cancel button when initialFocus is %s', async (_, initialFocus) => {
        await render(AlertDialog, { props: { defaultOpen: true, initialFocus } })
        await expect.poll(() => focused(CANCEL)).toBe(true)
      })
    })

    describe('with initialFocus auto and cancelButton false', () => {
      beforeEach(async () => {
        await render(AlertDialog, {
          props: { defaultOpen: true, initialFocus: 'auto', cancelButton: false },
        })
      })

      it('focus is on the confirm button', async () => {
        await expect.poll(() => focused(CONFIRM)).toBe(true)
      })
    })

    describe('with initialFocus content', () => {
      beforeEach(async () => {
        await render(AlertDialog, { props: { defaultOpen: true, initialFocus: 'content' } })
      })

      it('focus is on the dialog', async () => {
        await expect.poll(() => focused(DIALOG)).toBe(true)
      })
    })

    describe('with initialFocus none', () => {
      beforeEach(async () => {
        await render(AlertDialog, { props: { defaultOpen: true, initialFocus: 'none' } })
      })

      it('focus is on the cancel button, as with auto', async () => {
        await expect.poll(() => focused(CANCEL)).toBe(true)
      })
    })

    describe('with initialFocus selector', () => {
      beforeEach(async () => {
        await render(() => (
          <AlertDialog defaultOpen initialFocus="#project-name">
            {{ content: () => <input id="project-name" aria-label="Project name" /> }}
          </AlertDialog>
        ))
      })

      it('focus is on that element', async () => {
        await expect.poll(() => document.activeElement?.id).toBe('project-name')
      })
    })
  })

  describe('Prop finalFocus', () => {
    describe('with finalFocus trigger', () => {
      it.each([
        ['trigger', 'trigger' as const],
        ['not given', undefined],
      ])('focus is back on the trigger when finalFocus is %s', async (_, finalFocus) => {
        await render(() => (
          <AlertDialog finalFocus={finalFocus}>
            <Button label="Delete" />
          </AlertDialog>
        ))
        await userEvent.click(one(TRIGGER)!)
        await expect.poll(() => focused(CANCEL)).toBe(true)
        await userEvent.click(one(CANCEL)!)
        await expect.poll(() => one(DIALOG)).toBeNull()
        await expect.poll(() => focused(TRIGGER)).toBe(true)
      })
    })

    describe('with finalFocus none', () => {
      beforeEach(async () => {
        await render(() => (
          <AlertDialog finalFocus="none">
            <Button label="Delete" />
          </AlertDialog>
        ))
        await userEvent.click(one(TRIGGER)!)
        await expect.poll(() => focused(CANCEL)).toBe(true)
        await userEvent.click(one(CANCEL)!)
        await expect.poll(() => one(DIALOG)).toBeNull()
        await new Promise((resolve) => setTimeout(resolve, 100))
      })

      it('focus does not go back to the trigger', () => {
        expect(focused(TRIGGER)).toBe(false)
      })
    })

    describe('with finalFocus selector', () => {
      beforeEach(async () => {
        await render(() => (
          <div>
            <AlertDialog defaultOpen finalFocus="#final-focus" />
            <input id="final-focus" aria-label="Project name" />
          </div>
        ))
        await expect.poll(() => focused(CANCEL)).toBe(true)
        await userEvent.click(one(CANCEL)!)
        await expect.poll(() => one(DIALOG)).toBeNull()
      })

      it('focus is on that element', async () => {
        await expect.poll(() => document.activeElement?.id).toBe('final-focus')
      })
    })
  })

  describe('Prop keepMounted', () => {
    describe('with keepMounted', () => {
      beforeEach(async () => {
        await render(AlertDialog, { props: { keepMounted: true } })
        await expect.poll(() => one(DIALOG)).not.toBeNull()
      })

      it('the backdrop and the dialog render hidden and marked as closed', () => {
        for (const node of [one(BACKDROP)!, one(DIALOG)!]) {
          expect(node).toHaveAttribute('hidden')
          expect(node).toHaveAttribute('data-closed')
        }
      })
    })

    describe('without keepMounted', () => {
      it.each([
        ['false', false],
        ['not given', undefined],
      ])(
        'the backdrop and the dialog leave the page when keepMounted is %s',
        async (_, keepMounted) => {
          await render(AlertDialog, { props: { defaultOpen: true, keepMounted } })
          await expect.poll(() => one(CANCEL)).not.toBeNull()
          await userEvent.click(one(CANCEL)!)
          await expect.poll(() => one(DIALOG)).toBeNull()
          expect(one(BACKDROP)).toBeNull()
        },
      )
    })
  })

  describe('Prop inline', () => {
    describe('without inline', () => {
      it.each([
        ['false', false],
        ['not given', undefined],
      ])(
        'the backdrop and the dialog are fixed to the screen, in the top layer above the whole page, when inline is %s',
        async (_, inline) => {
          await render(AlertDialog, { props: { defaultOpen: true, inline } })
          await expect.poll(() => one(DIALOG)).not.toBeNull()
          for (const node of [one(BACKDROP)!, one(DIALOG)!]) {
            expect(node).toHaveClass('fixed')
            expect(node.matches(':popover-open')).toBe(true)
          }
        },
      )
    })

    describe('with inline', () => {
      beforeEach(async () => {
        await render(() => (
          <div>
            <button data-testid="outside">Outside</button>
            <div data-testid="box" style="position: relative; width: 640px; height: 480px">
              <AlertDialog defaultOpen inline />
            </div>
          </div>
        ))
        await expect.poll(() => one(DIALOG)).not.toBeNull()
      })

      it('the backdrop and the dialog stay in the page flow, positioned against that box, so the backdrop covers the box and the dialog is centered in it', () => {
        const box = one('[data-testid="box"]')!.getBoundingClientRect()
        const backdrop = one(BACKDROP)!.getBoundingClientRect()
        const dialog = one(DIALOG)!.getBoundingClientRect()
        for (const node of [one(BACKDROP)!, one(DIALOG)!]) {
          expect(node).toHaveClass('absolute')
          expect(node.matches(':popover-open')).toBe(false)
        }
        expect(backdrop.toJSON()).toEqual(box.toJSON())
        expect(dialog.left + dialog.width / 2).toBeCloseTo(box.left + box.width / 2, 0)
        expect(dialog.top + dialog.height / 2).toBeCloseTo(box.top + box.height / 2, 0)
      })

      it('focus is on the cancel button, and the rest of the page is inert', async () => {
        await expect.poll(() => focused(CANCEL)).toBe(true)
        expect(one('[data-testid="outside"]')!.closest('[inert]')).not.toBeNull()
      })
    })
  })
})
