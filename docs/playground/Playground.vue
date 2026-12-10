<script setup lang="ts">
import { nextTick, onMounted, reactive, ref, useTemplateRef, watch } from 'vue'
import { Button, Icon, iconSizes, Status, statusSizes, themeColors } from '@nono/ui'
import { dark } from '@docs/components/useDocsTheme'

const cases = [
  { name: 'Nothing', attrs: {}, ui: {} },
  { name: 'aria-label', attrs: { 'aria-label': 'Online' }, ui: {} },
  { name: 'aria-labelledby', attrs: { 'aria-labelledby': 'playground-label' }, ui: {} },
  { name: 'aria-label in ui.root', attrs: {}, ui: { 'aria-label': 'Online' } },
  {
    name: 'aria-label in both, ui.root wins',
    attrs: { 'aria-label': 'From attrs' },
    ui: { 'aria-label': 'From ui.root' },
  },
  {
    name: 'role and aria-hidden in ui.root, ignored',
    attrs: {},
    ui: { role: 'button', 'aria-hidden': 'false' },
  },
  { name: 'role in attrs, no label', attrs: { role: 'button' }, ui: {} },
  {
    name: 'aria-label and aria-hidden in attrs',
    attrs: { 'aria-label': 'Online', 'aria-hidden': 'true' },
    ui: {},
  },
] as const

const components = ['icon', 'status'] as const
const shown = ['role', 'aria-hidden', 'aria-label', 'aria-labelledby']

const label = ref('Online')
const page = useTemplateRef('page')
const rendered = reactive<Record<string, string>>({})

function readAttributes() {
  for (const cell of page.value?.querySelectorAll<HTMLElement>('[data-case]') ?? []) {
    const element = cell.firstElementChild
    rendered[cell.dataset.case!] = shown
      .filter((name) => element?.hasAttribute(name))
      .map((name) => `${name}="${element?.getAttribute(name)}"`)
      .join(' ')
  }
}

onMounted(readAttributes)
watch(label, () => nextTick(readAttributes))
</script>

<template>
  <main ref="page" class="docs-preview mx-auto flex max-w-4xl flex-col gap-8 p-8 text-foreground">
    <header class="flex items-center justify-between">
      <h1 class="text-2xl font-semibold">Playground</h1>
      <Button variant="outline" size="sm" :label="dark ? 'Light' : 'Dark'" @click="dark = !dark" />
    </header>

    <section class="flex flex-col gap-3">
      <h2 class="font-medium">Label typed live</h2>
      <label class="flex items-center gap-2 text-sm">
        aria-label
        <input v-model="label" class="rounded-md border border-border bg-transparent px-2 py-1" />
      </label>
      <div v-for="component in components" :key="component" class="flex items-center gap-3">
        <span class="flex w-8 justify-center" :data-case="`live-${component}`">
          <Icon v-if="component === 'icon'" name="check" :aria-label="label || undefined" />
          <Status v-else size="xl" color="success" :aria-label="label || undefined" />
        </span>
        <code class="text-xs">{{ rendered[`live-${component}`] }}</code>
      </div>
    </section>

    <section v-for="component in components" :key="component" class="flex flex-col gap-3">
      <h2 class="font-medium">{{ component === 'icon' ? 'Icon' : 'Status' }}: attributes</h2>
      <div
        v-for="(item, index) in cases"
        :key="item.name"
        class="flex items-center gap-3 border-b border-border pb-2"
      >
        <span class="flex w-8 justify-center" :data-case="`${component}-${index}`">
          <Icon
            v-if="component === 'icon'"
            name="check"
            v-bind="item.attrs"
            :ui="{ root: () => item.ui }"
          />
          <Status
            v-else
            size="xl"
            color="success"
            v-bind="item.attrs"
            :ui="{ root: () => item.ui }"
          />
        </span>
        <span class="w-72 text-sm">{{ item.name }}</span>
        <code class="text-xs">{{ rendered[`${component}-${index}`] }}</code>
      </div>
    </section>
    <span id="playground-label" class="text-sm text-muted-foreground">
      Text that aria-labelledby points to
    </span>

    <section class="flex flex-col gap-3">
      <h2 class="font-medium">Icon: size, color and stroke</h2>
      <div class="flex items-center gap-4">
        <Icon v-for="size in iconSizes" :key="size" name="check" :size="size" />
      </div>
      <div class="flex items-center gap-4">
        <Icon v-for="color in themeColors" :key="color" name="check" :color="color" />
      </div>
      <div class="flex items-center gap-4">
        <Icon v-for="stroke in [1, 1.5, 2, 3]" :key="stroke" name="check" :stroke="stroke" />
      </div>
    </section>

    <section class="flex flex-col gap-3">
      <h2 class="font-medium">Status: size, color, pulse and icon</h2>
      <div class="flex items-center gap-4">
        <Status v-for="size in statusSizes" :key="size" :size="size" />
      </div>
      <div class="flex items-center gap-4">
        <Status v-for="color in themeColors" :key="color" :color="color" size="xl" />
      </div>
      <div class="flex items-center gap-4">
        <Status color="success" size="xl" pulse />
        <Status color="success" size="xl" icon="check" />
        <Status color="error" size="xl" icon="x" pulse />
      </div>
    </section>
  </main>
</template>
