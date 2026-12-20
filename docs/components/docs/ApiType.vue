<script setup lang="ts">
import { computed } from 'vue'
import { typeAnchor } from '@docs/config/component-docs'

const props = defineProps<{
  type: string
  typeLink?: string
  pre?: boolean
}>()

const parts = computed(() => {
  if (!props.typeLink) return undefined
  const target = props.typeLink.slice(1)
  const match = [...props.type.matchAll(/[A-Za-z]\w*/g)].find(
    ([word]) => typeAnchor(word) === target,
  )
  if (!match) return { before: '', linked: props.type, after: '' }
  const end = match.index + match[0].length
  return {
    before: props.type.slice(0, match.index),
    linked: match[0],
    after: props.type.slice(end),
  }
})
</script>

<template>
  <code class="rounded bg-muted px-1.5 py-0.5 text-xs" :class="pre && 'block w-max whitespace-pre'"
    ><template v-if="parts"
      >{{ parts.before
      }}<a :href="typeLink" class="text-primary underline-offset-4 hover:underline">{{
        parts.linked
      }}</a
      >{{ parts.after }}</template
    ><template v-else>{{ type }}</template></code
  >
</template>
