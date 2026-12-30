<script setup lang="ts">
import { ref } from 'vue'
import {
  Alert,
  alertVariantNames,
  Button,
  Status,
  themeColors,
  type AlertVariant,
  type IconName,
} from '@nono/ui'

const icons: (IconName | '')[] = ['', 'info', 'success', 'warning', 'error']
const longLabel = 'Your report could not be saved because the connection was lost'
const longDescription =
  'We could not reach the server. Check your connection, and save the report again before you close this page.'
const longWord = 'https://example.com/reports/2026/quarterly-results-by-region-and-product'

const label = ref('Heads up!')
const description = ref('Your report is up to date.')
const icon = ref<IconName | ''>('info')
const variant = ref<AlertVariant>('soft')
const color = ref('primary')
const closable = ref(true)
const alert = ref<InstanceType<typeof Alert>>()
const lastChange = ref('none')
</script>

<template>
  <main
    class="docs-preview mx-auto flex max-w-4xl flex-col gap-10 p-8 text-foreground [&_h2]:text-lg [&_h2]:font-semibold [&_h3]:text-sm [&_h3]:text-muted-foreground [&_section]:flex [&_section]:flex-col [&_section]:gap-4"
  >
    <h1 class="text-2xl font-semibold">Alert</h1>

    <section>
      <h2>props</h2>
      <div
        class="flex flex-wrap items-center gap-x-6 gap-y-3 text-sm [&_input:not([type])]:rounded [&_input:not([type])]:border [&_input:not([type])]:bg-background [&_input:not([type])]:px-2 [&_input:not([type])]:py-1 [&_label]:flex [&_label]:items-center [&_label]:gap-2 [&_select]:rounded [&_select]:border [&_select]:bg-background [&_select]:px-2 [&_select]:py-1"
      >
        <label>label <input v-model="label" /></label>
        <label>description <input v-model="description" /></label>
        <label>
          icon
          <select v-model="icon">
            <option v-for="name in icons" :key="name">{{ name }}</option>
          </select>
        </label>
        <label>
          variant
          <select v-model="variant">
            <option v-for="name in alertVariantNames" :key="name">{{ name }}</option>
          </select>
        </label>
        <label>
          color
          <select v-model="color">
            <option v-for="token in themeColors" :key="token">{{ token }}</option>
          </select>
        </label>
        <label><input v-model="closable" type="checkbox" /> closable</label>
      </div>
      <div class="rounded-lg border border-dashed p-10">
        <Alert
          ref="alert"
          :label="label"
          :description="description"
          :icon="icon || undefined"
          :variant="variant"
          :color="color"
          :closable="closable"
          @open-change="(open, { reason }) => (lastChange = `${open}, ${reason}`)"
        />
      </div>
      <div class="flex items-center gap-3 text-sm">
        <Button label="open()" size="sm" variant="outline" @click="alert?.open()" />
        <Button label="close()" size="sm" variant="outline" @click="alert?.close()" />
        <Button label="toggle()" size="sm" variant="outline" @click="alert?.toggle()" />
        <Button label="focus()" size="sm" variant="outline" @click="alert?.focus()" />
        <span>openChange: {{ lastChange }}</span>
      </div>
    </section>

    <section>
      <h2>variant and color</h2>
      <div v-for="name in alertVariantNames" :key="name" class="flex flex-col gap-3">
        <h3>{{ name }}</h3>
        <div class="grid grid-cols-3 gap-3">
          <Alert
            v-for="token in themeColors"
            :key="token"
            :label="token"
            description="Just now"
            icon="info"
            closable
            :variant="name"
            :color="token"
          />
        </div>
      </div>
    </section>

    <section>
      <h2>label, description and icon</h2>
      <div class="grid grid-cols-2 items-start gap-3">
        <Alert label="Only a label" />
        <Alert icon="info" label="Icon and label" />
        <Alert description="Only a description" />
        <Alert icon="info" description="Icon and description" />
        <Alert label="Label" description="And description" />
        <Alert icon="info" label="Icon, label" description="And description" />
      </div>
    </section>

    <section>
      <h2>long texts</h2>
      <div class="grid grid-cols-2 items-start gap-3">
        <Alert :label="longLabel" :description="longDescription" />
        <Alert icon="info" :label="longLabel" :description="longDescription" closable />
        <Alert label="A long word" :description="longWord" />
        <Alert icon="info" label="A long word" :description="longWord" closable />
      </div>
    </section>

    <section>
      <h2>closable</h2>
      <div class="grid grid-cols-2 items-start gap-3">
        <Alert label="Only a label" closable />
        <Alert label="Label" description="And description" closable />
        <Alert
          label="closeButton"
          description="Solid, neutral and small, with another icon"
          closable
          :close-button="{ icon: 'check', variant: 'solid', color: 'neutral', size: 'sm' }"
        />
        <Alert
          label="closeButton with a label"
          description="It is named Dismiss"
          closable
          :close-button="{ label: 'Dismiss' }"
        />
      </div>
    </section>

    <section>
      <h2>slots</h2>
      <div class="grid grid-cols-2 items-start gap-3">
        <Alert variant="outline" label="leading" description="A Status in place of the icon">
          <template #leading><Status color="success" pulse /></template>
        </Alert>
        <Alert variant="outline" icon="info" description="A label of your own">
          <template #label>The <u>label</u> slot</template>
        </Alert>
        <Alert variant="outline" icon="info" label="description">
          <template #description>Read the <a href="#report" class="underline">report</a></template>
        </Alert>
        <Alert
          variant="outline"
          icon="info"
          label="close"
          description="A Button of your own closes it"
          closable
        >
          <template #close><Button label="Got it" size="xs" /></template>
        </Alert>
      </div>
    </section>
  </main>
</template>
