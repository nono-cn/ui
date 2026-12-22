<script setup lang="ts">
import { ref } from 'vue'
import { Button, Checkbox, FieldSet, FormField, Input, Switch } from '@nono/ui'

const showSlots = ref(true)
</script>

<template>
  <main
    class="docs-preview mx-auto flex max-w-6xl flex-col gap-12 p-8 text-foreground [&_h2]:text-lg [&_h2]:font-semibold [&_h3]:text-sm [&_h3]:text-muted-foreground [&_section]:flex [&_section]:flex-col [&_section]:gap-4"
  >
    <h1 class="text-2xl font-semibold">FieldSet</h1>

    <section>
      <h2>Legend and description</h2>
      <div class="grid items-start gap-8 md:grid-cols-2">
        <div class="flex flex-col gap-2">
          <h3>Both</h3>
          <FieldSet legend="Address" description="Where we send your orders.">
            <FormField label="Street"><Input /></FormField>
            <FormField label="City"><Input /></FormField>
          </FieldSet>
        </div>
        <div class="flex flex-col gap-2">
          <h3>Only legend</h3>
          <FieldSet legend="Address">
            <FormField label="Street"><Input /></FormField>
          </FieldSet>
        </div>
        <div class="flex flex-col gap-2">
          <h3>Only description</h3>
          <FieldSet description="Where we send your orders.">
            <FormField label="Street"><Input /></FormField>
          </FieldSet>
        </div>
        <div class="flex flex-col gap-2">
          <h3>No props: only the fields</h3>
          <FieldSet>
            <FormField label="Street"><Input /></FormField>
          </FieldSet>
        </div>
      </div>
    </section>

    <section>
      <h2>Slots</h2>
      <div class="grid items-start gap-8 md:grid-cols-2">
        <div class="flex flex-col gap-2">
          <h3>legend and description slots win over the props</h3>
          <FieldSet legend="From the prop" description="From the prop">
            <template #legend>Billing <em>address</em></template>
            <template #description>Read the <a href="#" class="underline">terms</a>.</template>
            <FormField label="Street"><Input /></FormField>
          </FieldSet>
        </div>
        <div class="flex flex-col gap-2">
          <h3>Slots added and removed after mounting, without props</h3>
          <Button
            size="sm"
            variant="outline"
            class="w-fit"
            :label="showSlots ? 'Remove the slots' : 'Add the slots'"
            @click="showSlots = !showSlots"
          />
          <FieldSet>
            <template v-if="showSlots" #legend>Toggled legend</template>
            <template v-if="showSlots" #description>Toggled description</template>
            <FormField label="Street"><Input /></FormField>
          </FieldSet>
        </div>
      </div>
    </section>

    <section>
      <h2>Controls</h2>
      <div class="grid items-start gap-8 md:grid-cols-2">
        <FieldSet legend="Notifications" description="Choose what we send you.">
          <label class="flex items-center gap-2 text-sm"><Checkbox /> Product news</label>
          <label class="flex items-center gap-2 text-sm"><Checkbox /> Security alerts</label>
          <label class="flex items-center gap-2 text-sm"><Switch /> Weekly summary</label>
        </FieldSet>
        <FieldSet legend="Shipping" description="A field set inside another one.">
          <FormField label="Name"><Input /></FormField>
          <FieldSet legend="Address">
            <FormField label="Street"><Input /></FormField>
            <FormField label="City"><Input /></FormField>
          </FieldSet>
        </FieldSet>
      </div>
    </section>

    <section>
      <h2>ui and class</h2>
      <FieldSet
        legend="Styled"
        description="ui.legend and ui.group, with a class on the root."
        class="max-w-md rounded-lg border p-4"
        :ui="{
          legend: () => ({ class: 'text-primary' }),
          group: () => ({ class: 'flex-row' }),
        }"
      >
        <FormField label="First name"><Input /></FormField>
        <FormField label="Last name"><Input /></FormField>
      </FieldSet>
    </section>
  </main>
</template>
