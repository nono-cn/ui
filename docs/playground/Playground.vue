<script setup lang="ts">
import { ref } from 'vue'
import { Button, Icon, Marker, markerVariantNames } from '@nono/ui'
import { dark } from '@docs/components/useDocsTheme'

const running = ref(true)
const reverts = ref(0)
</script>

<template>
  <main class="mx-auto flex max-w-4xl flex-col gap-8 p-8 text-foreground">
    <header class="flex items-center justify-between">
      <h1 class="text-2xl font-semibold">Playground</h1>
      <Button variant="outline" size="sm" :label="dark ? 'Light' : 'Dark'" @click="dark = !dark" />
    </header>

    <section class="flex flex-col gap-3">
      <h2 class="font-medium">Variants</h2>
      <div class="flex max-w-sm flex-col gap-6">
        <Marker
          v-for="variant in markerVariantNames"
          :key="variant"
          :variant="variant"
          :label="`A ${variant} marker`"
        />
      </div>
    </section>

    <section class="flex flex-col gap-3">
      <h2 class="font-medium">Icons</h2>
      <div class="flex max-w-sm flex-col gap-6">
        <Marker
          v-for="variant in markerVariantNames"
          :key="variant"
          :variant="variant"
          icon="search"
          label="Explored 4 files"
        />
      </div>
    </section>

    <section class="flex flex-col gap-3">
      <h2 class="font-medium">Loading and shimmer</h2>
      <div class="flex items-center gap-2">
        <Button
          variant="outline"
          size="sm"
          :label="running ? 'Finish' : 'Run again'"
          @click="running = !running"
        />
      </div>
      <div class="flex max-w-sm flex-col gap-6">
        <Marker
          icon="check"
          :loading="running"
          :label="running ? 'Running tests' : 'Tests passed'"
        />
        <Marker
          icon="check"
          loading-icon="star"
          :loading="running"
          :label="running ? 'Custom loadingIcon' : 'Done'"
        />
        <Marker
          variant="separator"
          :loading="running"
          :label="running ? 'Reading 4 files' : 'Read 4 files'"
        />
        <Marker role="status" label="Thinking..." :ui="{ label: () => ({ class: 'shimmer' }) }" />
      </div>
    </section>

    <section class="flex flex-col gap-3">
      <h2 class="font-medium">Links and buttons</h2>
      <div class="flex max-w-sm flex-col gap-6">
        <Marker
          as="a"
          href="#links"
          variant="separator"
          icon="fileText"
          label="View the pull request"
        />
        <Marker as="button" type="button" icon="x" @click="reverts++">
          <template #label>Revert this change ({{ reverts }})</template>
        </Marker>
        <Marker as="a" href="#links" variant="border" icon="folder" label="Open the workspace" />
      </div>
    </section>

    <section class="flex flex-col gap-3">
      <h2 class="font-medium">Label slot</h2>
      <div class="flex max-w-sm flex-col gap-6">
        <Marker variant="border" icon="star">
          <template #label> Starred by <strong class="text-foreground">Ada</strong> </template>
        </Marker>
        <Marker variant="separator">
          <template #label>
            <time datetime="2026-11-28">Today</time>
          </template>
        </Marker>
        <Marker icon="success" label="Ignored: the label slot replaces it">
          <template #label>
            <span class="flex gap-2">
              Synced 4 files
              <span class="text-xs">2 min ago</span>
            </span>
          </template>
        </Marker>
        <Marker variant="separator">
          <template #label>
            <Button variant="plain" color="neutral" size="sm" label="Load earlier messages" />
          </template>
        </Marker>
        <Marker variant="separator">
          <template #label>
            <span class="shimmer">Shimmer class in the label slot</span>
          </template>
        </Marker>
        <Marker
          as="button"
          type="button"
          variant="separator"
          label="Loading button"
          :loading="running"
        />
      </div>
    </section>

    <section class="flex flex-col gap-3">
      <h2 class="font-medium">Icon and loading slots, ui</h2>
      <div class="flex max-w-sm flex-col gap-6">
        <Marker variant="border" label="Starred by Ada">
          <template #icon>
            <Icon name="star" class="size-4 text-warning" />
          </template>
        </Marker>
        <Marker :loading="running" label="Custom loading slot">
          <template #loading>
            <span class="size-2 animate-pulse rounded-full bg-primary" />
          </template>
        </Marker>
        <Marker
          icon="info"
          :loading="running"
          label="Styled through ui"
          :ui="{
            root: () => ({ class: 'text-primary' }),
            icon: () => ({ class: 'size-10' }),
            loadingIcon: () => ({ class: 'size-10' }),
            label: () => ({ class: 'font-bold uppercase tracking-wide' }),
          }"
        />
        <Marker aria-label="Synced" icon="check" />
      </div>
    </section>
  </main>
</template>
