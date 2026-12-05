<script setup lang="ts">
defineProps<{
  type: string
  typeLink?: string
  pre?: boolean
}>()
</script>

<template>
  <a v-if="typeLink" :href="typeLink" class="text-primary underline-offset-4 hover:underline">
    <code class="rounded bg-muted px-1.5 py-0.5 text-xs">{{ type }}</code>
  </a>
  <code
    v-else
    class="rounded bg-muted px-1.5 py-0.5 text-xs"
    :class="pre && 'block w-max whitespace-pre'"
    >{{ type }}</code
  >
</template>
