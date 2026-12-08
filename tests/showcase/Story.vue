<script setup lang="ts">
defineProps<{ name: string }>()
</script>

<template>
  <section :data-showcase-row="name">
    <h3>{{ name }}</h3>
    <slot />
  </section>
</template>
