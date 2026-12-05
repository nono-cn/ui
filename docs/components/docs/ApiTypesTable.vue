<script setup lang="ts">
import { Popover, PopoverContent, PopoverTrigger } from '@ui-sdk/vue/popover'
import { Info } from 'lucide'
import DocsIcon from '@docs/components/DocsIcon.vue'
import ApiType from '@docs/components/docs/ApiType.vue'
import { uiInfo, type ApiTypeRow } from '@docs/config/component-docs'

defineProps<{
  rows: ApiTypeRow[]
}>()

function anchor(name: string) {
  return name.replace(/(?<=[a-z0-9])[A-Z]/g, (letter) => `-${letter}`).toLowerCase()
}
</script>

<template>
  <section id="types" class="overflow-hidden rounded-xl border bg-card text-card-foreground">
    <header class="border-b px-4 py-3 sm:px-5">
      <h3 class="font-semibold">Types</h3>
    </header>

    <div class="overflow-x-auto">
      <table class="w-full min-w-[640px] text-left text-sm">
        <thead class="bg-muted/40 text-xs tracking-wide text-muted-foreground uppercase">
          <tr>
            <th class="px-4 py-3 font-medium sm:px-5">Name</th>
            <th class="px-4 py-3 font-medium sm:px-5">Type</th>
          </tr>
        </thead>

        <tbody class="divide-y">
          <template v-for="row in rows" :key="row.name">
            <tr
              :id="anchor(row.name)"
              class="scroll-mt-8 align-top"
              :class="{ 'border-b-0': row.fields?.length || row.ui?.length }"
            >
              <td class="px-4 py-3 font-mono text-xs whitespace-nowrap sm:px-5">
                <div class="flex items-center gap-1.5">
                  <span>{{ row.name }}</span>
                  <Popover v-if="row.ui?.length" open-on-hover>
                    <PopoverTrigger
                      :aria-label="`About ${row.name}`"
                      class="inline-flex size-5 shrink-0 cursor-pointer items-center justify-center rounded-full text-muted-foreground outline-none hover:text-foreground focus-visible:ring-[3px] focus-visible:ring-ring/50"
                    >
                      <DocsIcon :icon="Info" />
                    </PopoverTrigger>
                    <PopoverContent
                      side="top"
                      align="start"
                      :side-offset="8"
                      :collision-padding="12"
                      class="z-50 w-[min(28rem,calc(100vw-24px))] rounded-lg border bg-popover p-3 font-sans text-sm leading-6 text-popover-foreground shadow-lg outline-none"
                    >
                      {{ uiInfo }}
                    </PopoverContent>
                  </Popover>
                </div>
              </td>
              <td class="w-full px-4 py-3 sm:px-5">
                <ApiType :type="row.type" :type-link="row.typeLink" :pre="row.typePre" />
              </td>
            </tr>

            <tr v-if="row.fields?.length || row.ui?.length">
              <td colspan="2" class="px-4 pb-4 sm:px-5">
                <table class="w-full rounded-lg bg-muted/30 text-left text-xs">
                  <thead class="text-muted-foreground">
                    <tr>
                      <th class="px-3 py-2 font-medium">Name</th>
                      <th class="px-3 py-2 font-medium">Type</th>
                      <th class="px-3 py-2 font-medium">
                        {{ row.ui?.length ? 'Not overridable' : 'Description' }}
                      </th>
                    </tr>
                  </thead>
                  <tbody class="divide-y">
                    <tr v-for="field in row.fields" :key="field.name" class="align-top">
                      <th scope="row" class="px-3 py-2 font-mono font-normal whitespace-nowrap">
                        {{ field.name
                        }}<span v-if="field.required" class="text-destructive"> *</span>
                      </th>
                      <td class="px-3 py-2">
                        <ApiType :type="field.type" :type-link="field.typeLink" />
                      </td>
                      <td class="px-3 py-2 text-muted-foreground">{{ field.description }}</td>
                    </tr>
                    <tr v-for="node in row.ui" :key="node.name" class="align-top">
                      <th scope="row" class="px-3 py-2 font-mono font-normal whitespace-nowrap">
                        {{ node.name }}
                      </th>
                      <td class="px-3 py-2">
                        <ApiType :type="node.type" :type-link="node.typeLink" />
                      </td>
                      <td class="px-3 py-2 text-muted-foreground">{{ node.kept }}</td>
                    </tr>
                  </tbody>
                </table>
              </td>
            </tr>
          </template>
        </tbody>
      </table>
    </div>
  </section>
</template>
