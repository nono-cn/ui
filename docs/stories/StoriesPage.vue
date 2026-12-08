<script setup lang="ts">
import { computed, defineAsyncComponent, onMounted, onUnmounted, type Component } from 'vue'
import { RouterLink, useRoute } from 'vue-router'
import { watchForcedStates } from '@test/showcase/forceStates'
import { defaultViewport, viewports } from '@test/setup/viewports'
import '@test/showcase/showcase.css'

const modules = import.meta.glob<Component>('@/components/*/__tests__/*.stories.vue', {
  import: 'default',
})

const kebab = (name: string) => name.replace(/(?<!^)([A-Z])/g, '-$1').toLowerCase()

const stories = Object.entries(modules).map(([path, load]) => {
  const name = path.match(/([^/]+)\.stories\.vue$/)![1]!

  return { name, slug: kebab(name), component: defineAsyncComponent(load) }
})

const route = useRoute()
const current = computed(() => stories.find((story) => story.slug === route.params.name))

let stopForcing: (() => void) | undefined
onMounted(() => (stopForcing = watchForcedStates()))
onUnmounted(() => stopForcing?.())
</script>

<template>
  <div class="flex flex-col gap-6 p-6">
    <nav class="flex flex-wrap gap-3 text-sm">
      <RouterLink
        v-for="story in stories"
        :key="story.slug"
        :to="`/stories/${story.slug}`"
        class="text-muted-foreground hover:text-foreground"
        active-class="font-semibold text-foreground"
      >
        {{ story.name }}
      </RouterLink>
    </nav>
    <div v-if="current" class="overflow-x-auto">
      <main
        data-showcase
        class="box-border"
        :style="{ width: `${viewports[defaultViewport].width}px` }"
      >
        <component :is="current.component" />
      </main>
    </div>
    <p v-else class="text-sm text-muted-foreground">Pick a component.</p>
  </div>
</template>
