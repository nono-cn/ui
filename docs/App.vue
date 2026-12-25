<script setup lang="ts">
import { ref, watchEffect } from 'vue'
import { Button } from '@nono/ui'
import Playground from '@docs/playground/Playground.vue'

const dark = ref(matchMedia('(prefers-color-scheme: dark)').matches)

watchEffect(() => {
  document.documentElement.dataset.colorScheme = dark.value ? 'dark' : 'light'
})
</script>

<template>
  <Button
    class="fixed top-4 right-4 z-10"
    size="sm"
    variant="outline"
    :label="dark ? 'Light' : 'Dark'"
    @click="dark = !dark"
  />
  <Playground />
</template>
