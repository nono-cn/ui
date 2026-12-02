<script setup lang="ts">
import { computed, ref } from 'vue'
import { useRoute } from 'vue-router'
import {
  Button,
  Pagination,
  type PaginationExpose,
  type PaginationPageChangeDetails,
} from '@nono/ui'
import { dark } from '@docs/components/useDocsTheme'

const route = useRoute()
const log = ref<string[]>([])
const page = ref(3)
const pageSize = ref(10)
const total = 247
const locked = ref(false)
const fromCode = ref<PaginationExpose>()

const routePage = computed(() => Number(route.query.page ?? 1))
const first = computed(() => (page.value - 1) * pageSize.value + 1)
const last = computed(() => Math.min(page.value * pageSize.value, total))

function record(entry: string) {
  log.value = [entry, ...log.value].slice(0, 8)
}

function logChange(label: string, next: number, details: PaginationPageChangeDetails) {
  if (locked.value) details.cancel()
  record(`${label}: ${next} (${details.reason}${locked.value ? ', canceled' : ''})`)
}

function setPageSize(size: number) {
  pageSize.value = size
  page.value = 1
}
</script>

<template>
  <main class="mx-auto flex max-w-4xl flex-col gap-8 p-8 text-foreground">
    <header class="flex items-center justify-between">
      <h1 class="text-2xl font-semibold">Playground</h1>
      <Button variant="outline" size="sm" :label="dark ? 'Light' : 'Dark'" @click="dark = !dark" />
    </header>

    <section class="flex flex-col gap-3">
      <h2 class="font-medium">Controlled, with total and page size</h2>
      <div class="flex flex-wrap items-center gap-2">
        <Button
          v-for="size in [10, 25, 50]"
          :key="size"
          size="sm"
          :variant="pageSize === size ? 'solid' : 'outline'"
          :label="`${size} per page`"
          @click="setPageSize(size)"
        />
        <Button
          size="sm"
          :variant="locked ? 'solid' : 'outline'"
          color="neutral"
          :label="locked ? 'Unlock' : 'Lock (cancel changes)'"
          @click="locked = !locked"
        />
      </div>
      <p class="text-sm text-muted-foreground">
        Showing {{ first }}–{{ last }} of {{ total }} · v-model = {{ page }}
      </p>
      <Pagination
        v-model="page"
        :total="total"
        :page-size="pageSize"
        @page-change="(next, details) => logChange('controlled', next, details)"
      />
    </section>

    <section class="flex flex-col gap-3">
      <h2 class="font-medium">Router links (?page=)</h2>
      <p class="text-sm text-muted-foreground">route.query.page = {{ routePage }}</p>
      <Pagination
        :page-count="20"
        :model-value="routePage"
        :to="(target) => `?page=${target}`"
        @page-change="(next, details) => logChange('router', next, details)"
      />
    </section>

    <section class="flex flex-col gap-3">
      <h2 class="font-medium">Sizes, variants and slots</h2>
      <Pagination
        :page-count="12"
        :default-value="6"
        size="sm"
        variant="plain"
        active-variant="soft"
      />
      <Pagination
        :page-count="12"
        :default-value="6"
        size="lg"
        variant="soft"
        active-color="success"
        radius="full"
        :siblings="2"
      >
        <template #previous>Previous</template>
        <template #next>Next</template>
      </Pagination>
      <Pagination :page-count="5" :show-controls="false" active-variant="subtle" color="primary" />
      <Pagination :page-count="1" />
    </section>

    <section class="flex flex-col gap-3">
      <h2 class="font-medium">Exposed controller</h2>
      <div class="flex flex-wrap gap-2">
        <Button size="sm" variant="outline" label="first()" @click="fromCode?.first()" />
        <Button size="sm" variant="outline" label="previous()" @click="fromCode?.previous()" />
        <Button size="sm" variant="outline" label="setPage(7)" @click="fromCode?.setPage(7)" />
        <Button size="sm" variant="outline" label="next()" @click="fromCode?.next()" />
        <Button size="sm" variant="outline" label="last()" @click="fromCode?.last()" />
      </div>
      <Pagination
        ref="fromCode"
        :page-count="15"
        @page-change="(next, details) => logChange('expose', next, details)"
      />
    </section>

    <section class="flex flex-col gap-3" dir="rtl">
      <h2 class="font-medium">RTL</h2>
      <Pagination :page-count="10" :default-value="4" />
    </section>

    <section class="flex flex-col gap-2">
      <h2 class="font-medium">Log</h2>
      <ul class="flex flex-col gap-1 font-mono text-xs text-muted-foreground">
        <li v-for="(entry, index) in log" :key="index">{{ entry }}</li>
      </ul>
    </section>
  </main>
</template>
