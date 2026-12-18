<script setup lang="ts">
import { nextTick, ref, watch } from 'vue'
import {
  Button,
  ButtonGroup,
  buttonGroupOrientations,
  buttonGroupSizes,
  FieldSet,
  FormField,
  RadioGroup,
  radioGroupIndicators,
  type RadioGroupItem,
  radioGroupSizes,
  type RadioGroupValueChangeDetails,
  radioGroupVariantNames,
  themeColors,
} from '@nono/ui'

const speeds: RadioGroupItem[] = [
  { value: 'standard', label: 'Standard' },
  { value: 'express', label: 'Express' },
  { value: 'overnight', label: 'Overnight' },
]

const plans: RadioGroupItem[] = [
  { value: 'hobby', label: 'Hobby', description: 'Free for personal projects.' },
  { value: 'pro', label: 'Pro', description: '$20 per month for growing teams.' },
  { value: 'enterprise', label: 'Enterprise', description: 'Custom pricing and support.' },
]

const media: RadioGroupItem[] = [
  { value: 'images', label: 'Images', icon: 'image' },
  { value: 'videos', label: 'Videos', icon: 'video' },
  { value: 'audio', label: 'Audio', icon: 'audio' },
]

const backups: RadioGroupItem[] = [
  { value: 'hourly', label: 'Hourly', disabled: true },
  { value: 'daily', label: 'Daily' },
  { value: 'weekly', label: 'Weekly' },
]

const prices: Record<string, string> = { hobby: '$0', pro: '$20', enterprise: 'Custom' }

const plan = ref<string | null>('pro')
const lastChange = ref('none')
const planGroup = ref<InstanceType<typeof RadioGroup>>()

const locked = ref<string | null>('standard')

const submitted = ref('nothing yet')
const channelError = ref<string>()

function onPlanChange(value: string | null, details: RadioGroupValueChangeDetails) {
  lastChange.value = `${value} (${details.reason})`
}

function keepOffOvernight(value: string | null, details: RadioGroupValueChangeDetails) {
  if (value === 'overnight') details.cancel()
}

function submit(event: Event) {
  const data = new FormData(event.currentTarget as HTMLFormElement)
  submitted.value = `shipping=${String(data.get('shipping'))}`
}

function validate(value: string | null) {
  channelError.value = value === 'standard' ? 'Standard is not available here.' : undefined
}

const groupOrientation = ref<(typeof buttonGroupOrientations)[number]>('horizontal')
const groupSize = ref<(typeof buttonGroupSizes)[number]>('md')
const groupPreview = ref<HTMLElement>()
const renderedOrientation = ref('')

watch(
  [groupOrientation, groupSize],
  async () => {
    await nextTick()
    renderedOrientation.value =
      groupPreview.value
        ?.querySelector('[data-ui="button-group-root"]')
        ?.getAttribute('data-orientation') ?? ''
  },
  { immediate: true, flush: 'post' },
)
</script>

