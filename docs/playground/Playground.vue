<script setup lang="ts">
import { ref, useTemplateRef } from 'vue'
import {
  AlertDialog,
  Button,
  type AlertDialogOpenChangeDetails,
  type AlertDialogOpenOptions,
} from '@nono/ui'

const label = 'Delete this project?'
const description = 'This deletes the project and its files for everyone. You cannot undo it.'

const log = ref<string[]>([])

function record(entry: string) {
  log.value = [entry, ...log.value].slice(0, 12)
}

function wait(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms))
}

function recordFocus(name: string) {
  const focused = document.activeElement
  const text = focused?.textContent?.trim() || focused?.getAttribute('data-ui') || ''
  record(`${name}: focus on <${focused?.tagName.toLowerCase()}> ${text}`)
}

function logChange(name: string, open: boolean, details: AlertDialogOpenChangeDetails) {
  record(`${name}: openChange ${open} ${details.reason} ${details.returnValue ?? ''}`)
}

async function resolveLater() {
  record('resolves: confirm started')
  await wait(2000)
  record('resolves: confirm done')
}

async function failLater() {
  record('rejects: confirm started')
  await wait(1500)
  throw new Error('Could not delete the project')
}

const open = ref(false)

const answer = ref('none yet')
const imperative = useTemplateRef<InstanceType<typeof AlertDialog>>('imperative')

const withTrigger = useTemplateRef<InstanceType<typeof AlertDialog>>('withTrigger')

async function ask(options?: AlertDialogOpenOptions) {
  answer.value = 'waiting…'
  const result = await imperative.value!.open(options)
  answer.value = `${result.reason} / ${result.source} / ${result.returnValue ?? 'no value'}`
}

function askWithTimeout() {
  const controller = new AbortController()
  setTimeout(() => controller.abort(), 3000)
  return ask({ signal: controller.signal })
}

function askAborted() {
  const controller = new AbortController()
  controller.abort()
  return ask({ signal: controller.signal })
}

function closeLater() {
  setTimeout(() => imperative.value!.close({ returnValue: 'later' }), 2000)
}

function setOpenTwice() {
  record(`expose: setOpen(true) → ${imperative.value!.setOpen(true)}`)
  record(`expose: setOpen(true) again → ${imperative.value!.setOpen(true)}`)
}
</script>

