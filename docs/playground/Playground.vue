<script setup lang="ts">
import { ref } from 'vue'
import {
  Avatar,
  Bubble,
  bubbleReactionsAligns,
  bubbleReactionsSides,
  bubbleVariantNames,
  Button,
  Link,
} from '@nono/ui'

const showReactions = ref(true)

const colors = ['primary', 'neutral', 'info', 'success', 'warning', 'error']
const longText =
  'I went through the report and left a few comments. The numbers of the second table do not match the summary, so please check them before you send it.'
const longWord = 'https://example.com/reports/2026/december/a-very-long-address-without-any-spaces'
</script>

<template>
  <main
    class="docs-preview mx-auto flex max-w-6xl flex-col gap-12 p-8 text-foreground [&_h2]:text-lg [&_h2]:font-semibold [&_h3]:text-sm [&_h3]:text-muted-foreground [&_section]:flex [&_section]:flex-col [&_section]:gap-4"
  >
    <h1 class="text-2xl font-semibold">Bubble</h1>

    <section>
      <h2>Conversation</h2>
      <div class="flex max-w-md flex-col gap-3 rounded-lg border border-border p-4">
        <div class="flex items-end gap-2">
          <Avatar text="AL" />
          <Bubble color="neutral" text="Can you send me the report before Friday?" />
        </div>
        <Bubble align="end" variant="solid" text="Sure, I am finishing it now.">
          <template #reactions>
            <span role="img" aria-label="Reaction: thumbs up">👍</span>
          </template>
        </Bubble>
        <div class="flex items-end gap-2">
          <Avatar text="AL" />
          <Bubble color="neutral" :text="longText" />
        </div>
        <Bubble align="end" color="error" text="This message was not sent.">
          <template #reactions>
            <Button
              label="Send again"
              size="xs"
              variant="plain"
              color="error"
              class="rounded-full"
            />
          </template>
        </Bubble>
        <Bubble
          as="button"
          type="button"
          align="end"
          variant="outline"
          text="Thanks, I will check"
        />
      </div>
    </section>

    <section>
      <h2>variant and color</h2>
      <div class="grid items-start gap-8 md:grid-cols-2 xl:grid-cols-3">
        <div v-for="variant in bubbleVariantNames" :key="variant" class="flex flex-col gap-2">
          <h3>{{ variant }}</h3>
          <Bubble
            v-for="color in colors"
            :key="color"
            :variant="variant"
            :color="color"
            :text="color"
          />
        </div>
      </div>
    </section>

    <section>
      <h2>Width</h2>
      <div class="grid items-start gap-8 md:grid-cols-2 xl:grid-cols-3">
        <div class="flex flex-col gap-2">
          <h3>Long text: up to 80% of the row</h3>
          <Bubble :text="longText" />
        </div>
        <div class="flex flex-col gap-2">
          <h3>plain: the same width, without a frame</h3>
          <Bubble variant="plain" :text="longText" />
        </div>
        <div class="flex flex-col gap-2">
          <h3>Long word: wraps</h3>
          <Bubble :text="longWord" />
        </div>
      </div>
    </section>

    <section>
      <h2>Reactions</h2>
      <div class="grid items-start gap-8 md:grid-cols-2 xl:grid-cols-3">
        <template v-for="side in bubbleReactionsSides" :key="side">
          <div v-for="align in bubbleReactionsAligns" :key="align" class="flex flex-col gap-2">
            <h3>{{ side }}, {{ align }}</h3>
            <Bubble
              text="We reached a thousand users today."
              :reactions-side="side"
              :reactions-align="align"
            >
              <template #reactions><span>🎉</span><span>❤️</span></template>
            </Bubble>
          </div>
        </template>
        <div class="flex flex-col gap-2">
          <h3>Short text: do the reactions stick out?</h3>
          <Bubble text="Ok">
            <template #reactions><span>🎉</span><span>❤️</span></template>
          </Bubble>
          <Bubble text="Ok" align="end">
            <template #reactions><span>🎉</span><span>❤️</span></template>
          </Bubble>
        </div>
        <div class="flex flex-col gap-2">
          <h3>Added and removed after mounting: is the room below kept in step?</h3>
          <Button
            size="sm"
            variant="outline"
            class="w-fit"
            :label="showReactions ? 'Remove the reactions' : 'Add the reactions'"
            @click="showReactions = !showReactions"
          />
          <Bubble text="We reached a thousand users today.">
            <template v-if="showReactions" #reactions><span>🎉</span></template>
          </Bubble>
          <Bubble color="neutral" text="Next message" />
        </div>
      </div>
    </section>

    <section>
      <h2>as</h2>
      <div class="grid items-start gap-8 md:grid-cols-2 xl:grid-cols-3">
        <div class="flex flex-col gap-2">
          <h3>button: pressable</h3>
          <Bubble
            v-for="variant in bubbleVariantNames"
            :key="variant"
            as="button"
            type="button"
            :variant="variant"
            :text="variant"
          />
        </div>
        <div class="flex flex-col gap-2">
          <h3>a with href: pressable</h3>
          <Bubble as="a" href="#" text="See the release notes" />
        </div>
        <div class="flex flex-col gap-2">
          <h3>a without href: not pressable</h3>
          <Bubble as="a" text="See the release notes" />
        </div>
        <div class="flex flex-col gap-2">
          <h3>disabled button: faded, not focusable</h3>
          <Bubble as="button" type="button" disabled text="Yes, that works for me" />
        </div>
        <div class="flex flex-col gap-2">
          <h3>aria-disabled button and a: faded, focusable</h3>
          <Bubble as="button" type="button" aria-disabled="true" text="Yes, that works for me" />
          <Bubble as="a" href="#" aria-disabled="true" text="See the release notes" />
        </div>
        <div class="flex flex-col gap-2">
          <h3>blockquote</h3>
          <Bubble as="blockquote" text="Can you send me the report before Friday?" />
        </div>
      </div>
    </section>

    <section>
      <h2>Default slot and ui</h2>
      <div class="grid items-start gap-8 md:grid-cols-2">
        <div class="flex flex-col gap-2">
          <h3>Default slot: replaces the text</h3>
          <Bubble color="neutral" text="Not shown">
            The invoice is <strong>ready</strong>. <Link href="#" label="Download it" />
          </Bubble>
        </div>
        <div class="flex flex-col gap-2">
          <h3>ui.root and ui.content</h3>
          <Bubble
            text="Lunch at one?"
            :ui="{
              root: () => ({ class: 'max-w-xs' }),
              content: () => ({ class: 'rounded-es-none' }),
            }"
          />
        </div>
      </div>
    </section>
  </main>
</template>
