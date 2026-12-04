<script setup lang="ts">
import { Popover, PopoverContent, PopoverTrigger } from '@ui-sdk/vue/popover'
import { Info } from 'lucide'
import DocsIcon from '@docs/components/DocsIcon.vue'
import type { ApiTableRow } from '@docs/config/component-docs'

withDefaults(
  defineProps<{
    id?: string
    title: string
    rows: ApiTableRow[]
    showDefault?: boolean
    rowAnchors?: boolean
  }>(),
  {
    id: undefined,
    showDefault: true,
    rowAnchors: false,
  },
)

function anchor(name: string) {
  return name.replace(/(?<=[a-z0-9])[A-Z]/g, (letter) => `-${letter}`).toLowerCase()
}
</script>

<template>
  <section :id="id" class="overflow-hidden rounded-xl border bg-card text-card-foreground">
    <header class="border-b px-4 py-3 sm:px-5">
      <h3 class="font-semibold">{{ title }}</h3>
    </header>

    <div class="overflow-x-auto">
      <table class="w-full min-w-[640px] text-left text-sm">
        <thead class="bg-muted/40 text-xs tracking-wide text-muted-foreground uppercase">
          <tr>
            <th class="px-4 py-3 font-medium sm:px-5">Name</th>
            <th class="px-4 py-3 font-medium sm:px-5">Type</th>
            <th v-if="showDefault" class="px-4 py-3 font-medium sm:px-5">Default</th>
            <th class="px-4 py-3 font-medium sm:px-5">Description</th>
          </tr>
        </thead>

        <tbody class="divide-y">
          <tr
            v-for="row in rows"
            :id="rowAnchors ? anchor(row.name) : undefined"
            :key="row.name"
            class="scroll-mt-8 align-top"
          >
            <td class="px-4 py-3 font-mono text-xs whitespace-nowrap sm:px-5">
              {{ row.name }}<span v-if="row.required" class="text-destructive"> *</span>
            </td>
            <td class="px-4 py-3 sm:px-5">
              <a
                v-if="row.typeLink"
                :href="row.typeLink"
                class="text-primary underline-offset-4 hover:underline"
              >
                <code class="rounded bg-muted px-1.5 py-0.5 text-xs">{{ row.type }}</code>
              </a>
              <code
                v-else
                class="rounded bg-muted px-1.5 py-0.5 text-xs"
                :class="row.typePre && 'block w-max whitespace-pre'"
                >{{ row.type }}</code
              >
            </td>
            <td v-if="showDefault" class="px-4 py-3 text-muted-foreground sm:px-5">
              <code v-if="row.default" class="text-xs whitespace-pre">{{ row.default }}</code>
              <span v-else>—</span>
            </td>
            <td class="px-4 py-3 text-muted-foreground sm:px-5">
              <div class="flex items-start gap-1.5">
                <span>{{ row.description }}</span>
                <Popover v-if="row.info" open-on-hover>
                  <PopoverTrigger
                    :aria-label="`About ${row.name}`"
                    class="inline-flex size-5 shrink-0 cursor-pointer items-center justify-center rounded-full outline-none hover:text-foreground focus-visible:ring-[3px] focus-visible:ring-ring/50"
                  >
                    <DocsIcon :icon="Info" />
                  </PopoverTrigger>
                  <PopoverContent
                    side="top"
                    align="start"
                    :side-offset="8"
                    :collision-padding="12"
                    class="z-50 w-[min(28rem,calc(100vw-24px))] rounded-lg border bg-popover p-3 text-sm leading-6 text-popover-foreground shadow-lg outline-none"
                  >
                    {{ row.info }}
                  </PopoverContent>
                </Popover>
              </div>
              <table v-if="row.kept?.length" class="mt-3 text-xs">
                <caption class="mb-1 text-start font-medium text-foreground">
                  Not overridable
                </caption>
                <tbody>
                  <tr v-for="kept in row.kept" :key="kept.node">
                    <th scope="row" class="py-0.5 pe-4 text-start font-mono font-normal">
                      {{ kept.node }}
                    </th>
                    <td class="py-0.5">{{ kept.attrs }}</td>
                  </tr>
                </tbody>
              </table>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </section>
</template>
