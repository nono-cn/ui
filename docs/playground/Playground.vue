<script setup lang="ts">
import { ref } from 'vue'
import {
  Button,
  Dialog,
  dialogPresentations,
  FormField,
  Input,
  type DialogExpose,
  type DialogOpenChangeDetails,
  type DialogPresentation,
} from '@nono/ui'
import { dark } from '@docs/components/useDocsTheme'

const log = ref<string[]>([])
const presentation = ref<DialogPresentation>('auto')
const controlled = ref(false)
const fromCode = ref<DialogExpose>()
const name = ref('Hollis Grant')
const draft = ref('')
const saving = ref(false)

const terms = Array.from(
  { length: 30 },
  (_, index) => `${index + 1}. You keep the rights to what you upload.`,
)

function record(entry: string) {
  log.value = [entry, ...log.value].slice(0, 8)
}

function logChange(label: string, open: boolean, details: DialogOpenChangeDetails) {
  const value = details.returnValue ? `, ${details.returnValue}` : ''
  record(`${label}: ${open ? 'open' : 'close'} (${details.reason}${value})`)
}

async function save(close: (value?: string) => void) {
  saving.value = true
  await new Promise((resolve) => setTimeout(resolve, 1200))
  saving.value = false
  close('save')
}

interface Invoice {
  id: number
  customer: string
  amount: number
  status: 'pending' | 'approved' | 'rejected'
}

const invoices = ref<Invoice[]>([
  { id: 101, customer: 'Acme Corp', amount: 1250, status: 'pending' },
  { id: 102, customer: 'Globex', amount: 480, status: 'pending' },
  { id: 103, customer: 'Initech', amount: 3200, status: 'pending' },
  { id: 104, customer: 'Umbrella', amount: 760, status: 'pending' },
])
const invoiceDialog = ref<DialogExpose>()

function asInvoice(payload: unknown) {
  return payload as Invoice | undefined
}

function review(invoice: Invoice) {
  invoiceDialog.value?.open({ payload: invoice })
}

async function ask() {
  const result = await fromCode.value?.open({ payload: { id: 42, name: 'Invoice #42' } })
  record(`open() resolved: ${result?.returnValue ?? result?.reason}`)
}
</script>

