<script setup lang="ts">
import {
  computed,
  defineComponent,
  h,
  onMounted,
  ref,
  shallowRef,
  watchEffect,
  type Component,
  type FunctionalComponent,
  type PropType,
} from 'vue'
import { RouterLink, useRoute } from 'vue-router'
import * as ui from '@nono/ui'
import type { ComponentSnapshotsConfig } from '@docs/config/component-docs'
import { docsComponentsBySlug } from '@docs/config/docs-components'
import { showcasesOf } from '@docs/snapshots/vitest'
import { renderShowcase, type ShowcaseConfig } from '@test/shared/showcases'

interface Snapshot {
  group: string
  name: string
  html?: string
  component?: Component
  config?: ShowcaseConfig
}

const modules = import.meta.glob<string>('@test/packages/components/*/__snapshots__/*.snap', {
  query: '?raw',
  import: 'default',
})

const specs = import.meta.glob<string>('@test/packages/components/*/*.spec.browser.tsx', {
  query: '?raw',
  import: 'default',
})

const specModules = import.meta.glob('@test/packages/components/*/*.spec.browser.tsx')

const kebab = (name: string) => name.replace(/(?<!^)([A-Z])/g, '-$1').toLowerCase()

const files = Object.entries(modules).map(([path, load]) => {
  const name = path.match(/__snapshots__\/([^/.]+)\./)![1]!
  const specPath = path.replace('__snapshots__/', '').replace(/\.snap$/, '')
  const loadSpecModule = specModules[specPath]

  return {
    name,
    slug: kebab(name),
    load,
    loadSpec: specs[specPath],
    loadShowcases: loadSpecModule && (() => loadSpecModule().then(() => showcasesOf(name))),
  }
})

