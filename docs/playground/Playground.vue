<script setup lang="ts">
import { ref } from 'vue'
import {
  Bubble,
  bubbleAligns,
  bubbleReactionsAligns,
  bubbleReactionsSides,
  bubbleVariantNames,
  Button,
  Icon,
  themeColors,
  type BubbleAlign,
  type BubbleReactionsAlign,
  type BubbleReactionsSide,
  type BubbleVariant,
} from '@nono/ui'

const elements = ['div', 'a', 'button']
const longText = 'I left a few comments in the report. Please check them before Friday.'

const text = ref('See you at noon')
const variant = ref<BubbleVariant>('soft')
const color = ref('primary')
const align = ref<BubbleAlign>('start')
const reactions = ref(true)
const reactionsSide = ref<BubbleReactionsSide>('bottom')
const reactionsAlign = ref<BubbleReactionsAlign>('end')
const as = ref('div')
</script>

<template>
  <main
    class="docs-preview mx-auto flex max-w-4xl flex-col gap-10 p-8 text-foreground [&_h2]:text-lg [&_h2]:font-semibold [&_h3]:text-sm [&_h3]:text-muted-foreground [&_section]:flex [&_section]:flex-col [&_section]:gap-4"
  >
    <h1 class="text-2xl font-semibold">Bubble</h1>

    <section>
      <h2>props</h2>
      <div
        class="flex flex-wrap items-center gap-x-6 gap-y-3 text-sm [&_input:not([type])]:rounded [&_input:not([type])]:border [&_input:not([type])]:bg-background [&_input:not([type])]:px-2 [&_input:not([type])]:py-1 [&_label]:flex [&_label]:items-center [&_label]:gap-2 [&_select]:rounded [&_select]:border [&_select]:bg-background [&_select]:px-2 [&_select]:py-1"
      >
        <label>text <input v-model="text" /></label>
        <label>
          variant
          <select v-model="variant">
            <option v-for="name in bubbleVariantNames" :key="name">{{ name }}</option>
          </select>
        </label>
        <label>
          color
          <select v-model="color">
            <option v-for="name in themeColors" :key="name">{{ name }}</option>
          </select>
        </label>
        <label>
          align
          <select v-model="align">
            <option v-for="name in bubbleAligns" :key="name">{{ name }}</option>
          </select>
        </label>
        <label>
          as
          <select v-model="as">
            <option v-for="name in elements" :key="name">{{ name }}</option>
          </select>
        </label>
        <label><input v-model="reactions" type="checkbox" /> reactions</label>
        <label>
          reactionsSide
          <select v-model="reactionsSide">
            <option v-for="name in bubbleReactionsSides" :key="name">{{ name }}</option>
          </select>
        </label>
        <label>
          reactionsAlign
          <select v-model="reactionsAlign">
            <option v-for="name in bubbleReactionsAligns" :key="name">{{ name }}</option>
          </select>
        </label>
      </div>
      <div class="rounded-lg border border-dashed p-10">
        <Bubble
          :text="text"
          :variant="variant"
          :color="color"
          :align="align"
          :reactions-side="reactionsSide"
          :reactions-align="reactionsAlign"
          :as="as"
          :href="as === 'a' ? '#report' : undefined"
        >
          <template v-if="reactions" #reactions><Icon name="heart" size="xs" /> 2</template>
        </Bubble>
      </div>
    </section>

    <section>
      <h2>variant and color: as a button, to try hover, press and focus</h2>
      <div v-for="name in bubbleVariantNames" :key="name" class="flex items-center gap-4">
        <h3 class="w-16">{{ name }}</h3>
        <div v-for="token in themeColors" :key="token" class="flex-1">
          <Bubble as="button" type="button" :text="token" :variant="name" :color="token" />
        </div>
      </div>
    </section>

    <section>
      <h2>in its row</h2>
      <div class="grid grid-cols-3 items-start gap-6">
        <section>
          <h3>up to 80% of the row</h3>
          <div class="border border-dashed p-2"><Bubble :text="longText" /></div>
        </section>
        <section>
          <h3>a long word wraps</h3>
          <div class="w-40 border border-dashed p-2">
            <Bubble text="Donaudampfschifffahrtsgesellschaft" />
          </div>
        </section>
        <section>
          <h3>align, in a column that centers</h3>
          <div class="flex flex-col items-center gap-2 border border-dashed p-2">
            <Bubble v-for="name in bubbleAligns" :key="name" :text="name" :align="name" />
          </div>
        </section>
      </div>
    </section>

    <section>
      <h2>reactions</h2>
      <div class="grid grid-cols-4 items-start gap-6">
        <template v-for="side in bubbleReactionsSides" :key="side">
          <section v-for="end in bubbleReactionsAligns" :key="end">
            <h3>{{ side }}, {{ end }}</h3>
            <div class="border border-dashed p-2">
              <Bubble
                text="Thank you, Ada"
                variant="solid"
                :reactions-side="side"
                :reactions-align="end"
              >
                <template #reactions><Icon name="heart" size="xs" /> 2</template>
              </Bubble>
            </div>
          </section>
        </template>
      </div>
      <div class="grid grid-cols-3 items-start gap-6">
        <section>
          <h3>wider than the content</h3>
          <div class="flex flex-col gap-4 border border-dashed p-2">
            <Bubble
              v-for="name in bubbleAligns"
              :key="name"
              text="Ok"
              variant="solid"
              :align="name"
            >
              <template #reactions>Seen by Ada and Grace</template>
            </Bubble>
          </div>
        </section>
        <section>
          <h3>a button</h3>
          <div class="border border-dashed p-2">
            <Bubble text="See you at noon" variant="solid">
              <template #reactions>
                <Button label="Retry" size="xs" variant="plain" class="rounded-full" />
              </template>
            </Bubble>
          </div>
        </section>
        <section>
          <h3>under what covers the bubble</h3>
          <div class="relative border border-dashed p-2">
            <Bubble text="See you at noon" variant="solid">
              <template #reactions><Icon name="heart" size="xs" /> 2</template>
            </Bubble>
            <div
              class="absolute inset-y-0 start-24 end-0 z-1 grid place-items-center border bg-background text-sm"
            >
              z-1
            </div>
          </div>
        </section>
      </div>
    </section>

    <section>
      <h2>as</h2>
      <h3>a link, a button, a disabled button</h3>
      <Bubble as="a" href="#report" text="Open the report" />
      <Bubble as="button" type="button" text="Yes, send it" variant="outline" />
      <Bubble as="button" type="button" disabled text="Yes, send it" variant="outline" />
    </section>

    <section>
      <h2>default slot</h2>
      <Bubble variant="subtle">See you at <b>noon</b>, in the <u>main office</u></Bubble>
    </section>
  </main>
</template>
