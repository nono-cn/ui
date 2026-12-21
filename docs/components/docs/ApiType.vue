<script setup lang="ts">
import { computed } from 'vue'
import { typeAnchor } from '@docs/config/component-docs'

const props = defineProps<{
  type: string
  typeLink?: string | string[]
  pre?: boolean
}>()

interface Segment {
  text: string
  href?: string
}

const segments = computed<Segment[]>(() => {
  const links = [props.typeLink ?? []].flat()
  if (!links.length) return [{ text: props.type }]
  const words = [...props.type.matchAll(/[A-Za-z]\w*/g)]
  const used = new Set<number>()
  const matches = links.flatMap((href) => {
    const target = href.slice(1)
    const match =
      words.find(([word], index) => !used.has(index) && typeAnchor(word) === target) ??
      words.find(([word], index) => !used.has(index) && /^[A-Z]/.test(word))
    if (!match) return []
    used.add(words.indexOf(match))
    return [{ start: match.index, end: match.index + match[0].length, href }]
  })
  if (!matches.length) return [{ text: props.type, href: links[0] }]
  matches.sort((a, b) => a.start - b.start)
  const result: Segment[] = []
  let cursor = 0
  for (const { start, end, href } of matches) {
    if (start > cursor) result.push({ text: props.type.slice(cursor, start) })
    result.push({ text: props.type.slice(start, end), href })
    cursor = end
  }
  if (cursor < props.type.length) result.push({ text: props.type.slice(cursor) })
  return result
})
</script>

<template>
  <code class="rounded bg-muted px-1.5 py-0.5 text-xs" :class="pre && 'block w-max whitespace-pre'"
    ><template v-for="(segment, index) in segments" :key="index"
      ><a
        v-if="segment.href"
        :href="segment.href"
        class="text-blue-600 underline-offset-4 hover:underline dark:text-blue-400"
        >{{ segment.text }}</a
      ><template v-else>{{ segment.text }}</template></template
    ></code
  >
</template>
