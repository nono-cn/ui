<script setup lang="ts">
import { ref } from 'vue'
import { Badge, Button, Field, FieldSet, Input, Textarea } from '@nono/ui'

const legend = ref('Shipping address')
const description = ref('Where we send your order.')
const width = ref(420)

const pickup = 'A pickup point with a name much longer than the box that holds it'
</script>

<template>
  <main
    class="docs-preview mx-auto flex max-w-4xl flex-col gap-10 p-8 text-foreground [&_h2]:text-lg [&_h2]:font-semibold [&_h3]:text-sm [&_h3]:text-muted-foreground [&_section]:flex [&_section]:flex-col [&_section]:gap-4"
  >
    <h1 class="text-2xl font-semibold">FieldSet</h1>

    <section>
      <h2>props</h2>
      <div class="flex flex-wrap items-center gap-x-6 gap-y-3 text-sm">
        <label class="flex items-center gap-2">
          legend
          <input v-model="legend" class="rounded border bg-background px-2 py-1" />
        </label>
        <label class="flex items-center gap-2">
          description
          <input v-model="description" class="w-56 rounded border bg-background px-2 py-1" />
        </label>
        <label class="flex items-center gap-2">
          width of its container
          <input v-model.number="width" type="range" min="160" max="740" /> {{ width }}px
        </label>
      </div>
      <div class="flex justify-center rounded-lg border border-dashed p-10">
        <div :style="{ width: `${width}px` }">
          <FieldSet :legend="legend" :description="description">
            <Field label="Street"><Input /></Field>
            <Field label="City"><Input /></Field>
            <Field label="Notes"><Textarea /></Field>
          </FieldSet>
        </div>
      </div>
    </section>

    <section>
      <h2>legend and description</h2>
      <div class="grid grid-cols-2 gap-6">
        <section>
          <h3>only a legend</h3>
          <div class="border border-dashed p-4">
            <FieldSet legend="Shipping address">
              <Field label="Street"><Input /></Field>
            </FieldSet>
          </div>
        </section>
        <section>
          <h3>only a description</h3>
          <div class="border border-dashed p-4">
            <FieldSet description="Where we send your order.">
              <Field label="Street"><Input /></Field>
            </FieldSet>
          </div>
        </section>
        <section>
          <h3>both, the description closer to the legend</h3>
          <div class="border border-dashed p-4">
            <FieldSet legend="Shipping address" description="Where we send your order.">
              <Field label="Street"><Input /></Field>
            </FieldSet>
          </div>
        </section>
        <section>
          <h3>a long legend, in tight lines</h3>
          <div class="border border-dashed p-4">
            <FieldSet
              legend="Shipping address for this order and for all the ones that come after it"
            >
              <Field label="Street"><Input /></Field>
            </FieldSet>
          </div>
        </section>
      </div>
    </section>

    <section>
      <h2>a long option does not make it wider than its container</h2>
      <div class="w-72 border border-dashed p-4">
        <FieldSet legend="Pickup point">
          <select class="border bg-background px-2 py-1 text-sm" aria-label="Pickup point">
            <option>{{ pickup }}</option>
          </select>
        </FieldSet>
      </div>
    </section>

    <section>
      <h2>slots</h2>
      <div class="w-96 border border-dashed p-4">
        <FieldSet>
          <template #legend>
            <span class="flex items-center justify-between">
              Shipping address <Badge label="Optional" size="xs" variant="soft" color="neutral" />
            </span>
          </template>
          <template #description>
            Where we send your order. <a href="#" class="underline">See the countries</a>
          </template>
          <Field label="Street"><Input /></Field>
          <Button label="Save" />
        </FieldSet>
      </div>
    </section>
  </main>
</template>
