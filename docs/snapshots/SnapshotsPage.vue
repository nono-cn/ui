<script setup lang="ts">
import { computed, h, ref, watchEffect, type FunctionalComponent } from 'vue'
import { RouterLink, useRoute } from 'vue-router'

interface Snapshot {
  group: string
  name: string
  html: string
}

const modules = import.meta.glob<string>('@/components/*/__tests__/__snapshots__/*.snap', {
  query: '?raw',
  import: 'default',
})

const kebab = (name: string) => name.replace(/(?<!^)([A-Z])/g, '-$1').toLowerCase()

const files = Object.entries(modules).map(([path, load]) => {
  const name = path.match(/__snapshots__\/([^/.]+)\./)![1]!

  return { name, slug: kebab(name), load }
})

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
      name: path.at(-1)!.replace(/^renders (.*) correctly \d+$/, '$1'),
      html: value.trim().replace(/^"|"$/g, '').trim(),
    }
  })
}

const route = useRoute()
const current = computed(() =>
  files.find((file) => [file.slug, file.name].includes(String(route.params.name))),
)
const snapshots = ref<Snapshot[]>([])
const groups = computed(() => {
  const byGroup = new Map<string, Snapshot[]>()
  for (const snapshot of snapshots.value) {
    byGroup.set(snapshot.group, [...(byGroup.get(snapshot.group) ?? []), snapshot])
  }

  return byGroup
})

watchEffect(async () => {
  snapshots.value = current.value ? parse(await current.value.load()) : []
})

const Rendered: FunctionalComponent<{ html: string }> = (props) =>
  h('div', { class: 'docs-preview', innerHTML: props.html })
Rendered.props = ['html']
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
        <div class="grid grid-cols-[repeat(auto-fill,minmax(14rem,1fr))] gap-6">
          <figure
            v-for="snapshot in items"
            :key="snapshot.name"
            class="m-0 flex flex-col items-start gap-2"
          >
            <figcaption class="text-xs text-muted-foreground">{{ snapshot.name }}</figcaption>
            <Rendered :html="snapshot.html" />
          </figure>
        </div>
      </section>
    </template>
  </div>
</template>
