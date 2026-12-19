<script setup lang="ts">
import { ref } from 'vue'
import { Button, FormField, inputSizes, inputVariantNames, Password } from '@nono/ui'

interface Example {
  title: string
  props: Record<string, unknown>
}

const label = 'Label'
const description = 'A description read with the control.'

const examples: Example[] = [
  { title: 'Label and description', props: { label, description } },
  { title: 'Hint', props: { label, hint: 'Optional', description } },
  { title: 'Error', props: { label, description, error: 'Something is wrong.' } },
  { title: 'Error without message', props: { label, description, error: true } },
  { title: 'Size xs', props: { label, description, size: 'xs' } },
  { title: 'Size xl', props: { label, description, size: 'xl' } },
]

const passwordShown = ref(false)
const nativeShown = ref(false)
const password = ref('correct horse')

const submitted = ref('nothing yet')

function submit(event: Event) {
  const data = new FormData(event.currentTarget as HTMLFormElement)
  submitted.value = [...data.entries()].map(([key, value]) => `${key}=${String(value)}`).join(', ')
}
</script>

<template>
  <main
    class="docs-preview mx-auto flex max-w-6xl flex-col gap-12 p-8 text-foreground [&_h2]:text-lg [&_h2]:font-semibold [&_h3]:text-sm [&_h3]:text-muted-foreground [&_section]:flex [&_section]:flex-col [&_section]:gap-4"
  >
    <h1 class="text-2xl font-semibold">Password</h1>

    <section>
      <h2>Icons and trailing content</h2>
      <div class="grid items-start gap-x-8 gap-y-6 md:grid-cols-2 xl:grid-cols-3">
        <div class="flex flex-col gap-2">
          <h3>icon and trailingIcon</h3>
          <Password mask icon="lock" trailing-icon="info" placeholder="Password" />
        </div>
        <div class="flex flex-col gap-2">
          <h3>Wide trailing slot</h3>
          <Password mask icon="lock" default-value="a very long password that reaches the end">
            <template #trailing>
              <span class="text-xs whitespace-nowrap">8 characters min.</span>
            </template>
          </Password>
        </div>
        <div class="flex flex-col gap-2">
          <h3>Wide leading slot</h3>
          <Password default-value="correct horse">
            <template #leading>
              <span class="text-xs whitespace-nowrap">PIN</span>
            </template>
          </Password>
        </div>
        <div class="flex flex-col gap-2">
          <h3>Custom toggle</h3>
          <Password mask default-value="correct horse">
            <template #iconToggle="{ visible }">
              <span class="text-xs">{{ visible ? 'Hide' : 'Show' }}</span>
            </template>
          </Password>
        </div>
      </div>
    </section>

    <section>
      <h2>visible</h2>
      <div class="grid items-start gap-x-8 gap-y-6 md:grid-cols-2 xl:grid-cols-3">
        <div class="flex flex-col gap-2">
          <h3>v-model:visible: the checkbox and the toggle stay in step</h3>
          <label class="flex items-center gap-2 text-sm">
            <input v-model="passwordShown" type="checkbox" />
            visible = {{ passwordShown }}
          </label>
          <Password v-model="password" v-model:visible="passwordShown" mask icon="lock" />
          <p class="text-sm">Value: {{ password }}</p>
        </div>
        <div class="flex flex-col gap-2">
          <h3>v-model:visible without mask: only the checkbox shows it</h3>
          <Password v-model:visible="passwordShown" icon="lock" default-value="correct horse" />
        </div>
        <div class="flex flex-col gap-2">
          <h3>mask without visible: the toggle shows and hides it on its own</h3>
          <Password mask icon="lock" default-value="correct horse" />
        </div>
        <div class="flex flex-col gap-2">
          <h3>Without mask (default): no toggle</h3>
          <Password icon="lock" trailing-icon="info" default-value="correct horse" />
        </div>
      </div>
    </section>

    <section>
      <h2>Native comparison</h2>
      <div class="grid items-start gap-x-8 gap-y-6 md:grid-cols-2 xl:grid-cols-3">
        <div class="flex flex-col gap-2">
          <h3>Native input and button: the button takes the focus</h3>
          <div class="flex items-center gap-2">
            <input
              :type="nativeShown ? 'text' : 'password'"
              value="correct horse"
              class="h-9 min-w-0 flex-1 rounded-md border border-input px-3"
            />
            <button
              type="button"
              class="h-9 rounded-md border border-input px-3 text-sm"
              @click="nativeShown = !nativeShown"
            >
              {{ nativeShown ? 'Hide' : 'Show' }}
            </button>
          </div>
        </div>
        <div class="flex flex-col gap-2">
          <h3>Password with mask: the focus stays in the input</h3>
          <Password mask default-value="correct horse" />
        </div>
      </div>
    </section>

    <section>
      <h2>Sizes</h2>
      <div class="grid items-start gap-x-8 gap-y-6 md:grid-cols-2 xl:grid-cols-3">
        <div v-for="size in inputSizes" :key="size" class="flex flex-col gap-2">
          <h3>{{ size }}</h3>
          <Password
            :size="size"
            mask
            icon="lock"
            trailing-icon="info"
            default-value="correct horse"
          />
        </div>
      </div>
    </section>

    <section>
      <h2>Variants and states</h2>
      <div class="grid items-start gap-x-8 gap-y-6 md:grid-cols-2 xl:grid-cols-3">
        <div v-for="variant in inputVariantNames" :key="variant" class="flex flex-col gap-2">
          <h3>{{ variant }}</h3>
          <Password :variant="variant" icon="lock" default-value="correct horse" />
        </div>
        <div class="flex flex-col gap-2">
          <h3>highlight</h3>
          <Password highlight icon="lock" default-value="correct horse" />
        </div>
        <div class="flex flex-col gap-2">
          <h3>aria-invalid</h3>
          <Password aria-invalid="true" icon="lock" default-value="correct horse" />
        </div>
        <div class="flex flex-col gap-2">
          <h3>disabled</h3>
          <Password disabled icon="lock" default-value="correct horse" />
        </div>
        <div class="flex flex-col gap-2">
          <h3>readOnly</h3>
          <Password read-only icon="lock" default-value="correct horse" />
        </div>
      </div>
    </section>

    <section>
      <h2>In a FormField</h2>
      <div class="grid items-start gap-x-8 gap-y-6 md:grid-cols-2 xl:grid-cols-3">
        <div v-for="example in examples" :key="example.title" class="flex flex-col gap-2">
          <h3>{{ example.title }}</h3>
          <FormField v-bind="example.props">
            <Password />
          </FormField>
        </div>
      </div>
    </section>

    <section>
      <h2>In a form</h2>
      <h3>The field gives its name to the password; submit and reset hide a shown password.</h3>
      <form class="grid items-start gap-x-8 gap-y-6 md:grid-cols-2" @submit.prevent="submit">
        <FormField label="Password" name="password">
          <Password default-value="correct horse" required />
        </FormField>
        <div class="flex gap-2 md:col-span-2">
          <Button type="submit" size="sm" label="Submit" />
          <Button type="reset" size="sm" variant="outline" label="Reset" />
        </div>
      </form>
      <p class="text-sm">Submitted: {{ submitted }}.</p>
    </section>
  </main>
</template>