<template>
  <main
    class="docs-preview mx-auto flex max-w-5xl flex-col gap-12 p-8 text-foreground [&_h2]:text-lg [&_h2]:font-semibold [&_h3]:text-sm [&_h3]:text-muted-foreground [&_section]:flex [&_section]:flex-col [&_section]:gap-4"
  >
    <h1 class="text-2xl font-semibold">ButtonGroup</h1>

    <section>
      <h2>Orientation and size after mounting</h2>
      <div class="flex flex-wrap items-center gap-4">
        <div class="flex gap-2">
          <Button
            v-for="orientation in buttonGroupOrientations"
            :key="orientation"
            size="sm"
            :variant="groupOrientation === orientation ? 'solid' : 'outline'"
            :label="orientation"
            @click="groupOrientation = orientation"
          />
        </div>
        <div class="flex gap-2">
          <Button
            v-for="size in buttonGroupSizes"
            :key="size"
            size="sm"
            :variant="groupSize === size ? 'solid' : 'outline'"
            :label="size"
            @click="groupSize = size"
          />
        </div>
      </div>
      <div ref="groupPreview">
        <ButtonGroup :orientation="groupOrientation" :size="groupSize">
          <Button label="Copy" variant="outline" color="neutral" />
          <Button label="Paste" variant="outline" color="neutral" />
          <Button label="Cut" variant="outline" color="neutral" />
        </ButtonGroup>
      </div>
      <p class="text-sm">
        orientation prop: {{ groupOrientation }}. data-orientation rendered:
        {{ renderedOrientation }}.
      </p>
    </section>

    <h1 class="text-2xl font-semibold">RadioGroup</h1>

    <section>
      <h2>Basic</h2>
      <RadioGroup :items="speeds" default-value="standard" aria-label="Shipping speed" />
    </section>

    <section>
      <h2>Nothing checked</h2>
      <RadioGroup :items="speeds" aria-label="Shipping speed" />
    </section>

    <section>
      <h2>Description</h2>
      <RadioGroup :items="plans" default-value="hobby" aria-label="Plan" />
    </section>

    <section>
      <h2>Icon</h2>
      <RadioGroup :items="media" default-value="images" aria-label="Media" />
    </section>

    <section>
      <h2>Variant</h2>
      <div class="grid gap-8 md:grid-cols-3">
        <div v-for="variant in radioGroupVariantNames" :key="variant" class="flex flex-col gap-2">
          <h3>{{ variant }}</h3>
          <RadioGroup :items="plans" default-value="pro" :variant="variant" aria-label="Plan" />
        </div>
      </div>
    </section>

    <section>
      <h2>Horizontal</h2>
      <div v-for="variant in radioGroupVariantNames" :key="variant" class="flex flex-col gap-2">
        <h3>{{ variant }}</h3>
        <RadioGroup
          :items="speeds"
          default-value="express"
          orientation="horizontal"
          :variant="variant"
          aria-label="Shipping speed"
        />
      </div>
    </section>

    <section>
      <h2>Indicator</h2>
      <div
        v-for="indicator in radioGroupIndicators"
        :key="indicator"
        class="grid items-start gap-8 md:grid-cols-3"
      >
        <div v-for="variant in radioGroupVariantNames" :key="variant" class="flex flex-col gap-2">
          <h3>{{ indicator }}, {{ variant }}</h3>
          <RadioGroup
            :items="media"
            default-value="images"
            :indicator="indicator"
            :variant="variant"
            :orientation="indicator === 'hidden' ? 'horizontal' : 'vertical'"
            aria-label="Media"
          />
        </div>
      </div>
    </section>

    <section>
      <h2>Color</h2>
      <div class="grid gap-8 sm:grid-cols-2 md:grid-cols-3">
        <div
          v-for="color in [...themeColors, 'custom']"
          :key="color"
          class="flex flex-col items-start gap-2"
        >
          <h3>{{ color }}</h3>
          <RadioGroup
            :items="speeds"
            default-value="standard"
            :color="color"
            aria-label="Shipping speed"
          />
          <RadioGroup
            :items="speeds.slice(0, 2)"
            default-value="standard"
            orientation="horizontal"
            variant="card"
            :color="color"
            aria-label="Shipping speed"
          />
        </div>
      </div>
    </section>

    <section>
      <h2>Size</h2>
      <div
        v-for="size in radioGroupSizes"
        :key="size"
        class="grid items-start gap-8 md:grid-cols-2"
      >
        <div v-for="variant in ['list', 'card'] as const" :key="variant" class="grid gap-2">
          <h3>{{ size }}, {{ variant }}</h3>
          <RadioGroup
            :items="plans.slice(0, 2)"
            default-value="hobby"
            :size="size"
            :variant="variant"
            aria-label="Plan"
          />
        </div>
      </div>
    </section>

    <section>
      <h2>Disabled</h2>
      <div class="grid gap-8 md:grid-cols-3">
        <div class="flex flex-col gap-2">
          <h3>One option</h3>
          <RadioGroup :items="backups" default-value="daily" aria-label="Backups" />
        </div>
        <div class="flex flex-col gap-2">
          <h3>The whole group</h3>
          <RadioGroup :items="speeds" default-value="standard" disabled aria-label="Shipping" />
        </div>
        <div class="flex flex-col gap-2">
          <h3>One card</h3>
          <RadioGroup :items="backups" default-value="daily" variant="card" aria-label="Backups" />
        </div>
      </div>
    </section>

    <section>
      <h2>Read-only</h2>
      <RadioGroup :items="speeds" default-value="express" read-only aria-label="Shipping speed" />
    </section>

    <section>
      <h2>Without loop</h2>
      <h3>The arrow keys stop at the first and last option.</h3>
      <RadioGroup
        :items="speeds"
        default-value="overnight"
        :loop="false"
        aria-label="Shipping speed"
      />
    </section>

    <section>
      <h2>Controlled, with valueChange and its exposed methods</h2>
      <RadioGroup
        ref="planGroup"
        v-model="plan"
        :items="plans"
        variant="table"
        aria-label="Plan"
        @value-change="onPlanChange"
      />
      <div class="flex flex-wrap gap-2">
        <Button size="sm" variant="outline" @click="planGroup?.setValue('enterprise')">
          setValue('enterprise')
        </Button>
        <Button size="sm" variant="outline" @click="planGroup?.setValue(null)">
          setValue(null)
        </Button>
        <Button size="sm" variant="outline" @click="plan = 'hobby'">v-model = 'hobby'</Button>
        <Button size="sm" variant="outline" @click="planGroup?.focus()">focus()</Button>
      </div>
      <p class="text-sm">v-model: {{ plan ?? 'null' }}. Last valueChange: {{ lastChange }}.</p>
    </section>

    <section>
      <h2>Canceled change</h2>
      <h3>Overnight calls details.cancel(), so it is never checked.</h3>
      <RadioGroup
        v-model="locked"
        :items="speeds"
        aria-label="Shipping speed"
        @value-change="keepOffOvernight"
      />
    </section>

    <section>
      <h2>In a FormField</h2>
      <div class="grid items-start gap-8 md:grid-cols-2">
        <FormField label="Plan" description="You can change it later.">
          <RadioGroup :items="plans" default-value="hobby" />
        </FormField>
        <FormField label="Plan" size="xl" description="The group follows the size of the field.">
          <RadioGroup :items="plans" default-value="hobby" />
        </FormField>
        <FormField label="Shipping speed" error="Choose a shipping speed.">
          <RadioGroup :items="speeds" />
        </FormField>
        <FormField label="Shipping speed" error="Choose a shipping speed.">
          <RadioGroup :items="speeds" variant="card" />
        </FormField>
        <FormField label="Shipping speed" :error="channelError" hint="Standard fails">
          <RadioGroup
            :items="speeds"
            default-value="express"
            @update:model-value="validate($event)"
          />
        </FormField>
        <FormField label="Shipping speed" disabled>
          <RadioGroup :items="speeds" default-value="express" />
        </FormField>
      </div>
    </section>

    <section>
      <h2>In a FieldSet</h2>
      <FieldSet legend="Delivery" description="Applies to every order.">
        <FormField label="Shipping speed">
          <RadioGroup :items="speeds" default-value="standard" />
        </FormField>
        <FormField label="Backups">
          <RadioGroup :items="backups" default-value="daily" orientation="horizontal" />
        </FormField>
      </FieldSet>
    </section>

    <section>
      <h2>In a form</h2>
      <h3>Required: it can't be submitted until an option is checked.</h3>
      <form class="flex flex-col items-start gap-4" @submit.prevent="submit">
        <FormField label="Shipping speed" required>
          <RadioGroup :items="speeds" name="shipping" />
        </FormField>
        <div class="flex gap-2">
          <Button type="submit" size="sm">Submit</Button>
          <Button type="reset" size="sm" variant="outline">Reset</Button>
        </div>
      </form>
      <p class="text-sm">Submitted: {{ submitted }}.</p>
    </section>

    <section>
      <h2>Slots</h2>
      <div class="grid items-start gap-8 md:grid-cols-3">
        <div class="flex flex-col gap-2">
          <h3>label</h3>
          <RadioGroup :items="plans" default-value="pro" aria-label="Plan">
            <template #label="{ item, checked }">
              {{ item.label }}<template v-if="checked"> (current)</template>
            </template>
          </RadioGroup>
        </div>
        <div class="flex flex-col gap-2">
          <h3>description</h3>
          <RadioGroup :items="plans" default-value="pro" aria-label="Plan">
            <template #description="{ item }">Price: {{ prices[item.value] }}</template>
          </RadioGroup>
        </div>
        <div class="flex flex-col gap-2">
          <h3>item</h3>
          <RadioGroup :items="plans" default-value="pro" variant="card" aria-label="Plan">
            <template #item="{ item }">
              <span class="flex flex-1 justify-between gap-4">
                <span class="font-medium">{{ item.label }}</span>
                <span class="text-muted-foreground">{{ prices[item.value] }}</span>
              </span>
            </template>
          </RadioGroup>
        </div>
      </div>
    </section>

    <section>
      <h2>ui</h2>
      <h3>Each function receives the state of its option.</h3>
      <RadioGroup
        :items="plans"
        default-value="pro"
        variant="card"
        orientation="horizontal"
        aria-label="Plan"
        :ui="{
          item: ({ checked }) => ({ class: checked ? 'shadow-md' : 'border-dashed' }),
          label: () => ({ class: 'uppercase' }),
        }"
      />
    </section>

    <section dir="rtl">
      <h2>Right to left</h2>
      <RadioGroup
        :items="speeds"
        default-value="standard"
        variant="table"
        orientation="horizontal"
        aria-label="Shipping speed"
      />
    </section>
  </main>
</template>