<template>
  <main class="mx-auto flex max-w-4xl flex-col gap-8 p-8 text-foreground">
    <header class="flex items-center justify-between">
      <h1 class="text-2xl font-semibold">Playground</h1>
      <Button variant="outline" size="sm" :label="dark ? 'Light' : 'Dark'" @click="dark = !dark" />
    </header>

    <section class="flex flex-col gap-3">
      <h2 class="font-medium">Form with async save and presentation</h2>
      <div class="flex flex-wrap items-center gap-2">
        <Button
          v-for="value in dialogPresentations"
          :key="value"
          size="sm"
          :variant="presentation === value ? 'solid' : 'outline'"
          :label="value"
          @click="presentation = value"
        />
      </div>
      <Dialog
        label="Edit profile"
        description="Change how others see you. Save when you are done."
        :presentation="presentation"
        shortcut="mod+e"
        :pending="saving"
        @open-change="(open, details) => logChange('profile', open, details)"
      >
        <Button label="Edit profile" variant="outline" class="self-start" />
        <template #content="{ close }">
          <div class="grid gap-4">
            <FormField label="Name">
              <Input v-model="name" />
            </FormField>
            <FormField label="Username">
              <Input default-value="@hollis" />
            </FormField>

            <Button label="Cancel" variant="outline" color="neutral" @click="close('cancel')" />
            <Button label="Save" @click="save(close)" />
          </div>
        </template>
        <!-- <template #footer="{ close, presentation: shown }">
          <span class="me-auto self-center text-xs text-muted-foreground">as {{ shown }}</span>

        </template> -->
      </Dialog>
    </section>

    <section class="flex flex-col gap-3">
      <h2 class="font-medium">Icon, fullscreen and long content</h2>
      <div class="flex flex-wrap gap-2">
        <Dialog
          icon="info"
          label="Release notes"
          description="What changed in version 2.0."
          @open-change="(open, details) => logChange('icon', open, details)"
        >
          <Button label="Icon" variant="outline" />
          <template #content>Dialogs now present as sheets on small touch screens.</template>
          <template #footer="{ close }">
            <Button label="Got it" @click="close()" />
          </template>
        </Dialog>

        <Dialog
          fullscreen
          label="Editor"
          description="A long task that needs the whole screen."
          @open-change="(open, details) => logChange('fullscreen', open, details)"
        >
          <Button label="Fullscreen" variant="outline" />
          <template #content>
            <textarea
              v-model="draft"
              class="size-full min-h-64 rounded-md border p-3"
              placeholder="Write something"
            />
          </template>
          <template #footer="{ close }">
            <Button label="Done" @click="close('done')" />
          </template>
        </Dialog>

        <Dialog label="Terms of service" description="Scroll to read them all.">
          <Button label="Long content" variant="outline" />
          <template #content>
            <p v-for="term in terms" :key="term" class="mb-2">{{ term }}</p>
          </template>
          <template #footer="{ close }">
            <Button label="Accept" @click="close('accept')" />
          </template>
        </Dialog>
      </div>
    </section>

    <section class="flex flex-col gap-3">
      <h2 class="font-medium">Dismissal and modality</h2>
      <div class="flex flex-wrap gap-2">
        <Dialog
          label="Unsaved changes"
          description="Escape, outside presses and swipes do nothing. Use the buttons."
          :dismissible="false"
          @dismiss-attempt="(details) => record(`dismiss attempt: ${details.reason}`)"
        >
          <Button label="Not dismissible" variant="outline" />
          <template #footer="{ close }">
            <Button
              label="Discard"
              variant="outline"
              color="destructive"
              @click="close('discard')"
            />
            <Button label="Keep editing" @click="close()" />
          </template>
        </Dialog>

        <Dialog
          label="Non-modal"
          description="The page stays usable beside it."
          :modal="false"
          :ui="{ content: () => ({ class: 'm-0 ms-auto me-4 mt-4' }) }"
        >
          <Button label="modal=false" variant="outline" />
        </Dialog>

        <Dialog
          label="Trap focus"
          description="Tab stays inside, the page still scrolls and takes clicks."
          modal="trap-focus"
        >
          <Button label="modal=trap-focus" variant="outline" />
          <template #content>
            <Input placeholder="Focus stays in here" />
          </template>
        </Dialog>

        <Dialog
          label="Custom close button"
          description="closeButton takes Button props."
          :close-button="{ variant: 'soft', radius: 'full', size: 'xs' }"
        >
          <Button label="closeButton props" variant="outline" />
        </Dialog>

        <Dialog label="Custom close" description="The close slot replaces the X.">
          <Button label="#close slot" variant="outline" />
          <template #close>
            <Button label="Dismiss" size="xs" variant="soft" class="absolute end-4 top-4" />
          </template>
        </Dialog>
      </div>
    </section>

    <section class="flex flex-col gap-3">
      <h2 class="font-medium">List opening one dialog through its ref</h2>
      <ul class="divide-y rounded-lg border">
        <li
          v-for="invoice in invoices"
          :key="invoice.id"
          class="flex items-center gap-4 px-4 py-3 text-sm"
        >
          <span class="w-16 font-mono text-muted-foreground">#{{ invoice.id }}</span>
          <span class="flex-1 font-medium">{{ invoice.customer }}</span>
          <span class="tabular-nums">{{ invoice.amount }} €</span>
          <span class="w-20 text-xs text-muted-foreground">{{ invoice.status }}</span>
          <Button
            label="Review"
            size="sm"
            variant="outline"
            :disabled="invoice.status !== 'pending'"
            @click="review(invoice)"
          />
        </li>
      </ul>
      <Dialog ref="invoiceDialog" icon="fileText" description="Approve it to send it for payment.">
        <template #label="{ payload }">Invoice #{{ asInvoice(payload)?.id }}</template>
        <template #content="{ payload }">
          <dl v-if="asInvoice(payload)" class="grid grid-cols-[auto_1fr] gap-x-6 gap-y-2">
            <dt class="text-muted-foreground">Customer</dt>
            <dd>{{ asInvoice(payload)!.customer }}</dd>
            <dt class="text-muted-foreground">Amount</dt>
            <dd class="tabular-nums">{{ asInvoice(payload)!.amount }} €</dd>
          </dl>
        </template>
        <template #footer="{ close }">
          <Button label="Reject" variant="outline" color="neutral" @click="close('reject')" />
          <Button label="Approve" @click="close('approve')" />
        </template>
      </Dialog>
    </section>

    <section class="flex flex-col gap-3">
      <h2 class="font-medium">Nested, v-model and from code</h2>
      <div class="flex flex-wrap gap-2">
        <Dialog label="Parent" description="Open another dialog from here.">
          <Button label="Nested" variant="outline" />
          <template #footer>
            <Dialog label="Child" description="Escape closes only this one." presentation="auto">
              <Button label="Open child" />
            </Dialog>
          </template>
        </Dialog>

        <Button label="v-model:open" variant="outline" @click="controlled = true" />
        <Dialog
          v-model:open="controlled"
          label="Controlled"
          description="Opened by setting a ref."
        />

        <Button label="open() with payload" variant="outline" @click="ask" />
        <Dialog ref="fromCode" label="From code">
          <template #content="{ payload }">
            <pre class="rounded-md bg-muted p-3 text-xs">{{ payload }}</pre>
          </template>
          <template #footer="{ close }">
            <Button label="Reject" variant="outline" color="neutral" @click="close('reject')" />
            <Button label="Approve" @click="close('approve')" />
          </template>
        </Dialog>

        <Dialog label="Disabled" disabled>
          <Button label="Disabled trigger" variant="outline" />
        </Dialog>
      </div>
      <p class="text-sm text-muted-foreground">v-model:open = {{ controlled }}</p>
    </section>

    <section class="flex flex-col gap-2">
      <h2 class="font-medium">Log</h2>
      <ul class="flex flex-col gap-1 font-mono text-xs text-muted-foreground">
        <li v-for="(entry, index) in log" :key="index">{{ entry }}</li>
      </ul>
    </section>
  </main>
</template>
