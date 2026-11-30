<script setup lang="ts">
import { ref } from 'vue'
import { AlertDialog, Button, type AlertDialogExpose } from '@nono/ui'
import { dark } from '@docs/components/useDocsTheme'

const log = ref<string[]>([])
const open = ref(false)
const fromCode = ref<AlertDialogExpose>()
let attempts = 0

function record(entry: string) {
  log.value = [entry, ...log.value].slice(0, 6)
}

async function deleteProject() {
  await new Promise((resolve) => setTimeout(resolve, 1500))
  if (++attempts % 2) throw new Error('Network error')
}

async function ask() {
  const result = await fromCode.value?.open()
  record(`open() resolved: ${result?.returnValue ?? result?.reason}`)
}
</script>

<template>
  <main class="mx-auto flex max-w-4xl flex-col gap-8 p-8 text-foreground">
    <header class="flex items-center justify-between">
      <h1 class="text-2xl font-semibold">Playground</h1>
      <Button variant="outline" size="sm" :label="dark ? 'Light' : 'Dark'" @click="dark = !dark" />
    </header>

    <section class="flex flex-wrap gap-3">
      <AlertDialog
        label="Delete this project?"
        description="This deletes the project and its files for everyone. You cannot undo it."
        @confirm="record('basic: confirm')"
        @cancel="record('basic: cancel')"
        shortcut="mod+d"
      >
        <Button label="Basic" variant="outline" />
      </AlertDialog>

      <AlertDialog
        label="Delete this project?"
        description="It fails every other attempt, so the dialog stays open."
        icon="trash2"
        pending-announcement="Deleting project"
        :confirm-button="{ label: 'Delete project', color: 'destructive' }"
        @action="deleteProject"
        @confirm="record('async: deleted')"
      >
        <Button label="Async destructive" variant="outline" />
      </AlertDialog>

      <AlertDialog
        icon="info"
        label="Allow notifications?"
        description="We only notify you about mentions and replies."
        :cancel-button="{ label: 'Don\'t allow' }"
        :confirm-button="{ label: 'Allow' }"
        @confirm="record('notifications: allow')"
      >
        <Button label="Notifications" variant="outline" />
      </AlertDialog>

      <AlertDialog
        v-model:open="open"
        label="Unsaved changes"
        description="Escape does nothing here."
        icon="warning"
        :dismissible="false"
        @dismiss-attempt="record('dismiss attempt')"
      >
        <template #content="{ close }">
          <div class="rounded-lg bg-muted p-3">
            Custom content. <Button size="xs" variant="link" label="Close" @click="close()" />
          </div>
        </template>
      </AlertDialog>
      <Button label="v-model, not dismissible" variant="outline" @click="open = true" />

      <AlertDialog
        ref="fromCode"
        label="Opened from code"
        description="open() resolves with the button that closed it."
      >
        <template #cancel>
          <Button label="Later" variant="plain" color="neutral" />
        </template>
        <template #confirm="{ pending }">
          <Button :label="pending ? 'Saving…' : 'Now'" />
        </template>
      </AlertDialog>
      <Button label="open()" variant="outline" @click="ask" />
    </section>

    <ul class="text-sm text-muted-foreground">
      <li v-for="(entry, index) in log" :key="index">{{ entry }}</li>
    </ul>
  </main>
</template>
