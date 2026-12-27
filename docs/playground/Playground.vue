<script setup lang="ts">
import { ref } from 'vue'
import { Badge, FieldSet, FormField, Input, RadioGroup, Switch, Textarea } from '@nono/ui'

const legend = ref('Shipping address')
const description = ref('Where we send your order.')
const legendSlot = ref(false)
const descriptionSlot = ref(false)

const deliveries = [
  { value: 'standard', label: 'Standard', description: 'Three to five days.' },
  { value: 'express', label: 'Express', description: 'Tomorrow before noon.' },
]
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
          <input v-model="description" class="rounded border bg-background px-2 py-1" />
        </label>
        <label class="flex items-center gap-2">
          <input v-model="legendSlot" type="checkbox" /> legend slot
        </label>
        <label class="flex items-center gap-2">
          <input v-model="descriptionSlot" type="checkbox" /> description slot
        </label>
      </div>
      <div class="rounded-lg border border-dashed p-6">
        <FieldSet :legend="legend" :description="description">
          <template v-if="legendSlot" #legend>
            Shipping address <Badge label="New" size="sm" />
          </template>
          <template v-if="descriptionSlot" #description>
            Where we send your order. <a href="#zones" class="underline">See the zones</a>.
          </template>
          <FormField label="Street" name="street"><Input /></FormField>
          <FormField label="City" name="city"><Input /></FormField>
        </FieldSet>
      </div>
    </section>

    <section>
      <h2>examples</h2>
      <div class="grid items-start gap-x-12 gap-y-10 md:grid-cols-2">
        <section>
          <h3>only fields</h3>
          <FieldSet aria-label="Contact">
            <FormField label="Email"><Input type="email" /></FormField>
            <FormField label="Phone" hint="Optional"><Input type="tel" /></FormField>
          </FieldSet>
        </section>

        <section>
          <h3>legend</h3>
          <FieldSet legend="Contact">
            <FormField label="Email"><Input type="email" /></FormField>
            <FormField label="Phone" hint="Optional"><Input type="tel" /></FormField>
          </FieldSet>
        </section>

        <section>
          <h3>description</h3>
          <FieldSet description="We only write to you about your order.">
            <FormField label="Email"><Input type="email" /></FormField>
          </FieldSet>
        </section>

        <section>
          <h3>long texts</h3>
          <FieldSet
            legend="Shipping address for this order and for every other one you place from now on"
            description="Where we send your order, unless you pick it up at a store near you. You can change it until the order leaves our warehouse."
          >
            <FormField label="Street"><Input /></FormField>
          </FieldSet>
        </section>

        <section>
          <h3>field descriptions and errors</h3>
          <FieldSet legend="Account" description="How you sign in.">
            <FormField label="User name" description="Others see it next to your comments.">
              <Input default-value="nono" />
            </FormField>
            <FormField label="Email" error="Enter a valid email.">
              <Input type="email" default-value="nono@" />
            </FormField>
          </FieldSet>
        </section>

        <section>
          <h3>other controls</h3>
          <FieldSet legend="Delivery" description="How your order gets to you.">
            <RadioGroup :items="deliveries" default-value="standard" aria-label="Speed" />
            <FormField label="Notes" hint="Optional"><Textarea /></FormField>
            <label class="flex items-center justify-between gap-4 text-sm">
              Text me when it is on its way
              <Switch default-value />
            </label>
          </FieldSet>
        </section>

        <section>
          <h3>slots</h3>
          <FieldSet>
            <template #legend>Billing <Badge label="Pro" size="sm" /></template>
            <template #description>
              Read <a href="#billing" class="underline">how we charge you</a>.
            </template>
            <FormField label="Tax number"><Input /></FormField>
          </FieldSet>
        </section>

        <section>
          <h3>disabled is ignored: disable each field instead</h3>
          <FieldSet legend="Company" disabled>
            <FormField label="Name"><Input default-value="Still enabled" /></FormField>
            <FormField label="Country"><Input default-value="Disabled" disabled /></FormField>
          </FieldSet>
        </section>
      </div>

      <h3 class="mt-6">ui: the fields in two columns</h3>
      <FieldSet
        legend="Personal details"
        description="As they appear on your ID."
        :ui="{
          legend: () => ({ class: 'text-lg' }),
          group: () => ({ class: 'grid gap-4 sm:grid-cols-2' }),
        }"
      >
        <FormField label="First name"><Input /></FormField>
        <FormField label="Last name"><Input /></FormField>
        <FormField label="Email" class="sm:col-span-2"><Input type="email" /></FormField>
      </FieldSet>
    </section>
  </main>
</template>