// The section of each case, from the `// Section` comments above the top-level entries of the
// showcases list; a mapped entry spans as many cases as the exported constant it maps.
function showcaseSections(source: string, count: number): string[] {
  const constants = ui as Record<string, unknown>
  const call = source.slice(source.indexOf('snapshotShowcases('))
  const indent = call.match(/^( +)(?:\/\/ |\.\.\.|\[)/m)?.[1] ?? ''
  const list = call.slice(0, call.indexOf(`\n${indent.slice(2)}])`))
  const entry = new RegExp(`^${indent}(?:\\/\\/ (.+)|\\.\\.\\.(\\w+)\\.map\\(|\\[)`, 'gm')
  const sections: string[] = []
  let section = ''
  for (const [, comment, constant] of list.matchAll(entry)) {
    if (comment) {
      section = comment
      continue
    }
    const values = constant ? constants[constant] : [undefined]
    sections.push(...(Array.isArray(values) ? values : []).map(() => section))
  }

  return sections.length === count ? sections : Array<string>(count).fill('')
}

// The .snap file sorts its keys, so the order comes from the spec: describes and quoted case
// names as written, and cases mapped from an exported constant in that constant's order.
function specOrder(source: string): Map<string, number> {
  const constants = ui as Record<string, unknown>
  const order = new Map<string, number>()
  let group = ''
  for (const [, describe, name, constant] of source.matchAll(
    /describe\('([^']+)'|\[\s*'([^']+)',|\.\.\.(\w+)\.map\(/g,
  )) {
    if (describe) {
      group = describe
      if (!order.has(group)) order.set(group, order.size)
      continue
    }
    const values = name ? [name] : constants[constant!]
    for (const value of Array.isArray(values) ? values : []) {
      order.set(`${group} › ${value}`, order.size)
    }
  }

  return order
}

function sortBySpec(snapshots: Snapshot[], order: Map<string, number>): Snapshot[] {
  const position = (key: string) => order.get(key) ?? Number.MAX_SAFE_INTEGER

  return [...snapshots].sort(
    (a, b) =>
      position(a.group) - position(b.group) ||
      position(`${a.group} › ${a.name}`) - position(`${b.group} › ${b.name}`),
  )
}

function parse(source: string): Snapshot[] {
  const entries: Record<string, string> = {}
  new Function('exports', source)(entries)

  return Object.entries(entries).map(([key, value]) => {
    const path = key.split(' > ')

    return {
      group: path
        .slice(1, -1)
        .filter((part) => part !== 'snapshots')
        .join(' › '),
      name: path.at(-1)!.replace(/ \d+$/, ''),
      html: value.trim().replace(/^"|"$/g, '').trim(),
    }
  })
}

const route = useRoute()
const current = computed(() =>
  files.find((file) => [file.slug, file.name].includes(String(route.params.name))),
)
const defaultLayout: Required<ComponentSnapshotsConfig> = {
  cases: 'flex flex-wrap items-end gap-x-8 gap-y-6',
  preview: 'flex items-center has-[>.w-full]:w-40 has-[>.h-full]:h-10',
  live: true,
}
const layout = computed(() => ({
  ...defaultLayout,
  ...(current.value && docsComponentsBySlug[current.value.slug]?.snapshots),
}))
const snapshots = shallowRef<Snapshot[]>([])
const groups = computed(() => {
  const byGroup = new Map<string, Snapshot[]>()
  for (const snapshot of snapshots.value) {
    byGroup.set(snapshot.group, [...(byGroup.get(snapshot.group) ?? []), snapshot])
  }

  return byGroup
})

watchEffect(async () => {
  const file = current.value
  snapshots.value = []
  if (!file) return
  const showcases = layout.value.live ? await file.loadShowcases?.() : undefined
  if (current.value !== file) return
  if (showcases) {
    const { component, cases } = showcases
    const source = (await file.loadSpec?.()) ?? ''
    if (current.value !== file) return
    const sections = showcaseSections(source, cases.length)
    snapshots.value = cases.map(([name, config], index) => ({
      group: sections[index]!,
      name,
      component,
      config,
    }))
    return
  }
  const [source, spec] = await Promise.all([file.load(), file.loadSpec?.()])
  if (current.value !== file) return
  snapshots.value = sortBySpec(parse(source), specOrder(spec ?? ''))
})

const Rendered: FunctionalComponent<{ html: string }> = (props) =>
  h('div', { class: 'docs-preview', innerHTML: props.html })
Rendered.props = ['html']

const Live = defineComponent({
  props: {
    component: { type: Object as PropType<Component>, required: true },
    config: { type: Object as PropType<ShowcaseConfig>, required: true },
  },
  setup(props) {
    const root = ref<HTMLElement>()
    onMounted(() => {
      const element = root.value?.firstElementChild
      if (element) void props.config.act?.(element)
    })
    return () =>
      h('div', { ref: root, class: 'docs-preview' }, [
        renderShowcase(props.component, props.config),
      ])
  },
})
</script>

<template>
  <div class="flex flex-col gap-6 p-6">
    <nav class="flex flex-wrap gap-3 text-sm">
      <RouterLink
        v-for="file in files"
        :key="file.slug"
        :to="`/snapshots/${file.slug}`"
        class="text-muted-foreground hover:text-foreground"
        active-class="font-semibold text-foreground"
      >
        {{ file.name }}
      </RouterLink>
    </nav>
    <p v-if="!files.length" class="text-sm text-muted-foreground">
      No snapshots yet: run the tests to write them.
    </p>
    <p v-else-if="!current" class="text-sm text-muted-foreground">Pick a component.</p>
    <template v-else>
      <section v-for="[group, items] in groups" :key="group" class="flex flex-col gap-3">
        <h2 v-if="group" class="m-0 text-sm font-semibold">{{ group }}</h2>
        <div :class="layout.cases">
          <figure
            v-for="snapshot in items"
            :key="snapshot.name"
            class="m-0 flex flex-col items-start gap-2"
          >
            <figcaption class="text-xs text-muted-foreground">{{ snapshot.name }}</figcaption>
            <Live
              v-if="snapshot.component"
              :component="snapshot.component"
              :config="snapshot.config!"
              :class="layout.preview"
            />
            <Rendered v-else :html="snapshot.html!" :class="layout.preview" />
          </figure>
        </div>
      </section>
    </template>
  </div>
</template>
