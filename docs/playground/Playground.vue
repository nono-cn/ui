<script setup lang="ts">
import { Input } from '@nono/ui'
</script>

<template>
  <main class="docs-preview mx-auto flex max-w-4xl flex-col gap-8 p-8 text-foreground">
    <h1 class="text-2xl font-semibold">Playground</h1>
    <Input default-value="nono-ui" clearable :ui="{ root: () => ({ class: 'max-w-sm' }) }">
      <template #leading>https://</template>
      <template #trailing>.example.com</template>
    </Input>
  </main>
</template>
