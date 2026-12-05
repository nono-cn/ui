<script setup lang="ts">
import { ref } from 'vue'
import { buttonSizes, buttonVariantNames, Button, Link } from '@nono/ui'
import { dark } from '@docs/components/useDocsTheme'

const colors = ['primary', 'neutral', 'info', 'success', 'warning', 'error', '#db2777']
const log = ref<string[]>([])
const disabled = ref(true)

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
      <h2 class="font-medium">Link: text links and colors</h2>
      <div class="flex flex-wrap items-center gap-4">
        <Link v-for="color in colors" :key="color" :color="color" href="#" :label="color" />
      </div>
      <p class="max-w-prose text-sm text-muted-foreground">
        Inline in a paragraph: read the
        <Link to="/components/link" label="Link docs" />
        or the
        <Link href="https://vuejs.org" label="Vue site" trailing-icon="chevronRight" />
        before you start.
      </p>
    </section>

    <section class="flex flex-col gap-3">
      <h2 class="font-medium">Link: as a button (variants and sizes)</h2>
      <div class="flex flex-wrap items-center gap-2">
        <Link
          v-for="variant in buttonVariantNames"
          :key="variant"
          :variant="variant"
          href="#"
          :label="variant"
        />
      </div>
      <div class="flex flex-wrap items-center gap-2">
        <Link
          v-for="size in buttonSizes"
          :key="size"
          :size="size"
          variant="soft"
          href="#"
          icon="plus"
          :label="size"
        />
      </div>
      <div class="flex flex-wrap items-center gap-2">
        <Link variant="outline" href="#" icon="search" square aria-label="Search" />
      </div>
      <Link variant="solid" href="#" block label="Block" />
    </section>

    <section class="flex flex-col gap-3">
      <h2 class="font-medium">Link: routing</h2>
      <p class="text-sm text-muted-foreground">
        to renders a RouterLink; href and external URLs render a plain anchor. The links to this
        page should get data-active.
      </p>
      <div class="flex flex-wrap items-center gap-4">
        <Link to="/playground" label="This page (to)" />
        <Link to="/playground" exact label="This page (exact)" />
        <Link to="/components/link" label="Link docs (to)" />
        <Link :to="{ path: '/components/button' }" label="Button docs (object to)" />
        <Link to="/components/badge" replace label="Badge docs (replace)" />
        <Link to="https://github.com" label="External to" trailing-icon="chevronRight" />
        <Link href="/components/card" label="Card docs (href, full reload)" />
        <Link to="/components/empty" external label="Forced external" />
      </div>
    </section>

    <section class="flex flex-col gap-3">
      <h2 class="font-medium">Link: disabled</h2>
      <p class="text-sm text-muted-foreground">
        A disabled link keeps its href but should not navigate, should leave the tab order and
        should set aria-disabled.
      </p>
      <div class="flex flex-wrap items-center gap-4">
        <Link
          :disabled="disabled"
          href="#disabled"
          label="Text link"
          @click="record('click: text link')"
        />
        <Link
          :disabled="disabled"
          to="/components/link"
          label="Router link"
          @click="record('click: router link')"
        />
        <Link
          :disabled="disabled"
          variant="solid"
          href="#disabled"
          label="Button link"
          @click="record('click: button link')"
        />
        <Button
          :label="disabled ? 'Enable' : 'Disable'"
          variant="outline"
          size="sm"
          @click="disabled = !disabled"
        />
      </div>
    </section>

    <section class="flex flex-col gap-3">
      <h2 class="font-medium">Link: icons, slots and attrs</h2>
      <div class="flex flex-wrap items-center gap-4">
        <Link href="#" icon="chevronLeft" label="Back" />
        <Link href="#" trailing-icon="chevronRight" label="Next" />
        <Link href="#">Default <strong>slot</strong></Link>
        <Link href="#" label="Leading slot">
          <template #leading><span aria-hidden="true">★</span></template>
        </Link>
        <Link href="https://vuejs.org" target="_blank" rel="noopener" label="target and rel" />
        <Link
          href="#"
          label="ui.label"
          :ui="{ label: () => ({ class: 'uppercase tracking-wide' }) }"
        />
      </div>
    </section>

    <section class="flex flex-col gap-2">
      <h2 class="font-medium">Log</h2>
      <ul class="flex flex-col gap-1 font-mono text-xs text-muted-foreground">
        <li v-for="(entry, index) in log" :key="index">{{ entry }}</li>
      </ul>
    </section>
  </main>
</template>