<template>
  <main
    class="docs-preview mx-auto flex max-w-6xl flex-col gap-12 p-8 text-foreground [&_h2]:text-lg [&_h2]:font-semibold [&_h3]:text-sm [&_h3]:text-muted-foreground [&_section]:flex [&_section]:flex-col [&_section]:gap-4"
  >
    <h1 class="text-2xl font-semibold">AlertDialog</h1>

    <section>
      <h2>Events</h2>
      <h3>Every dialog on this page logs its emits here, newest first.</h3>
      <ol class="min-h-24 rounded-lg bg-muted p-3 font-mono text-xs">
        <li v-for="(entry, index) in log" :key="index">{{ entry }}</li>
      </ol>
    </section>

    <section>
      <h2>Header</h2>
      <div class="grid items-start gap-x-8 gap-y-6 md:grid-cols-2 xl:grid-cols-3">
        <div class="flex flex-col gap-2">
          <h3>No props: only the buttons</h3>
          <AlertDialog
            @confirm="record('bare: confirm')"
            @open-change="(isOpen, details) => logChange('bare', isOpen, details)"
          >
            <Button label="Open" variant="outline" />
          </AlertDialog>
        </div>
        <div class="flex flex-col gap-2">
          <h3>label and description</h3>
          <AlertDialog
            :label="label"
            :description="description"
            @confirm="record('header: confirm')"
            @open-change="(isOpen, details) => logChange('header', isOpen, details)"
          >
            <Button label="Open" variant="outline" />
          </AlertDialog>
        </div>
        <div class="flex flex-col gap-2">
          <h3>Only description</h3>
          <AlertDialog :description="description">
            <Button label="Open" variant="outline" />
          </AlertDialog>
        </div>
        <div class="flex flex-col gap-2">
          <h3>icon, label and description: beside it on wide screens</h3>
          <AlertDialog icon="trash2" :label="label" :description="description">
            <Button label="Open" variant="outline" />
          </AlertDialog>
        </div>
        <div class="flex flex-col gap-2">
          <h3>Only icon</h3>
          <AlertDialog icon="warning">
            <Button label="Open" variant="outline" />
          </AlertDialog>
        </div>
        <div class="flex flex-col gap-2">
          <h3>Link in the description</h3>
          <AlertDialog :label="label">
            <template #description>
              Read <a href="#">what gets deleted</a> before you go on.
            </template>
            <Button label="Open" variant="outline" />
          </AlertDialog>
        </div>
      </div>
    </section>

    <section>
      <h2>Buttons</h2>
      <div class="grid items-start gap-x-8 gap-y-6 md:grid-cols-2 xl:grid-cols-3">
        <div class="flex flex-col gap-2">
          <h3>confirmButton with the error color</h3>
          <AlertDialog
            icon="trash2"
            :label="label"
            :description="description"
            :confirm-button="{ label: 'Delete project', color: 'error' }"
          >
            <Button label="Open" variant="outline" />
          </AlertDialog>
        </div>
        <div class="flex flex-col gap-2">
          <h3>cancelButton label: stays outline and neutral</h3>
          <AlertDialog
            :label="label"
            :description="description"
            :cancel-button="{ label: 'Keep project' }"
          >
            <Button label="Open" variant="outline" />
          </AlertDialog>
        </div>
        <div class="flex flex-col gap-2">
          <h3>cancelButton false: a single answer</h3>
          <AlertDialog
            icon="info"
            label="Your trial has ended"
            description="Choose a plan to keep using your projects."
            :cancel-button="false"
            :confirm-button="{ label: 'Choose a plan', trailingIcon: 'plus' }"
          >
            <Button label="Open" variant="outline" />
          </AlertDialog>
        </div>
      </div>
    </section>

    <section>
      <h2>@confirm</h2>
      <div class="grid items-start gap-x-8 gap-y-6 md:grid-cols-2 xl:grid-cols-3">
        <div class="flex flex-col gap-2">
          <h3>Resolves after 2s: pending, then closes with confirm</h3>
          <AlertDialog
            :label="label"
            :description="description"
            :confirm-button="{ label: 'Delete project', color: 'error' }"
            pending-announcement="Deleting project"
            @confirm="resolveLater"
            @dismiss-attempt="(details) => record(`resolves: dismissAttempt ${details.reason}`)"
          >
            <Button label="Open" variant="outline" />
          </AlertDialog>
        </div>
        <div class="flex flex-col gap-2">
          <h3>Rejects after 1.5s: stays open</h3>
          <AlertDialog :label="label" :description="description" @confirm="failLater">
            <Button label="Open" variant="outline" />
          </AlertDialog>
        </div>
        <div class="flex flex-col gap-2">
          <h3>Returns nothing: closes right away</h3>
          <AlertDialog
            :label="label"
            @open-change="(isOpen, details) => logChange('sync', isOpen, details)"
            @confirm="record('sync: confirm')"
          >
            <Button label="Open" variant="outline" />
          </AlertDialog>
        </div>
      </div>
    </section>

    <section>
      <h2>Slots</h2>
      <div class="grid items-start gap-x-8 gap-y-6 md:grid-cols-2 xl:grid-cols-3">
        <div class="flex flex-col gap-2">
          <h3>content</h3>
          <AlertDialog
            label="Sign out of all devices?"
            description="You will need to sign in again on each of them."
            :confirm-button="{ label: 'Sign out' }"
            :ui="{ body: () => ({ class: 'rounded-lg bg-muted p-3' }) }"
          >
            <Button label="Open" variant="outline" />
            <template #content>Signed in on 3 devices: MacBook Pro, iPhone 15 and Chrome.</template>
          </AlertDialog>
        </div>
        <div class="flex flex-col gap-2">
          <h3>icon, label and description slots</h3>
          <AlertDialog icon="trash2">
            <Button label="Open" variant="outline" />
            <template #icon>
              <span class="flex size-10 items-center justify-center rounded-full bg-error/10">
                !
              </span>
            </template>
            <template #label>Delete <em>Website</em>?</template>
            <template #description>Its 42 files go with it.</template>
          </AlertDialog>
        </div>
        <div class="flex flex-col gap-2">
          <h3>cancel and confirm slots, with cancelButton false</h3>
          <AlertDialog
            :label="label"
            :cancel-button="false"
            @confirm="record('slots: confirm')"
            @open-change="(isOpen, details) => logChange('slots', isOpen, details)"
          >
            <Button label="Open" variant="outline" />
            <template #cancel>
              <Button label="Keep project" variant="ghost" />
            </template>
            <template #confirm>
              <Button label="Delete" color="error" />
            </template>
          </AlertDialog>
        </div>
        <div class="flex flex-col gap-2">
          <h3>close() from the content slot</h3>
          <AlertDialog
            label="Pick one"
            @confirm="record('close: confirm')"
            @open-change="(isOpen, details) => logChange('close', isOpen, details)"
          >
            <Button label="Open" variant="outline" />
            <template #content="{ close, pending }">
              <div class="flex gap-2">
                <Button size="sm" label="close('confirm')" @click="close('confirm')" />
                <Button size="sm" variant="outline" label="close()" @click="close()" />
                <span class="self-center text-xs">pending: {{ pending }}</span>
              </div>
            </template>
          </AlertDialog>
        </div>
        <div class="flex flex-col gap-2">
          <h3>Trigger slot props</h3>
          <AlertDialog :label="label" shortcut="mod+shift+k">
            <template #default="{ open: isOpen, disabled, shortcut }">
              <Button
                variant="outline"
                :label="`open: ${isOpen}, disabled: ${disabled}, shortcut: ${shortcut || '—'}`"
              />
            </template>
          </AlertDialog>
        </div>
      </div>
    </section>

    <section>
      <h2>Opening</h2>
      <div class="grid items-start gap-x-8 gap-y-6 md:grid-cols-2 xl:grid-cols-3">
        <div class="flex flex-col gap-2">
          <h3>v-model:open, without a trigger</h3>
          <label class="flex items-center gap-2 text-sm">
            <input v-model="open" type="checkbox" />
            open = {{ open }}
          </label>
          <AlertDialog
            v-model:open="open"
            :label="label"
            :description="description"
            @update:open="(value) => record(`model: update:open ${value}`)"
          />
        </div>
        <div class="flex flex-col gap-2">
          <h3>shortcut mod+shift+d</h3>
          <AlertDialog :label="label" shortcut="mod+shift+d">
            <Button label="Open" variant="outline" />
          </AlertDialog>
        </div>
        <div class="flex flex-col gap-2">
          <h3>disabled: the trigger does not open it</h3>
          <AlertDialog :label="label" disabled>
            <Button label="Open" variant="outline" />
          </AlertDialog>
        </div>
        <div class="flex flex-col gap-2">
          <h3>openChange that cancels closing with Cancel</h3>
          <AlertDialog
            label="Try to cancel"
            description="Cancel does nothing; Confirm and Escape still close it."
            @open-change="
              (isOpen, details) => {
                record(`veto: openChange ${isOpen} ${details.reason} ${details.returnValue ?? ''}`)
                if (details.returnValue === 'cancel') details.cancel()
              }
            "
            @open-change-complete="(isOpen) => record(`veto: openChangeComplete ${isOpen}`)"
          >
            <Button label="Open" variant="outline" />
          </AlertDialog>
        </div>
      </div>
    </section>

    <section>
      <h2>Expose</h2>
      <h3>Every button opens the same dialog; its buttons close it with expose options.</h3>
      <div class="flex flex-wrap gap-2">
        <Button size="sm" variant="outline" label="open()" @click="ask()" />
        <Button
          size="sm"
          variant="outline"
          label="open({ reason: 'shortcut' })"
          @click="ask({ reason: 'shortcut' })"
        />
        <Button
          size="sm"
          variant="outline"
          label="open({ signal }): aborts after 3s"
          @click="askWithTimeout"
        />
        <Button
          size="sm"
          variant="outline"
          label="open({ signal }): already aborted"
          @click="askAborted"
        />
        <Button size="sm" variant="outline" label="setOpen(true) twice" @click="setOpenTwice" />
        <Button size="sm" variant="outline" label="toggle()" @click="imperative!.toggle()" />
      </div>
      <p class="text-sm">open() resolved with: {{ answer }}</p>
      <AlertDialog
        ref="imperative"
        :label="label"
        :description="description"
        @open-change="(isOpen, details) => logChange('expose', isOpen, details)"
      >
        <template #content>
          <div class="flex flex-wrap gap-2">
            <Button
              size="sm"
              variant="outline"
              label="close({ returnValue: 'custom' })"
              @click="imperative!.close({ returnValue: 'custom' })"
            />
            <Button
              size="sm"
              variant="outline"
              label="close({ reason: 'back' })"
              @click="imperative!.close({ reason: 'back' })"
            />
            <Button size="sm" variant="outline" label="close in 2s" @click="closeLater" />
            <Button
              size="sm"
              variant="outline"
              label="isOpen()"
              @click="record(`expose: isOpen() → ${imperative!.isOpen()}`)"
            />
          </div>
        </template>
      </AlertDialog>
      <div class="flex gap-2">
        <AlertDialog ref="withTrigger" :label="label">
          <Button size="sm" label="Trigger" variant="outline" />
        </AlertDialog>
        <Button
          size="sm"
          variant="ghost"
          label="focus(): moves to Trigger"
          @click="withTrigger!.focus()"
        />
      </div>
    </section>

    <section>
      <h2>Dismissing and focus</h2>
      <div class="grid items-start gap-x-8 gap-y-6 md:grid-cols-2 xl:grid-cols-3">
        <div class="flex flex-col gap-2">
          <h3>dismissible false: Escape emits dismissAttempt</h3>
          <AlertDialog
            :label="label"
            :dismissible="false"
            @dismiss-attempt="(details) => record(`dismissible: dismissAttempt ${details.reason}`)"
          >
            <Button label="Open" variant="outline" />
          </AlertDialog>
        </div>
        <div class="flex flex-col gap-2">
          <h3>initialFocus content</h3>
          <AlertDialog :label="label" initial-focus="content">
            <Button label="Open" variant="outline" />
          </AlertDialog>
        </div>
        <div class="flex flex-col gap-2">
          <h3>initialFocus none: focuses like auto, logs where focus is once open</h3>
          <AlertDialog
            :label="label"
            initial-focus="none"
            @open-change-complete="(isOpen) => isOpen && recordFocus('none')"
          >
            <Button label="Open" variant="outline" />
          </AlertDialog>
        </div>
        <div class="flex flex-col gap-2">
          <h3>finalFocus to another element</h3>
          <AlertDialog :label="label" final-focus="#final-focus-target">
            <Button label="Open" variant="outline" />
          </AlertDialog>
          <input
            id="final-focus-target"
            placeholder="Focus lands here"
            class="h-8 rounded-md border px-2"
          />
        </div>
        <div class="flex flex-col gap-2">
          <h3>keepMounted: stays hidden in the DOM</h3>
          <AlertDialog :label="label" keep-mounted>
            <Button label="Open" variant="outline" />
          </AlertDialog>
        </div>
        <div class="flex flex-col gap-2 md:col-span-2">
          <h3>inline: inside this box, not above the page</h3>
          <div class="relative flex h-80 items-start rounded-lg border border-dashed p-3">
            <AlertDialog inline icon="trash2" :label="label" :description="description">
              <Button label="Open" variant="outline" />
            </AlertDialog>
          </div>
        </div>
        <div class="flex flex-col gap-2">
          <h3>Nested: an alert dialog from another one</h3>
          <AlertDialog label="Outer dialog" :cancel-button="false">
            <Button label="Open" variant="outline" />
            <template #content>
              <AlertDialog label="Inner dialog" description="The outer one gets data-nested-open.">
                <Button label="Open inner" size="sm" variant="outline" />
              </AlertDialog>
            </template>
          </AlertDialog>
        </div>
      </div>
    </section>
  </main>
</template>
