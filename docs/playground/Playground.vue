<script setup lang="ts">
import { ref } from 'vue'
import { Alert, alertVariantNames, Button, type AlertExpose } from '@nono/ui'
import { dark } from '@docs/components/useDocsTheme'

const log = ref<string[]>([])
const alertColors = ['primary', 'neutral', 'info', 'success', 'warning', 'error', '#db2777']
const closedAlerts = ref(0)
const alertOpen = ref(true)
const alertFromCode = ref<AlertExpose>()
const focusAlerts = ref(0)
const emailInput = ref<HTMLInputElement>()

function record(entry: string) {
  log.value = [entry, ...log.value].slice(0, 8)
}
</script>

<template>
  <main class="mx-auto flex max-w-4xl flex-col gap-8 p-8 text-foreground">
    <header class="flex items-center justify-between">
      <h1 class="text-2xl font-semibold">Playground</h1>
      <Button variant="outline" size="sm" :label="dark ? 'Light' : 'Dark'" @click="dark = !dark" />
    </header>

    <section class="flex flex-col gap-3">
      <h2 class="font-medium">Alert: variants and colors</h2>
      <div v-for="variant in alertVariantNames" :key="variant" class="grid gap-2 sm:grid-cols-2">
        <Alert
          v-for="color in alertColors"
          :key="color"
          :variant="variant"
          :color="color"
          icon="info"
          :label="`${variant} · ${color}`"
          description="Supporting text below the label."
        />
      </div>
    </section>

    <section class="flex flex-col gap-3">
      <h2 class="font-medium">Alert: content</h2>
      <Alert label="Only a label" />
      <Alert description="Only a description, without a label or icon." />
      <Alert
        icon="success"
        color="success"
        label="Saved"
        description="Your changes are live for everyone in the workspace."
      />
      <Alert
        icon="warning"
        color="warning"
        closable
        label="A very long label that should be clamped to a single line even on wide screens and keep going"
        description="A long description wraps over several lines. The close button stays at the top, aligned with the label, while the text keeps flowing underneath it without pushing anything around."
      />
      <Alert
        icon="info"
        role="presentation"
        label="Status"
        description="Announced without interrupting."
      />
      <Alert
        icon="info"
        role="none"
        label="Not announced"
        description="role=none, for purely visual content."
      />
    </section>

    <section class="flex flex-col gap-3">
      <h2 class="font-medium">Alert: closing</h2>
      <div :key="closedAlerts" class="grid gap-2">
        <Alert
          icon="info"
          closable
          label="Closable"
          description="Fades out and emits close."
          @close="record('alert: close')"
        />
        <Alert
          icon="error"
          color="error"
          closable
          label="closeButton props"
          :close-button="{ variant: 'outline', label: 'Dismiss', icon: undefined }"
        />
        <Alert icon="info" closable label="#close slot" description="The slot replaces the X.">
          <template #close="{ close }">
            <Button label="Got it" size="xs" variant="soft" @click="close" />
          </template>
        </Alert>
      </div>
      <Button
        label="Bring them back"
        variant="outline"
        class="self-start"
        @click="closedAlerts++"
      />
    </section>

    <section class="flex flex-col gap-3">
      <h2 class="font-medium">Alert: v-model:open and expose</h2>
      <div class="flex flex-wrap gap-2">
        <Button label="Toggle v-model" variant="outline" @click="alertOpen = !alertOpen" />
        <Button label="open()" variant="outline" @click="alertFromCode?.open()" />
        <Button label="close()" variant="outline" @click="alertFromCode?.close()" />
        <Button
          label="isOpen()"
          variant="outline"
          @click="record(`alert isOpen(): ${alertFromCode?.isOpen()}`)"
        />
      </div>
      <Alert
        ref="alertFromCode"
        v-model:open="alertOpen"
        icon="info"
        closable
        label="Controlled"
        description="Closing it from the parent does not emit close; close() does."
        @close="record('alert controlled: close')"
      />
      <p class="text-sm text-muted-foreground">v-model:open = {{ alertOpen }}</p>
    </section>

    <section class="flex flex-col gap-3">
      <h2 class="font-medium">Alert: finalFocus</h2>
      <p class="text-sm text-muted-foreground">
        Tab to a close button and press Enter: focus should land where each alert says.
      </p>
      <input
        id="playground-email"
        ref="emailInput"
        class="rounded-md border px-3 py-1.5 text-sm"
        placeholder="Email"
      />
      <div :key="focusAlerts" class="grid gap-2">
        <Alert
          closable
          final-focus="#playground-email"
          label="Selector"
          description="finalFocus is #playground-email."
        />
        <Alert
          closable
          :final-focus="emailInput"
          label="Function"
          description="finalFocus returns the email input."
        />
        <Alert closable label="None" description="Focus falls back to the page." />
      </div>
      <Button label="Bring them back" variant="outline" class="self-start" @click="focusAlerts++" />
    </section>

    <section class="flex flex-col gap-2">
      <h2 class="font-medium">Log</h2>
      <ul class="flex flex-col gap-1 font-mono text-xs text-muted-foreground">
        <li v-for="(entry, index) in log" :key="index">{{ entry }}</li>
      </ul>
    </section>
  </main>
</template>
