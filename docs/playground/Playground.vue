<script setup lang="ts">
import { ref } from 'vue'
import { AspectRatio, Button, Icon, Marker, markerVariantNames } from '@nono/ui'

const loading = ref(true)
const pressed = ref(0)

const ratios = [
  { title: 'not given', ratio: undefined },
  { title: '1', ratio: 1 },
  { title: '16 / 9', ratio: 16 / 9 },
  { title: '9 / 16', ratio: 9 / 16 },
  { title: '0, looks like 1', ratio: 0 },
]
const longWord = 'summary_of_the_conversation_before_compaction'
</script>

<template>
  <main
    class="docs-preview mx-auto flex max-w-6xl flex-col gap-12 p-8 text-foreground [&_h2]:text-lg [&_h2]:font-semibold [&_h3]:text-sm [&_h3]:text-muted-foreground [&_section]:flex [&_section]:flex-col [&_section]:gap-4"
  >
    <h1 class="text-2xl font-semibold">Marker</h1>

    <section>
      <h2>variant</h2>
      <div class="grid items-start gap-8 md:grid-cols-2 xl:grid-cols-3">
        <div v-for="variant in markerVariantNames" :key="variant" class="flex flex-col gap-2">
          <h3>{{ variant }}</h3>
          <Marker :variant="variant" icon="check" label="Read the files" />
          <Marker
            :variant="variant"
            icon="search"
            label="Reviewed every file related to this change, one by one, before it was merged"
          />
        </div>
      </div>
    </section>

    <section>
      <h2>loading: do the icon, the shimmer and the role follow?</h2>
      <Button
        size="sm"
        variant="outline"
        class="w-fit"
        :label="loading ? 'Finish' : 'Start'"
        @click="loading = !loading"
      />
      <div class="grid items-start gap-8 md:grid-cols-2 xl:grid-cols-3">
        <div class="flex flex-col gap-2">
          <h3>with icon</h3>
          <Marker :loading="loading" icon="check" label="Running tests" />
        </div>
        <div class="flex flex-col gap-2">
          <h3>loadingIcon</h3>
          <Marker :loading="loading" loading-icon="search" label="Searching the files" />
        </div>
        <div class="flex flex-col gap-2">
          <h3>loading slot</h3>
          <Marker :loading="loading" icon="check" label="Uploading">
            <template #loading><span class="text-xs">40%</span></template>
          </Marker>
        </div>
      </div>
    </section>

    <section>
      <h2>as</h2>
      <div class="grid items-start gap-8 md:grid-cols-2 xl:grid-cols-3">
        <div class="flex flex-col gap-2">
          <h3>button: pressed {{ pressed }} times</h3>
          <Marker as="button" icon="fileText" label="Open the file" @click="pressed++" />
        </div>
        <div class="flex flex-col gap-2">
          <h3>disabled button</h3>
          <Marker as="button" disabled icon="fileText" label="Open the file" />
        </div>
        <div class="flex flex-col gap-2">
          <h3>link</h3>
          <Marker as="a" href="#pull-request" icon="fileText" label="Open the pull request" />
        </div>
        <div class="flex flex-col gap-2">
          <h3>link without href</h3>
          <Marker as="a" icon="fileText" label="Open the pull request" />
        </div>
      </div>
    </section>

    <section>
      <h2>content</h2>
      <div class="grid items-start gap-8 md:grid-cols-2 xl:grid-cols-3">
        <div class="flex flex-col gap-2">
          <h3>long word, in a narrow row</h3>
          <div class="flex w-48 gap-2 border border-dashed p-2">
            <Marker icon="check" :label="longWord" />
            <span class="shrink-0 text-sm">12:04</span>
          </div>
        </div>
        <div class="flex flex-col gap-2">
          <h3>icon and label slots</h3>
          <Marker>
            <template #icon><Icon name="heart" size="sm" /></template>
            <template #label>Saved by <b>Ada</b></template>
          </Marker>
        </div>
        <div class="flex flex-col gap-2">
          <h3>icon only</h3>
          <Marker icon="check" />
        </div>
      </div>
    </section>

    <h1 class="text-2xl font-semibold">AspectRatio</h1>

    <section>
      <h2>ratio</h2>
      <div class="flex flex-wrap items-start gap-8">
        <div v-for="{ title, ratio } in ratios" :key="title" class="flex w-40 flex-col gap-2">
          <h3>{{ title }}</h3>
          <AspectRatio :ratio="ratio" class="bg-muted" />
        </div>
      </div>
    </section>

    <section>
      <h2>content, all 16 / 9</h2>
      <div class="flex flex-wrap items-start gap-8">
        <div class="flex w-40 flex-col gap-2">
          <h3>fills the box</h3>
          <AspectRatio :ratio="16 / 9" class="bg-muted">
            <div class="absolute inset-0 flex items-center justify-center text-sm">Map</div>
          </AspectRatio>
        </div>
        <div class="flex w-40 flex-col gap-2 pb-16">
          <h3>taller: it overflows</h3>
          <AspectRatio :ratio="16 / 9" class="bg-muted">
            <div class="h-32 w-12 border border-dashed" />
          </AspectRatio>
        </div>
        <div class="flex w-40 flex-col gap-2">
          <h3>in a column with no room: it keeps its ratio</h3>
          <div class="mb-16 flex h-32 flex-col border border-dashed">
            <AspectRatio :ratio="16 / 9" class="bg-muted" />
            <div class="h-24 shrink-0 text-sm">Text that does not shrink</div>
          </div>
        </div>
      </div>
    </section>
  </main>
</template>
